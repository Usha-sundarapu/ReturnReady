# ReturnReady — Known Limitations and Future Improvements

## Purpose
This document distinguishes potential risks and areas to verify from confirmed limitations. Remove or update any item that no longer applies after checking the actual source code and deployed application.

## Areas to Verify Before Submission

### Authentication and Session Security
- Confirm how JWTs are stored, sent, expired, and invalidated on logout.
- If JWTs are stored in browser localStorage, note the XSS exposure risk and consider a more secure cookie-based approach for a production version.
- Verify protected API routes reject missing, invalid, or expired tokens.

### Input Validation and Error Handling
- Check validation on both frontend and backend for required fields, invalid dates, and malformed values.
- Confirm API errors are handled consistently and do not expose stack traces, credentials, or internal details to users.

### Document Upload and Storage
- Confirm allowed file types, file-size limits, and access restrictions.
- Verify documents are linked to the correct user's purchase.
- If uploads are stored on the hosting server's local disk, confirm whether that storage persists across restarts/redeployments. Ephemeral hosting storage may require external object storage.

### Deployment and Configuration
- Confirm frontend production configuration points to the deployed backend rather than localhost.
- Keep MongoDB credentials, JWT secrets, and other private environment variables out of GitHub.
- Verify CORS allows only the intended frontend origin in production.
- Confirm the deployed backend can reach MongoDB Atlas and that database access is restricted appropriately.

### Testing and Documentation
- Record actual manual test results and any automated test results that were run.
- Confirm API documentation matches the current source code.
- Keep screenshots and demo data free of real personal information and secrets.

## Future Improvements
- Add automated unit and API integration tests.
- Strengthen server-side validation and centralized error handling.
- Improve production session security and token handling.
- Use durable, secure document storage if required by deployment.
- Add more accessible UI feedback and loading/error states.
- Add CI checks and maintain deployment documentation.


