# CRM Workspace – REST API Documentation

## Overview

The CRM REST API provides authentication, user profile
retrieval and customer management functionality.

The backend is built using Node.js, Express.js,
MongoDB and Mongoose.

## Base URLs

Production:
https://customer-relationship-management-system-7ud3.onrender.com/api

Development:
http://localhost:5000/api

## Authentication

Protected endpoints require a valid JWT token.

Include the following headers:

```http
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: application/json
```

The JWT token is returned after successful login.
Tokens expire after one day with the current configuration.

## 1. Health Check

- Method: GET
- Endpoint: /
- Authentication: Not required

Use the backend root URL without the /api suffix.

### Success Response – 200 OK

```json
{
  "success": true,
  "message": "CRM API is running!"
}
```

## 2. Register User

- Method: POST
- Endpoint: /api/auth/register
- Authentication: Not required

### Request Body

```json
{
  "name": "Test User",
  "email": "testuser@example.com",
  "password": "Test@12345"
}
```

### Success Response – 201 Created

```json
{
  "success": true,
  "message": "User registered successfully",
  "user": {
    "id": "USER_ID",
    "name": "Test User",
    "email": "testuser@example.com"
  }
}
```

### Validation Rules

- Name, email and password are required.
- Email must have a valid format.
- Password must contain at least 6 characters.
- Password must not exceed 72 UTF-8 bytes.
- Email must be unique.
- Passwords are hashed using Bcrypt.

### Possible Status Codes

- 201: Registration successful
- 400: Invalid input
- 409: Email already registered
- 429: Too many authentication requests
- 500: Internal server error

## 3. Login User

- Method: POST
- Endpoint: /api/auth/login
- Authentication: Not required

### Request Body

```json
{
  "email": "testuser@example.com",
  "password": "Test@12345"
}
```

### Success Response – 200 OK

```json
{
  "success": true,
  "message": "Login successful",
  "token": "YOUR_JWT_TOKEN",
  "user": {
    "id": "USER_ID",
    "name": "Test User",
    "email": "testuser@example.com"
  }
}
```

### Possible Status Codes

- 200: Login successful
- 400: Missing credentials
- 401: Invalid email or password
- 429: Too many authentication requests
- 500: Internal server error

## 4. Get Current User

- Method: GET
- Endpoint: /api/auth/me
- Authentication: Required

### Success Response – 200 OK

```json
{
  "success": true,
  "user": {
    "id": "USER_ID",
    "name": "Test User",
    "email": "testuser@example.com",
    "createdAt": "2026-12-01T10:00:00.000Z"
  }
}
```

### Possible Status Codes

- 200: User retrieved successfully
- 401: Missing, invalid or expired token
- 500: Internal server error

## 5. Create Customer

- Method: POST
- Endpoint: /api/customers
- Authentication: Required

### Request Body

```json
{
  "name": "Arjun Kumar",
  "email": "arjun@example.com",
  "phone": "+91 9876543210",
  "company": "ABC Technologies",
  "address": "Kottayam, Kerala",
  "status": "Lead",
  "notes": "Interested in website development"
}
```

### Success Response – 201 Created

```json
{
  "success": true,
  "message": "Customer created successfully",
  "customer": {
    "_id": "CUSTOMER_ID",
    "user": "USER_ID",
    "name": "Arjun Kumar",
    "email": "arjun@example.com",
    "phone": "+91 9876543210",
    "company": "ABC Technologies",
    "address": "Kottayam, Kerala",
    "status": "Lead",
    "notes": "Interested in website development",
    "createdAt": "2026-12-01T10:00:00.000Z",
    "updatedAt": "2026-12-01T10:00:00.000Z"
  }
}
```

### Validation Rules

- Name, email and phone are required.
- Email must have a valid format.
- Phone must contain between 7 and 15 digits.
- Phone may include supported formatting characters.
- Status must be Lead, Active or Inactive.
- Default status is Lead.
- Company, address and notes are optional strings.
- Customer ownership is assigned by the backend.

### Possible Status Codes

- 201: Customer created
- 400: Invalid customer data
- 401: Unauthorized
- 500: Internal server error

## 6. Get All Customers

- Method: GET
- Endpoint: /api/customers
- Authentication: Required

Returns only customers owned by the authenticated user,
sorted by creation date, newest first.

### Success Response – 200 OK

```json
{
  "success": true,
  "count": 1,
  "customers": [
    {
      "_id": "CUSTOMER_ID",
      "user": "USER_ID",
      "name": "Arjun Kumar",
      "email": "arjun@example.com",
      "phone": "+91 9876543210",
      "company": "ABC Technologies",
      "status": "Lead"
    }
  ]
}
```

### Empty Response

```json
{
  "success": true,
  "count": 0,
  "customers": []
}
```

### Possible Status Codes

- 200: Customers retrieved
- 401: Unauthorized
- 500: Internal server error

## 7. Get Customer by ID

- Method: GET
- Endpoint: /api/customers/:id
- Authentication: Required

Replace :id with the customer's MongoDB ObjectId.

### Success Response – 200 OK

```json
{
  "success": true,
  "customer": {
    "_id": "CUSTOMER_ID",
    "name": "Arjun Kumar",
    "email": "arjun@example.com",
    "phone": "+91 9876543210",
    "status": "Lead"
  }
}
```

### Possible Status Codes

- 200: Customer retrieved
- 400: Invalid customer ID
- 401: Unauthorized
- 404: Customer not found
- 500: Internal server error

## 8. Update Customer

- Method: PUT
- Endpoint: /api/customers/:id
- Authentication: Required

### Request Body

```json
{
  "name": "Arjun Kumar",
  "email": "arjun@example.com",
  "phone": "+91 9876543210",
  "company": "ABC Technologies India",
  "address": "Kottayam, Kerala",
  "status": "Active",
  "notes": "Customer successfully onboarded"
}
```

Name, email and phone must be included.
Other supported fields are optional.

### Success Response – 200 OK

```json
{
  "success": true,
  "message": "Customer updated successfully",
  "customer": {
    "_id": "CUSTOMER_ID",
    "name": "Arjun Kumar",
    "company": "ABC Technologies India",
    "status": "Active"
  }
}
```

### Possible Status Codes

- 200: Customer updated
- 400: Invalid ID or customer data
- 401: Unauthorized
- 404: Customer not found
- 500: Internal server error

## 9. Delete Customer

- Method: DELETE
- Endpoint: /api/customers/:id
- Authentication: Required

Permanently deletes an owned customer record.

### Success Response – 200 OK

```json
{
  "success": true,
  "message": "Customer deleted successfully"
}
```

### Possible Status Codes

- 200: Customer deleted
- 400: Invalid customer ID
- 401: Unauthorized
- 404: Customer not found
- 500: Internal server error

## Customer Status Values

| Status | Description |
|--------|-------------|
| Lead | Potential customer |
| Active | Current customer |
| Inactive | Inactive customer |

## HTTP Status Codes

| Code | Meaning |
|------|---------|
| 200 | OK |
| 201 | Created |
| 204 | No Content – CORS preflight |
| 400 | Bad Request |
| 401 | Unauthorized |
| 403 | Forbidden – rejected CORS origin |
| 404 | Not Found |
| 409 | Conflict |
| 429 | Too Many Requests |
| 500 | Internal Server Error |

## Error Response Format

```json
{
  "success": false,
  "message": "Error description"
}
```

### Invalid Token Example

```json
{
  "success": false,
  "message": "Invalid or expired token"
}
```

### Customer Not Found Example

```json
{
  "success": false,
  "message": "Customer not found"
}
```

## Rate Limiting

Registration and login share a rate limit of
10 authentication requests per IP address
within a 15-minute window.

Exceeding the limit returns HTTP 429.

The current implementation uses in-memory storage.

## Security

- Bcrypt password hashing
- JWT authentication
- Customer ownership validation
- Protected API endpoints
- Helmet security headers
- Restricted CORS allowlist
- Authentication rate limiting
- Request validation
- Global error handling

Users cannot retrieve, update or delete customer
records belonging to another user.

Cross-user customer requests return HTTP 404
to avoid revealing the existence of private records.

## Postman Testing

1. Create a CRM Postman collection.
2. Configure the base URL.
3. Register a test user.
4. Login using the registered credentials.
5. Save the returned JWT token.
6. Configure Bearer Token authentication.
7. Test the current user endpoint.
8. Test all customer CRUD endpoints.
9. Verify invalid and unauthorized requests.
10. Verify customer ownership using two accounts.

## Implementation Notes

- Customer search and filtering are client-side.
- Dashboard statistics are calculated from customer data.
- There is no separate dashboard analytics API.
- Logout is handled by the frontend.
- Server-side token revocation is not implemented.
- Customer deletion is permanent.
- Response examples use illustrative IDs and dates.
- Some customer response examples are abbreviated.
- Render free-tier hosting may experience cold starts.