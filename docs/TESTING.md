# Manual QA checklist

Run the automated checks (`npm run lint`, `npm test`, `npm run build`), then manually verify the following using a local MongoDB instance or Atlas.

- [ ] Register with a valid email and password of at least 8 characters; land on the dashboard.
- [ ] Reject malformed emails, short passwords, and duplicate account registration.
- [ ] Sign out, sign in with correct credentials, reject an incorrect password.
- [ ] Create an application with company and role only; verify it appears in MongoDB and on the dashboard.
- [ ] Add all optional fields, including a valid HTTP(S) link and follow-up date.
- [ ] Edit the application's status; confirm the pipeline chart and counts reflect the change.
- [ ] Filter by status and search by company, role and location.
- [ ] Remove an application after confirmation; verify database deletion and metric update.
- [ ] Verify another account cannot access or alter that application's record.
- [ ] Force API offline; check that a friendly error appears and retry recovers after restart.
- [ ] Inspect at 375px and 1440px, keyboard-test inputs, inspect browser console for errors.
- [ ] Sign out and refresh; protected data should not reappear.

## Known limitations

- Manual entry only; no job-board scraping, AI recommendations, email reminders, password recovery or external calendar syncing.
- Dashboard follow-ups are date-based and displayed locally; no push notifications are sent.
- Account sessions use a 7-day HTTP-only signed cookie; logging out clears the browser cookie but does not maintain a server-side revocation list.
- The sample setup is intended for local evaluation; production hosting requires HTTPS, configured origin, secure cookies and further deployment review.
- No automated browser E2E suite; API integration tests cover the primary backend workflows.
