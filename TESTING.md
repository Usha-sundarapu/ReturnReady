# ReturnReady — Testing Checklist and Evidence

## Purpose
This document records key workflows to verify before assessment submission. It is a test checklist, not a claim that all tests have passed.

## Test Environment
- Frontend: React + Vite
- Backend: Node.js + Express
- Database: MongoDB Atlas / Mongoose
- Test date: Add the date when each test is actually performed.
- Environment tested: Local development / deployed application (specify)

## Manual Test Checklist

| ID | Area | Test | Expected result | Actual result / evidence | Status |
|---|---|---|---|---|
| T01 | Registration | Register with valid details | Account is created and user can proceed to login | Record result | Not recorded |
| T02 | Registration | Submit missing or invalid fields | Validation message or safe error is shown | Record result | Not recorded |
| T03 | Login | Login with valid credentials | Login succeeds and protected area opens | Record result | Not recorded |
| T04 | Login | Login with incorrect credentials | Login fails without exposing sensitive details | Record result | Not recorded |
| T05 | Authentication | Open a protected page/API without a token | Access is denied or user is redirected | Record result | Not recorded |
| T06 | Purchases | Create a purchase with valid information | Purchase is saved and appears in the UI | Record result | Not recorded |
| T07 | Purchases | View, edit, and delete a purchase | Changes persist and deleted item is removed | Record result | Not recorded |
| T08 | Data isolation | Try to access another user's purchase, if applicable | User cannot view or modify another user's data | Record result | Not recorded |
| T09 | Dashboard | View dashboard and recent purchases | Data shown matches saved records | Record result | Not recorded |
| T10 | Deadlines | Check return/warranty deadline display | Dates and status are displayed consistently with saved data | Record result | Not recorded |
| T11 | Search/filter | Search or filter purchase records | Matching records appear; clearing filters restores list | Record result | Not recorded |
| T12 | Documents | Upload a supported document | Upload succeeds and document is associated with the correct record | Record result | Not recorded |
| T13 | Documents | Download or open an uploaded document | Correct file is retrieved; unauthorized access is blocked | Record result | Not recorded |
| T14 | Error handling | Trigger invalid input or unavailable API | App displays a useful error and does not crash | Record result | Not recorded |
| T15 | Regression | Refresh, log out, and log back in | App behavior and saved data remain consistent | Record result | Not recorded |

## How to Record Evidence
For every test actually performed:
1. Record the date and whether it was local or deployed.
2. Mark **Pass**, **Fail**, or **Blocked**.
3. Note the observed result, not just the expected result.
4. Save a screenshot or relevant sanitized log if useful.
5. If a bug is fixed, rerun the failing test and related regression checks.

## Automated Testing
Do not claim automated test coverage unless a test framework/scripts exist and the tests have actually been executed. Add the command, test count, and result here only after confirming them.

