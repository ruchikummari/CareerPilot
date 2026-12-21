# Code0 Development Activity Log

## Project: CareerPilot
**Role:** Software Developer Intern Assessment
**Tool:** Frigga Code0
**Technology:** MERN Stack

---

## Activity 1: Backend Port Conflict Resolution

**Problem:** The backend encountered an EADDRINUSE error
on port 5000.

**Code0 Contribution:** Assisted in resolving the port
conflict and updating the Vite API proxy to port 5001.

**Verification:** Executed npm run dev and verified
application accessibility through the browser.

**Outcome:** The application was accessible locally
using the updated configuration.

---

## Activity 2: Duplicate Mongoose Index Resolution

**Problem:** Mongoose reported a duplicate email index.

**Code0 Contribution:** Removed the redundant schema.index()
declaration while preserving the unique email constraint.

**Verification:** Reviewed the User model and executed
npm test. All seven backend tests passed.

**Outcome:** Redundant index declaration removed while
maintaining email uniqueness.

---

## Activity 3: Frontend Code Review

**Objective:** Identify potential frontend improvements.

**Code0 Contribution:** Reviewed the React frontend and
generated an improvement plan for developer approval.

**Verification:** Reviewed and approved the proposed plan
through the Code0 Tasks panel.

**Outcome:** A structured frontend improvement plan
was prepared and approved.

---

## Activity 4: Frontend Improvement and Debugging

**Objective:** Implement the approved frontend improvements.

**Code0 Contribution:** Started frontend modifications.
Implementation was interrupted due to the OpenRouter
daily request limit, leaving a JSX syntax error.

**Verification:** The missing closing brace was corrected
separately with ChatGPT assistance.

Commands executed:
- npm run lint
- npm run build

**Outcome:** ESLint completed successfully and the
production build passed. The complete improvement plan
remains unverified.

---

## Learning Experience

Code0 assisted in debugging, configuration management,
code review and frontend development. I learned the
importance of independently reviewing AI-generated code,
testing changes and validating application functionality.

Additional ChatGPT assistance was used for troubleshooting
and documentation.