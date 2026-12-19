# ReturnReady — API Documentation

## Overview
ReturnReady uses a React frontend and a Node.js/Express backend with MongoDB/Mongoose for data storage. The frontend communicates with the backend through HTTP API requests.

**Important:** This document is a safe API documentation framework. Verify the exact route paths, HTTP methods, request fields, response shapes, and authentication middleware in the current backend source before treating the endpoint table as a complete API contract.

## Base URL
- Local development: `http://localhost:5000` (confirm the configured port)
- Deployed backend: Add the actual public backend URL after deployment.

## API Route Groups

| Route group | Purpose | Authentication |
|---|---|---|
| `/api/auth` | Registration and login | Confirm per route |
| `/api/products` | Purchase/product record operations | Confirm middleware and ownership checks |
| `/api/documents` | Document upload and retrieval, if implemented under this group | Confirm per route |
| `/api/contact` | Contact, message, or admin-related functionality, if implemented | Confirm per route |

Route groups above are based on the project structure discussed during development. They are not a substitute for checking the actual route declarations.

## Endpoint Reference — Complete From Source

For each endpoint found in the backend route files, add a row:

| Method | Exact path | Purpose | Auth required? | Request body/query | Success response | Error responses |
|---|---|---|---|---|---|---|
| Fill from source | Fill from source | Describe behavior | Yes/No | Exact fields | Actual response | Actual errors |

## Authentication
- Record the actual authentication mechanism used by the backend.
- Document how the frontend sends the token (for example, an Authorization header) only after verifying the implementation.
- Never publish real tokens, credentials, or secret environment values.

## Data and Error Handling
- Document the Mongoose models and fields relevant to each endpoint after checking the schema files.
- Confirm that user-specific records are protected by ownership checks.
- Describe validation and error responses based on actual code, not assumptions.

## Environment Configuration
List variable names only; do not include secret values. Confirm names from the backend configuration files before publishing.

## Verification Checklist
- [ ] Read all Express route declarations and record exact paths/methods.
- [ ] Confirm authentication middleware on protected endpoints.
- [ ] Confirm user ownership checks for data and document access.
- [ ] Confirm request validation and response/error formats.
- [ ] Confirm frontend API base URL configuration.
- [ ] Update this document after deployment and test the documented endpoints.


