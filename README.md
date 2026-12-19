# ReturnReady
### Your Purchase & Warranty Vault

**Never lose track of a purchase, return deadline, or warranty again.**

ReturnReady is a MERN stack web application designed to help users organize their purchases, manage product information, store important documents, and keep track of return and warranty deadlines in one convenient place.

Instead of searching through emails, receipts, and scattered files, users can manage their purchase-related information through a centralized dashboard.

---

## 1. Problem Statement

After purchasing products, users often struggle to:

- Remember return deadlines and warranty expiry dates.
- Find receipts, invoices, and warranty documents when needed.
- Keep purchase information organized across different platforms.
- Track multiple products and their important dates.
- Access product-related information without searching through scattered records.

ReturnReady addresses these problems by providing a centralized purchase and warranty management system.

## 2. Key Features

### User Authentication
- User registration and login.
- JWT-based authentication.
- Protected application functionality for authenticated users.

### Purchase Management
- Add new purchases with product information.
- View saved purchases.
- Update existing product details.
- Delete purchase records.
- Maintain purchase information in one place.

### Dashboard
- Centralized overview of saved purchases.
- Recent purchases section.
- Quick access to product information.
- Visibility into important return and warranty deadlines.

### Search and Filtering
- Search saved purchases.
- Filter product records for easier access.
- Quickly locate specific purchase information.

### Document Management
- Upload purchase-related documents.
- Associate documents with product records.
- Download stored documents when required.

### Contact and Messaging
- Contact functionality for user communication.
- Message handling through the backend.

---

## 3. Application Workflow

The application follows a simple user journey.

```mermaid
flowchart TD
    A[Open ReturnReady] --> B[Register or Login]
    B --> C[Access Dashboard]
    C --> D[View Purchases and Deadlines]
    C --> E[Add a Purchase]
    E --> F[Save Product Information]
    F --> G[Manage Purchase Records]
    G --> H[Upload Related Documents]
    H --> I[Search and Retrieve Information]
    D --> J[Track Return and Warranty Dates]
```

### Purchase Management Workflow

1. The user registers or logs in to the application.
2. The dashboard provides access to purchase information.
3. The user adds a new purchase and enters the relevant details.
4. The backend validates and processes the request.
5. The purchase information is stored in MongoDB.
6. The user can view, edit, search, or delete saved purchases.
7. Related documents can be uploaded and retrieved when required.

### Document Management Workflow

1. The user selects a purchase-related document.
2. The document is uploaded through the application.
3. The backend handles the upload and document information.
4. The stored document can be accessed and downloaded later.

---

## 4. Technology Stack

| Technology | Purpose |
|---|---|
| React.js | Interactive frontend and user interface |
| Vite | Frontend development and build tooling |
| CSS | Application styling |
| Node.js | Backend runtime |
| Express.js | REST API and server-side request handling |
| MongoDB | Persistent data storage |
| Mongoose | MongoDB data modeling |
| JWT | Authentication and protected access |
| Git & GitHub | Version control and project hosting |

---

## 5. System Architecture

![ReturnReady System Architecture](./docs/architecture.png)
ReturnReady follows a client-server architecture.

```mermaid
flowchart LR
    U[User] --> F[React Frontend]
    F -->|HTTP Requests| B[Express Backend]
    B --> A[Authentication Middleware]
    B --> R[API Routes]
    R --> M[Mongoose Models]
    M --> D[(MongoDB Database)]
    B --> S[Document Storage]
```

### Frontend
The React application provides the user interface for authentication, dashboard navigation, purchase management, search, and document operations.

### Backend
The Express server handles API requests, authentication, product operations, contact functionality, and document management.

### Database
MongoDB stores application data through Mongoose models for users, products, documents, and contact messages.

---

## 6. Project Structure

```text
ReturnReady/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── server/
│   ├── middleware/
│   │   ├── admin.js
│   │   ├── adminMiddleware.js
│   │   └── auth.js
│   ├── models/
│   │   ├── Contact.js
│   │   ├── Document.js
│   │   ├── Product.js
│   │   └── User.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── contact.js
│   │   ├── documents.js
│   │   └── products.js
│   ├── server.js
│   └── package.json
│
├── .gitignore
└── README.md
```

---

## 7. Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB Atlas account or a local MongoDB instance
- Git

### Step 1: Clone the Repository

```bash
git clone https://github.com/Usha-sundarapu/ReturnReady.git
cd ReturnReady
```

### Step 2: Configure the Backend

```bash
cd server
npm install
```

Create a `.env` file inside the `server` folder.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_secret
```

Replace the placeholder values with your own configuration. Never commit your `.env` file or credentials to GitHub.

Start the backend:

```bash
npm run dev
```

### Step 3: Configure the Frontend

Open another terminal from the project root:

```bash
cd client
npm install
npm run dev
```

Open the local development URL provided by Vite in your browser.

---

## 8. Security and Data Handling

The project incorporates:

- JWT-based authentication.
- Authentication middleware for protected functionality.
- Server-side API request handling.
- Environment variables for sensitive configuration.
- MongoDB-backed data persistence.
- Git ignore rules for environment files and unnecessary generated content.

---

## 9. Testing and Verification

The application was manually tested during development to verify key user workflows.

| Area | Verification |
|---|---|
| Authentication | Registration and login workflow |
| Purchases | Create, view, update, and delete operations |
| Dashboard | Purchase overview and navigation |
| Search | Product search and filtering |
| Documents | Upload and download workflow |
| Backend | API interaction and database connectivity |

Automated test coverage is a planned improvement and should be added as the project evolves.

---

## 10. AI-Assisted Development

AI tools were used as supporting resources during development and debugging. Code0 was used for analysis and investigation rather than being treated as a replacement for independent development.

| Activity | How Code0 Was Used |
|---|---|
| Test Coverage Analysis | Reviewed the project's testing coverage, identified missing automated tests, and suggested test scenarios. |
| Bug Investigation | Investigated an issue involving the Recent Purchases section during dashboard navigation and explored possible causes. |
| Code Review | Examined project code, identified potential issues, and provided suggestions for further review. |

AI-generated suggestions were evaluated during development. The developer remained responsible for implementation, understanding, and verification.

---

## 11. Future Enhancements

- Automated unit and integration testing.
- Email notifications for upcoming return and warranty deadlines.
- Improved document categorization and management.
- Cloud deployment and production configuration.
- Enhanced dashboard analytics.
- Additional security and validation improvements.

---

## 12. Project Links

**GitHub Repository:**  
https://github.com/Usha-sundarapu/ReturnReady

**Application:**  
Purchase & Warranty Management System

**Project Type:**  
Full-Stack Web Application | MERN Stack

---

## Author

Developed as part of a Software Developer Internship Assessment.

**ReturnReady — Your purchases. Your documents. Your deadlines. All in one place.**
