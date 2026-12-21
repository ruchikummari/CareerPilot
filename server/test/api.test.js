import { before, after, afterEach, test } from "node:test";
import assert from "node:assert/strict";
import mongoose from "mongoose";
import request from "supertest";
import { MongoMemoryServer } from "mongodb-memory-server";
import app from "../src/app.js";
import User from "../src/models/User.js";
import Application from "../src/models/Application.js";
let mongo;
before(async () => {
  process.env.NODE_ENV = "test";
  process.env.JWT_SECRET = "test-secret-that-is-at-least-thirty-two-characters";
  mongo = await MongoMemoryServer.create();
  await mongoose.connect(mongo.getUri());
});
afterEach(async () => {
  await Application.deleteMany({});
  await User.deleteMany({});
});
after(async () => {
  await mongoose.disconnect();
  await mongo?.stop();
});
const register = (email = "test@example.com") =>
  request
    .agent(app)
    .post("/api/auth/register")
    .send({ name: "Test User", email, password: "strong-password123" });
test("health endpoint responds", async () => {
  const res = await request(app).get("/api/health");
  assert.equal(res.status, 200);
  assert.equal(res.body.status, "ok");
});
test("authentication protects applications", async () => {
  const res = await request(app).get("/api/applications");
  assert.equal(res.status, 401);
});
test("registration validates and hashes passwords", async () => {
  const bad = await request(app)
    .post("/api/auth/register")
    .send({ name: "A", email: "invalid", password: "123" });
  assert.equal(bad.status, 400);
  const ok = await register();
  assert.equal(ok.status, 201);
  assert.equal(ok.body.user.email, "test@example.com");
  assert.equal(ok.body.user.password, undefined);
  const saved = await User.findOne({ email: "test@example.com" }).select(
    "+password",
  );
  assert.notEqual(saved.password, "strong-password123");
});
test("duplicate account returns 409", async () => {
  await register();
  const res = await register();
  assert.equal(res.status, 409);
});
test("login, logout and cookie-based session", async () => {
  await register();
  const agent = request.agent(app);
  const bad = await agent
    .post("/api/auth/login")
    .send({ email: "test@example.com", password: "wrong" });
  assert.equal(bad.status, 401);
  const good = await agent
    .post("/api/auth/login")
    .send({ email: "test@example.com", password: "strong-password123" });
  assert.equal(good.status, 200);
  assert.equal((await agent.get("/api/auth/me")).status, 200);
  assert.equal((await agent.post("/api/auth/logout")).status, 200);
  assert.equal((await agent.get("/api/auth/me")).status, 401);
});
test("full CRUD and ownership isolation", async () => {
  const a = request.agent(app),
    b = request.agent(app);
  await a
    .post("/api/auth/register")
    .send({
      name: "Alice Test",
      email: "alice@example.com",
      password: "password123",
    });
  await b
    .post("/api/auth/register")
    .send({
      name: "Bob Test",
      email: "bob@example.com",
      password: "password123",
    });
  const invalid = await a
    .post("/api/applications")
    .send({ company: "X", role: "" });
  assert.equal(invalid.status, 400);
  const created = await a
    .post("/api/applications")
    .send({
      company: "Frigga Cloud",
      role: "Developer Intern",
      status: "Applied",
    });
  assert.equal(created.status, 201);
  const id = created.body.application._id;
  assert.equal((await a.get("/api/applications")).body.applications.length, 1);
  assert.equal((await b.get("/api/applications")).body.applications.length, 0);
  assert.equal(
    (await b.patch(`/api/applications/${id}`).send({ status: "Offer" })).status,
    404,
  );
  assert.equal((await b.delete(`/api/applications/${id}`)).status, 404);
  const updated = await a
    .patch(`/api/applications/${id}`)
    .send({ status: "Interview" });
  assert.equal(updated.status, 200);
  assert.equal(updated.body.application.status, "Interview");
  assert.equal((await a.delete(`/api/applications/${id}`)).status, 204);
  assert.equal((await a.get("/api/applications")).body.applications.length, 0);
});
test("invalid IDs, statuses and unsafe URLs are rejected", async () => {
  const a = request.agent(app);
  await a
    .post("/api/auth/register")
    .send({
      name: "Alice Test",
      email: "alice@example.com",
      password: "password123",
    });
  const invalid = await a
    .post("/api/applications")
    .send({ company: "Example", role: "Engineer", status: "Hired" });
  assert.equal(invalid.status, 400);
  const unsafe = await a
    .post("/api/applications")
    .send({
      company: "Example",
      role: "Engineer",
      jobUrl: "javascript:alert(1)",
    });
  assert.equal(unsafe.status, 400);
  assert.equal(
    (await a.delete("/api/applications/not-a-valid-id")).status,
    400,
  );
});
