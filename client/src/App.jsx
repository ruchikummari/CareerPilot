import { useEffect, useMemo, useState } from "react";
import {
  Navigate,
  NavLink,
  Route,
  Routes,
  useNavigate,
} from "react-router-dom";
import {
  ArrowRight,
  BriefcaseBusiness,
  CalendarDays,
  ChartNoAxesCombined,
  Check,
  Compass,
  LayoutDashboard,
  LogOut,
  Menu,
  Plus,
  Search,
  Sparkles,
  Trash2,
  TrendingUp,
  X,
} from "lucide-react";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import api, { errorMessage } from "./api";
const STAGES = ["Wishlist", "Applied", "Interview", "Offer", "Rejected"];
const COLORS = ["#a88cf0", "#6e8df5", "#f3ad57", "#3ab997", "#ee8194"];
const blank = {
  company: "",
  role: "",
  status: "Wishlist",
  location: "",
  jobUrl: "",
  salary: "",
  notes: "",
  appliedDate: "",
  nextAction: "",
  nextActionDate: "",
};
const date = (v) =>
  v
    ? new Date(v).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : "—";
function Brand() {
  return (
    <div className="brand">
      <span className="brand-icon">
        <Compass size={21} />
      </span>
      career<span>pilot</span>
      <b>.</b>
    </div>
  );
}
function Auth({ onSuccess }) {
  const [mode, setMode] = useState("login"),
    [form, setForm] = useState({ name: "", email: "", password: "" }),
    [error, setError] = useState(""),
    [busy, setBusy] = useState(false);
  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const { data } = await api.post(
        "/auth/" + mode,
        mode === "login"
          ? { email: form.email, password: form.password }
          : form,
      );
      onSuccess(data.user);
    } catch (e) {
      setError(errorMessage(e));
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="auth-layout">
      <aside className="auth-hero">
        <Brand />
        <div>
          <span className="eyebrow">
            <Sparkles size={15} /> YOUR CAREER, IN MOTION
          </span>
          <h1>
            Every big career starts with a <em>single step.</em>
          </h1>
          <p>
            Keep your opportunities organized, your momentum visible, and your
            next move clear.
          </p>
          <blockquote>“The future depends on what you do today.”</blockquote>
        </div>
        <small>Organize better. Apply smarter. Move forward.</small>
      </aside>
      <main className="auth-content">
        <div className="auth-form">
          <div className="mobile-brand">
            <Brand />
          </div>
          <span className="eyebrow">YOUR PRIVATE WORKSPACE</span>
          <h1>{mode === "login" ? "Welcome back" : "Start your journey"}</h1>
          <p>
            {mode === "login"
              ? "Pick up where you left off."
              : "Create an account to track every opportunity."}
          </p>
          <form onSubmit={submit}>
            {mode === "register" && (
              <label>
                Your name
                <input
                  required
                  minLength={2}
                  maxLength={50}
                  autoComplete="name"
                  placeholder="Alex Johnson"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </label>
            )}
            <label>
              Email address
              <input
                type="email"
                required
                autoComplete="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </label>
            <label>
              Password
              <input
                type="password"
                minLength={8}
                required
                autoComplete={
                  mode === "login" ? "current-password" : "new-password"
                }
                placeholder="At least 8 characters"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
              />
            </label>
            {error && (
              <div className="alert" role="alert">
                {error}
              </div>
            )}
            <button className="btn primary" disabled={busy}>
              {busy
                ? "Please wait…"
                : mode === "login"
                  ? "Sign in"
                  : "Create account"}{" "}
              <ArrowRight size={16} />
            </button>
          </form>
          <p className="switch">
            {mode === "login"
              ? "New to CareerPilot?"
              : "Already have an account?"}{" "}
            <button
              onClick={() => {
                setMode(mode === "login" ? "register" : "login");
                setError("");
              }}
            >
              {mode === "login" ? "Create an account" : "Sign in"}
            </button>
          </p>
        </div>
        <small>Your applications stay private to your account.</small>
      </main>
    </div>
  );
}
function Nav({ user, logout, open, setOpen }) {
  return (
    <>
      <div
        className={"overlay " + (open ? "visible" : "")}
        onClick={() => setOpen(false)}
      />
      <aside className={"sidebar " + (open ? "open" : "")}>
        <div className="side-logo">
          <Brand />
          <button
            className="mobile-menu"
            aria-label="Close menu"
            onClick={() => setOpen(false)}
          >
            <X size={21} />
          </button>
        </div>
        <span className="side-caption">WORKSPACE</span>
        <nav>
          <NavLink to="/" end onClick={() => setOpen(false)}>
            <LayoutDashboard size={18} /> Overview
          </NavLink>
          <NavLink to="/applications" onClick={() => setOpen(false)}>
            <BriefcaseBusiness size={18} /> Applications
          </NavLink>
        </nav>
        <div className="side-bottom">
          <div className="tip">
            <Sparkles size={20} />
            <strong>Little steps, big moves.</strong>
            <p>
              Keep your pipeline current to stay on top of every opportunity.
            </p>
          </div>
          <div className="user">
            <span className="avatar">{user.name.charAt(0).toUpperCase()}</span>
            <div>
              <strong>{user.name}</strong>
              <small>{user.email}</small>
            </div>
            <button title="Log out" aria-label="Log out" onClick={logout}>
              <LogOut size={18} />
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
function Badge({ status }) {
  return (
    <span className={"status " + status.toLowerCase()}>
      <i />
      {status}
    </span>
  );
}
function List({ items, edit, del, add, filtered = false }) {
  if (!items.length)
    return (
      <div className="empty">
        <span>
          <BriefcaseBusiness size={28} />
        </span>
        <h3>
          {filtered
            ? "No matching applications"
            : "Your next chapter starts here"}
        </h3>
        <p>
          {filtered
            ? "Try adjusting your search or status filter."
            : "Add your first opportunity and keep every step in one place."}
        </p>
        {!filtered && (
          <button className="btn primary" onClick={add}>
            <Plus size={16} /> Add application
          </button>
        )}
      </div>
    );
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>COMPANY / ROLE</th>
            <th>STATUS</th>
            <th>LOCATION</th>
            <th>APPLIED</th>
            <th>ACTIONS</th>
          </tr>
        </thead>
        <tbody>
          {items.map((a) => (
            <tr key={a._id}>
              <td>
                <div className="company">
                  <span>{a.company.charAt(0).toUpperCase()}</span>
                  <div>
                    <strong>{a.company}</strong>
                    <small>{a.role}</small>
                  </div>
                </div>
              </td>
              <td>
                <Badge status={a.status} />
              </td>
              <td className="subtle">{a.location || "—"}</td>
              <td className="subtle">{date(a.appliedDate)}</td>
              <td>
                <div className="actions">
                  <button onClick={() => edit(a)}>Edit</button>
                  <button
                    aria-label={"Delete " + a.company}
                    title="Delete application"
                    onClick={() => del(a)}
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
function Home({ user, items, add, edit, del }) {
  const nav = useNavigate();
  const count = (s) => items.filter((x) => x.status === s).length;
  const metrics = [
    ["Total applications", items.length, BriefcaseBusiness],
    ["Awaiting response", count("Applied"), CalendarDays],
    ["Interviews in progress", count("Interview"), ChartNoAxesCombined],
    ["Offers received", count("Offer"), TrendingUp],
  ];
  const data = STAGES.map((s, i) => ({
    name: s,
    value: count(s),
    color: COLORS[i],
  })).filter((d) => d.value);
  const upcoming = items
    .filter(
      (a) =>
        a.nextActionDate &&
        new Date(a.nextActionDate) >= new Date(new Date().toDateString()) &&
        a.status !== "Rejected",
    )
    .sort((a, b) => new Date(a.nextActionDate) - new Date(b.nextActionDate))
    .slice(0, 3);
  return (
    <>
      <div className="page-head">
        <div>
          <span className="eyebrow">YOUR COMMAND CENTER</span>
          <h1>
            Good to see you, {user.name.split(" ")[0]}{" "}
            <span className="sun">✳</span>
          </h1>
          <p>Here’s what’s happening with your job search.</p>
        </div>
        <button className="btn primary" onClick={add}>
          <Plus size={17} /> New application
        </button>
      </div>
      <div className="metrics">
        {metrics.map(([label, n, Icon], i) => (
          <div className="metric" key={label}>
            <div className={"metric-icon color-" + i}>
              <Icon size={20} />
            </div>
            <strong>{n}</strong>
            <small>{label}</small>
          </div>
        ))}
      </div>
      <div className="panels">
        <section className="panel">
          <div className="panel-head">
            <h2>Pipeline snapshot</h2>
            <p>Where your opportunities stand</p>
          </div>
          {items.length ? (
            <div className="chart-area">
              <div className="chart">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={data}
                      dataKey="value"
                      innerRadius={64}
                      outerRadius={83}
                      stroke="none"
                      paddingAngle={3}
                    >
                      {data.map((x) => (
                        <Cell key={x.name} fill={x.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
                <div className="chart-number">
                  <strong>{items.length}</strong>
                  <small>Total</small>
                </div>
              </div>
              <div className="legend">
                {STAGES.map((s, i) => (
                  <div key={s}>
                    <span>
                      <i style={{ background: COLORS[i] }} />
                      {s}
                    </span>
                    <strong>{count(s)}</strong>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="placeholder">
              <ChartNoAxesCombined size={29} />
              <p>Your pipeline breakdown will appear here.</p>
            </div>
          )}
        </section>
        <section className="panel">
          <div className="panel-head">
            <h2>Coming up next</h2>
            <p>Important follow-ups to remember</p>
          </div>
          {upcoming.length ? (
            <div className="upcoming">
              {upcoming.map((a) => (
                <div key={a._id} className="upcoming-row">
                  <span>{date(a.nextActionDate)}</span>
                  <div>
                    <strong>{a.nextAction || "Follow up"}</strong>
                    <small>
                      {a.company} · {a.role}
                    </small>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="placeholder">
              <CalendarDays size={29} />
              <p>
                No upcoming follow-ups yet.
                <br />
                Set a next action when adding a job.
              </p>
            </div>
          )}
        </section>
      </div>
      <section className="panel recent">
        <div className="panel-head heading-row">
          <div>
            <h2>Recent applications</h2>
            <p>Your latest opportunities at a glance</p>
          </div>
          <button className="text-link" onClick={() => nav("/applications")}>
            View all <ArrowRight size={15} />
          </button>
        </div>
        <List
          items={[...items]
            .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
            .slice(0, 5)}
          add={add}
          edit={edit}
          del={del}
        />
      </section>
    </>
  );
}
function Applications({ items, add, edit, del }) {
  const [search, setSearch] = useState(""),
    [stage, setStage] = useState("All statuses");
  const filtered = useMemo(
    () =>
      items.filter(
        (a) =>
          (stage === "All statuses" || stage === a.status) &&
          [a.company, a.role, a.location]
            .join(" ")
            .toLowerCase()
            .includes(search.toLowerCase()),
      ),
    [items, search, stage],
  );
  return (
    <>
      <div className="page-head">
        <div>
          <span className="eyebrow">YOUR OPPORTUNITIES</span>
          <h1>Applications</h1>
          <p>One place for every role, conversation, and next step.</p>
        </div>
        <button className="btn primary" onClick={add}>
          <Plus size={17} /> New application
        </button>
      </div>
      <section className="panel">
        <div className="panel-head filter-head">
          <div>
            <h2>
              All applications <span className="count">{items.length}</span>
            </h2>
            <p>Track and manage your entire job search.</p>
          </div>
          <div className="filters">
            <label className="search">
              <Search size={17} />
              <input
                aria-label="Search applications"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search company or role…"
              />
            </label>
            <select
              aria-label="Filter status"
              value={stage}
              onChange={(e) => setStage(e.target.value)}
            >
              <option>All statuses</option>
              {STAGES.map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>
          </div>
        </div>
        <List
          items={filtered}
          add={add}
          edit={edit}
          del={del}
          filtered={Boolean(search || stage !== "All statuses")}
        />
      </section>
    </>
  );
}
function Editor({ item, close, saved }) {
  const [form, setForm] = useState(() =>
      item
        ? Object.fromEntries(
            Object.keys(blank).map((k) => [
              k,
              k.endsWith("Date") && item[k]
                ? new Date(item[k]).toISOString().slice(0, 10)
                : item[k] || "",
            ]),
          )
        : blank,
    ),
    [error, setError] = useState(""),
    [busy, setBusy] = useState(false);
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));
  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const payload = {
        ...form,
        appliedDate: form.appliedDate || null,
        nextActionDate: form.nextActionDate || null,
      };
      if (item) await api.patch("/applications/" + item._id, payload);
      else await api.post("/applications", payload);
      await saved();
    } catch (e) {
      setError(errorMessage(e));
    } finally {
      setBusy(false);
    }
  }
  const fields = [
    ["company", "Company name", "text", true],
    ["role", "Job title", "text", true],
    ["status", "Status", "select"],
    ["location", "Location", "text"],
    ["appliedDate", "Applied date", "date"],
    ["salary", "Salary / stipend", "text"],
    ["jobUrl", "Job posting URL", "url"],
    ["nextAction", "Next action", "text"],
    ["nextActionDate", "Next action date", "date"],
    ["notes", "Notes", "textarea"],
  ];
  return (
    <div
      className="modal-backdrop"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <section
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="editor-title"
      >
        <div className="modal-head">
          <div>
            <span className="eyebrow">CAREER OPPORTUNITY</span>
            <h2 id="editor-title">
              {item ? "Edit application" : "New application"}
            </h2>
            <p>Keep every detail and next step organized.</p>
          </div>
          <button aria-label="Close" onClick={close}>
            <X size={20} />
          </button>
        </div>
        <form onSubmit={submit}>
          <div className="form-grid">
            {fields.map(([key, label, type, required]) => (
              <label
                className={key === "notes" || key === "jobUrl" ? "wide" : ""}
                key={key}
              >
                {label}
                {required ? " *" : ""}
                {type === "select" ? (
                  <select
                    value={form[key]}
                    onChange={(e) => set(key, e.target.value)}
                  >
                    {STAGES.map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                ) : type === "textarea" ? (
                  <textarea
                    maxLength={2000}
                    rows={3}
                    value={form[key]}
                    onChange={(e) => set(key, e.target.value)}
                  />
                ) : (
                  <input
                    type={type}
                    required={Boolean(required)}
                    maxLength={
                      {
                        company: 100,
                        role: 120,
                        location: 100,
                        salary: 80,
                        jobUrl: 2000,
                        nextAction: 140,
                      }[key]
                    }
                    value={form[key]}
                    onChange={(e) => set(key, e.target.value)}
                  />
                )}
              </label>
            ))}
            {error && (
              <div className="alert wide" role="alert">
                {error}
              </div>
            )}
          </div>
          <div className="modal-actions">
            <button type="button" className="btn secondary" onClick={close}>
              Cancel
            </button>
            <button type="submit" disabled={busy} className="btn primary">
              {busy ? "Saving…" : item ? "Save changes" : "Add application"}{" "}
              <Check size={16} />
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
function AppContent() {
  const [user, setUser] = useState(null),
    [loading, setLoading] = useState(true),
    [items, setItems] = useState([]),
    [error, setError] = useState(""),
    [editor, setEditor] = useState(undefined),
    [remove, setRemove] = useState(null),
    [menu, setMenu] = useState(false);
  const nav = useNavigate();
  useEffect(() => {
    let mounted = true;
    api
      .get("/auth/me")
      .then(({ data }) => {
        if (mounted) setUser(data.user);
      })
      .catch(() => {})
      .finally(() => {
        if (mounted) setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, []);
  useEffect(() => {
    if (!user) return;
    let mounted = true;
    api
      .get("/applications")
      .then(({ data }) => {
        if (mounted) {
          setItems(data.applications);
          setError("");
        }
      })
      .catch((e) => {
        if (mounted) setError(errorMessage(e));
      });
    return () => {
      mounted = false;
    };
  }, [user]);
  async function refresh() {
    try {
      const { data } = await api.get("/applications");
      setItems(data.applications);
      setError("");
      setEditor(undefined);
    } catch (e) {
      setError(errorMessage(e));
      throw e;
    }
  }
  async function logout() {
    try {
      await api.post("/auth/logout");
    } catch {
      /* local sign-out regardless of network */
    }
    setItems([]);
    setUser(null);
    nav("/");
  }
  async function deleteNow() {
    try {
      await api.delete("/applications/" + remove._id);
      setItems((xs) => xs.filter((x) => x._id !== remove._id));
      setRemove(null);
    } catch (e) {
      setError(errorMessage(e));
      setRemove(null);
    }
  }
  if (loading)
    return (
      <div className="loading">
        <Brand /> Loading workspace…
      </div>
    );
  if (!user)
    return (
      <Auth
        onSuccess={(u) => {
          setUser(u);
          nav("/");
        }}
      />
    );
  const props = {
    items,
    add: () => setEditor(null),
    edit: setEditor,
    del: setRemove,
  };
  return (
    <div className="shell">
      <Nav user={user} logout={logout} open={menu} setOpen={setMenu} />
      <main className="main">
        <header className="topbar">
          <button
            className="mobile-menu"
            aria-label="Open menu"
            onClick={() => setMenu(true)}
          >
            <Menu size={21} />
          </button>
          <span>
            Workspace <i>/</i> <strong>CareerPilot</strong>
          </span>
          <div>
            <small>
              {new Date().toLocaleDateString("en-IN", {
                day: "numeric",
                month: "short",
                weekday: "short",
              })}
            </small>
            <span className="avatar">{user.name.charAt(0).toUpperCase()}</span>
          </div>
        </header>
        <div className="content">
          {error && (
            <div className="alert" role="alert">
              {error} <button onClick={refresh}>Retry</button>
            </div>
          )}
          <Routes>
            <Route path="/" element={<Home {...props} user={user} />} />
            <Route path="/applications" element={<Applications {...props} />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
          <footer>
            © {new Date().getFullYear()} CareerPilot{" "}
            <span>Built to make every opportunity count.</span>
          </footer>
        </div>
      </main>
      {editor !== undefined && (
        <Editor
          key={editor?._id || "new"}
          item={editor}
          close={() => setEditor(undefined)}
          saved={refresh}
        />
      )}
      {remove && (
        <div className="modal-backdrop">
          <div
            className="confirm"
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="confirm-title"
          >
            <Trash2 size={30} />
            <h2 id="confirm-title">Delete this application?</h2>
            <p>
              “{remove.role}” at {remove.company} will be permanently removed.
            </p>
            <div>
              <button className="btn secondary" onClick={() => setRemove(null)}>
                Keep it
              </button>
              <button className="btn danger" onClick={deleteNow}>
                Yes, delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
export default function App() {
  return <AppContent />;
}
