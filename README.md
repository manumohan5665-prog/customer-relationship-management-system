# CRM Workspace – Customer Relationship Management System

A full-stack Customer Relationship Management (CRM)
application built using the MERN stack. It enables users
to securely manage customer information, track customer
statuses and monitor customer statistics through a
responsive dashboard.

## Live Demo

- Frontend: https://customer-relationship-management-sy-psi.vercel.app
- Backend: https://customer-relationship-management-system-7ud3.onrender.com

## Application Screenshots

### Dashboard

![CRM Dashboard](docs/screenshots/dashboard.png)

### Customer Management

![Customer Management](docs/screenshots/customers.png)

### Authentication

| Login | Registration |
|-------|--------------|
| ![Login](docs/screenshots/login.png) | ![Registration](docs/screenshots/register.png) |

### Add Customer

![Add Customer](docs/screenshots/add-customer.png)

### Customer Details

![Customer Details](docs/screenshots/customer-details.png)

### Edit Customer

![Edit Customer](docs/screenshots/edit-customer.png)

### User Profile

![User Profile](docs/screenshots/profile.png)

### Mobile Responsive Design

<img src="docs/screenshots/mobile-dashboard.png"
     alt="Mobile Responsive Dashboard"
     width="300" />

## Features

### Authentication

- User registration and login
- Secure password hashing using Bcrypt
- JWT-based authentication
- Protected routes
- Persistent login sessions
- Secure client-side logout
- User profile management (read-only)

### Customer Management

- Create new customers
- View customer details
- Update customer information
- Delete customer records
- Search customers by name, email, phone or company
- Filter customers by status
- Customer status management: Lead, Active and Inactive
- User-specific customer records

### Dashboard

- Total customer count
- Active customer count
- Lead count
- Inactive customer count
- Recent customer records
- Dynamic database-driven statistics

### Security and Validation

- Password hashing with Bcrypt
- JWT verification middleware
- User-specific data access control
- Helmet security middleware
- Restricted CORS configuration
- Authentication rate limiting
- Frontend and backend validation
- Global error handling
- Environment variable protection

### User Interface

- Responsive dashboard
- Mobile-friendly sidebar
- Reusable React components
- Customer management modals
- Loading indicators
- Toast notifications
- Custom 404 page
- Accessible form controls

## Technology Stack

### Frontend

- React.js
- Vite
- Tailwind CSS
- React Router
- Axios
- Context API
- Lucide React
- React Hot Toast

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- Bcrypt.js
- Helmet
- Express Rate Limit
- CORS
- Dotenv

### Development and Deployment

- Git and GitHub
- Postman
- MongoDB Atlas
- Render
- Vercel
- Visual Studio Code

## System Architecture

```mermaid
flowchart TD
    A[React Frontend - Vercel]
    B[Express REST API - Render]
    C[MongoDB Atlas]
    A <-->|HTTPS / Axios / JWT| B
    B <-->|Mongoose| C
```

## Project Structure

```text
mern-crm/
├── client/
│   ├── public/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── layouts/
│   │   ├── pages/
│   │   ├── routes/
│   │   └── utils/
│   ├── .env.example
│   ├── package.json
│   ├── vite.config.js
│   └── vercel.json
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── .env.example
│   ├── app.js
│   └── package.json
├── .gitignore
└── README.md
```

## Getting Started

### Prerequisites

- Node.js
- npm
- Git
- MongoDB Atlas account or MongoDB instance

### 1. Clone the Repository

```bash
git clone https://github.com/manumohan5665-prog/customer-relationship-management-system.git
cd mern-crm
```

### 2. Backend Setup

```bash
cd server
npm install
```

Create a `.env` file inside the server directory.

```env
PORT=5000
NODE_ENV=development
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_jwt_secret
JWT_EXPIRES_IN=1d
CLIENT_URL=http://localhost:5173
```

Start the backend:

```bash
npm run dev
```

Backend runs at:

http://localhost:5000

### 3. Frontend Setup

Open another terminal from the project root.

```bash
cd client
npm install
```

Create a `.env` file inside the client directory.

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

Frontend runs at:

http://localhost:5173

## REST API Endpoints

### Authentication

| Method | Endpoint | Access |
|--------|----------|--------|
| POST | /api/auth/register | Public |
| POST | /api/auth/login | Public |
| GET | /api/auth/me | Protected |

For detailed request bodies, response examples, validation rules and authentication instructions, see the [REST API Documentation](docs/API.md).

### Customer Management

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/customers | Create customer |
| GET | /api/customers | Get all owned customers |
| GET | /api/customers/:id | Get customer details |
| PUT | /api/customers/:id | Update customer |
| DELETE | /api/customers/:id | Delete customer |

All customer endpoints require a valid JWT token.

## Testing

The application was manually tested using Postman
and browser-based testing.

Testing covered:

- Authentication and authorization
- Customer CRUD operations
- Input validation
- Invalid and expired JWT tokens
- User-specific data isolation
- Dashboard statistics
- CORS configuration
- Protected routes
- Responsive design
- Production deployment

All 43 final live application checks passed during
manual testing.

## Deployment

| Service | Platform |
|---------|----------|
| Frontend | Vercel |
| Backend | Render |
| Database | MongoDB Atlas |
| Source Code | GitHub |

## Known Limitations

- Render free-tier hosting may experience cold starts.
- JWT tokens are stored in browser localStorage.
- Logout removes the local token without server-side revocation.
- Rate limiting uses in-memory storage.
- Customer search and filtering are client-side.
- The production CORS allowlist includes an explicit domain.

## Future Enhancements

- Role-based access control
- Customer interaction history
- Advanced analytics and charts
- Server-side pagination and search
- CSV import and export
- Email notifications
- Refresh token authentication
- Password reset functionality
- Dark mode

## Author

**Manu Mohandas**

Full Stack Web Developer

- Portfolio: https://manuonline.netlify.app

## Acknowledgements

This project was developed as part of a MERN Stack
Full Stack Development assignment and demonstrates
the integration of frontend, backend, database,
authentication and cloud deployment technologies.