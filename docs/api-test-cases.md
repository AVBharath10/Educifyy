# API Test Cases (Educify)

This document captures baseline and deeper API test cases for the Educify project. It is intended for manual verification using Postman and can later be automated.

## Environment
Base URL: `http://localhost:3000`
Auth: Cookie `auth-token` set after login

## Baseline Test Cases

TC-API-001: Signup with valid data
Endpoint: `POST /api/auth/signup`
Preconditions: None
Request body fields: `email`, `password`, `confirmPassword`, `fullName`
Expected result: Status `200`, `success: true`, `data.user` has `id`, `email`, `name`, `data.token` present, message `Signup successful`

TC-API-002: Signup with weak password
Endpoint: `POST /api/auth/signup`
Preconditions: None
Request body: password shorter than 8 chars
Expected result: Status `400`, `success: false`, error contains `Password must be at least 8 characters`

TC-API-003: Login with valid credentials
Endpoint: `POST /api/auth/login`
Preconditions: User exists
Request body fields: `email`, `password`
Expected result: Status `200`, `success: true`, `data.user` has `id`, `email`, `name`, `data.token` present, message `Login successful`, cookie `auth-token` set

TC-API-004: Login with invalid password
Endpoint: `POST /api/auth/login`
Preconditions: User exists
Request body: valid email, wrong password
Expected result: Status `401`, `success: false`, error `Invalid email or password`

TC-API-005: Get courses (public)
Endpoint: `GET /api/courses?page=1&limit=10`
Preconditions: None
Expected result: Status `200`, `success: true`, `data.data` is an array, `data.pagination` has `page`, `limit`, `total`, `pages`

TC-API-006: Create course (authorized)
Endpoint: `POST /api/courses`
Preconditions: Auth cookie present from login
Request body fields: `title`, `description`, `category`, `difficulty`, `price`, `duration`
Expected result: Status `201`, `success: true`, message `Course created successfully`, `data.id`, `data.title`, `data.status`, `data.createdAt`

TC-API-007: Create course (unauthorized)
Endpoint: `POST /api/courses`
Preconditions: No auth cookie
Expected result: Status `401`, `success: false`, error `Unauthorized`

## Deeper Test Coverage

TC-API-101: Signup with existing email
Endpoint: `POST /api/auth/signup`
Preconditions: User exists with same email
Expected result: Status `409`, `success: false`, error `Email already registered`

TC-API-102: Signup with invalid email format
Endpoint: `POST /api/auth/signup`
Preconditions: None
Request body: invalid email format
Expected result: Status `400`, `success: false`, error `Invalid email format`

TC-API-103: Signup with password mismatch
Endpoint: `POST /api/auth/signup`
Preconditions: None
Request body: `password` != `confirmPassword`
Expected result: Status `400`, `success: false`, error `Passwords don't match`

TC-API-104: Login with missing password
Endpoint: `POST /api/auth/login`
Preconditions: None
Request body: missing `password`
Expected result: Status `400`, `success: false`, error `Password is required`

TC-API-105: Login with missing email
Endpoint: `POST /api/auth/login`
Preconditions: None
Request body: missing `email`
Expected result: Status `400`, `success: false`, error `Invalid email format`

TC-API-106: Login with unregistered email
Endpoint: `POST /api/auth/login`
Preconditions: None
Request body: valid email not in system
Expected result: Status `401`, `success: false`, error `Invalid email or password`

TC-API-107: Create course with missing title
Endpoint: `POST /api/courses`
Preconditions: Auth cookie present
Request body: missing `title`
Expected result: Status `400`, `success: false`, error contains `Title must be at least 5 characters`

TC-API-108: Create course with invalid category
Endpoint: `POST /api/courses`
Preconditions: Auth cookie present
Request body: invalid `category`
Expected result: Status `400`, `success: false`

TC-API-109: Create course with negative price
Endpoint: `POST /api/courses`
Preconditions: Auth cookie present
Request body: `price: -1`
Expected result: Status `400`, `success: false`, error `Price must be non-negative`

TC-API-110: Create course with long title
Endpoint: `POST /api/courses`
Preconditions: Auth cookie present
Request body: `title` longer than 200 chars
Expected result: Status `400`, `success: false`

TC-API-111: Create course without auth cookie
Endpoint: `POST /api/courses`
Preconditions: None
Expected result: Status `401`, `success: false`, error `Unauthorized`

TC-API-112: Get courses with invalid page or limit
Endpoint: `GET /api/courses?page=-1&limit=0`
Preconditions: None
Expected result: Status `200` or `400` depending on server behavior. If `200`, verify default or empty pagination response. If `400`, verify error message.

TC-API-113: Search courses without query
Endpoint: `GET /api/search/courses?q=`
Preconditions: None
Expected result: Status `400`, `success: false`, error `Search query is required`

TC-API-114: Search courses with valid query
Endpoint: `GET /api/search/courses?q=web&limit=5`
Preconditions: None
Expected result: Status `200`, `success: true`, `data` is an array

TC-API-115: Logout clears auth cookie
Endpoint: `POST /api/auth/logout`
Preconditions: Auth cookie present
Expected result: Status `200`, `success: true`, message `Logout successful`

## Notes
For protected routes, login first so Postman stores the `auth-token` cookie. These are baseline and deeper cases; expand further with performance and security testing as needed.
