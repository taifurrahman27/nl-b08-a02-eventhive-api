# EventHive API

A RESTful backend API for **EventHive**, an event management and ticket booking platform. Users can register as attendees or organizers. Organizers can create and manage events, while authenticated users can book tickets and manage their bookings.

## Features

- User registration and login with JWT authentication
- Role-based authorization (Attendee and Organizer)
- Create, view, update, and delete events
- Search events by title and description
- Book event tickets
- View personal booking history
- Cancel bookings and restore available seats
- PostgreSQL database with relational constraints
- Centralized error handling
- Secure password hashing with bcrypt

## Technologies Used

- Node.js
- TypeScript
- Express.js
- PostgreSQL
- `pg` (PostgreSQL client)
- JSON Web Token (JWT)
- bcrypt
- Zod
- dotenv

## Project Setup

### Prerequisites

Make sure you have installed:

- Node.js (22.x or 24.x LTS)
- npm
- PostgreSQL database

### 1. Clone the repository

---bash
git clone https://github.com/taifurrahman27/nl-b08-a02-eventhive-api.git

---

### 2. Navigate to the project directory

---bash
cd nl-b08-a02-eventhive-api

---

### 3. Install dependencies

---bash
npm install

---

### 4. Configure environment variables

Create a `.env` file in the root directory:

---env
PORT=5000
DATABASE_URL=your_postgresql_connection_string
JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=1d

---

Replace the placeholder values with your actual configuration.

### 5. Run the development server

---bash
npm run dev

---

The server will run at:

---text
http://localhost:5000

---

### 6. Build the project

---bash
npm run build

---

### 7. Run the production server

---bash
npm start

---

## API Base URL

Local:

---text
http://localhost:5000/api/v1

---

Live:

---`

## API Endpoints

All successful API responses follow this general structure:

---json
{
"success": true,
"message": "Operation successful",
"data": {}
}
---`

### Authentication

| Method | Endpoint       | Access | Description           |
| ------ | -------------- | ------ | --------------------- |
| POST   | `/auth/signup` | Public | Register a new user   |
| POST   | `/auth/login`  | Public | Login and receive JWT |

### Events

| Method | Endpoint      | Access                  | Description       |
| ------ | ------------- | ----------------------- | ----------------- |
| POST   | `/events`     | Organizer               | Create an event   |
| GET    | `/events`     | Public                  | Get all events    |
| GET    | `/events/:id` | Public                  | Get event details |
| PATCH  | `/events/:id` | Event Owner (Organizer) | Update an event   |
| DELETE | `/events/:id` | Event Owner (Organizer) | Delete an event   |

### Bookings

| Method | Endpoint               | Access        | Description           |
| ------ | ---------------------- | ------------- | --------------------- |
| POST   | `/bookings`            | Authenticated | Book event tickets    |
| GET    | `/bookings`            | Authenticated | Get personal bookings |
| PATCH  | `/bookings/:id/cancel` | Booking Owner | Cancel a booking      |

## Authentication

Protected endpoints require a valid JWT token in the `Authorization` header.

---http
Authorization: Bearer YOUR_JWT_TOKEN

---

The API also supports sending the raw token in the header.

### User Roles

**Attendee**

- Browse events
- Book tickets
- View personal bookings
- Cancel personal bookings

**Organizer**

- Browse events
- Create events
- Update own events
- Delete own events
- Book tickets for other organizers' events
- View and cancel own bookings

## Business Rules

- New users are registered as attendees by default.
- Only attendees and organizers can register.
- Only organizers can create events.
- Organizers can manage only their own events.
- Organizers cannot book their own events.
- Tickets cannot be booked for past events.
- Bookings cannot exceed available seats.
- Available seats decrease after a successful booking.
- Cancelling a confirmed booking restores the available seats.
- Events with confirmed bookings cannot be deleted.
- Cancelled bookings are retained when an event is deleted.

## Error Handling

The API uses appropriate HTTP status codes:

| Status Code | Description                     |
| ----------- | ------------------------------- |
| 200         | Successful operation            |
| 201         | Resource created                |
| 400         | Bad request or validation error |
| 401         | Unauthorized                    |
| 403         | Forbidden                       |
| 404         | Resource not found              |
| 409         | Conflict                        |
| 500         | Internal server error           |

Error responses follow this structure:

---json
{
"success": false,
"message": "Error message"
}

---

## Database

The application uses PostgreSQL with three main tables:

- `users` — Stores user information and roles.
- `events` — Stores event details, pricing, and seat availability.
- `bookings` — Stores ticket booking information and booking status.

Database constraints and foreign keys help maintain data integrity.

## Project Structure

---text
src/
├── config/
│ ├── db.ts
│ └── initDB.ts
├── middleware/
│ └── auth.ts
├── middlewares/
│ └── errorHandler.ts
├── modules/
│ ├── auth/
│ │ ├── auth.controller.ts
│ │ ├── auth.route.ts
│ │ └── auth.service.ts
│ ├── events/
│ │ ├── events.controller.ts
│ │ ├── events.route.ts
│ │ └── events.service.ts
│ └── bookings/
│ ├── bookings.controller.ts
│ ├── bookings.route.ts
│ └── bookings.service.ts
├── utils/
│ └── AppError.ts
├── app.ts
└── server.ts

---

## Interview Video

## Deployment

---

**Assignment:** Programming Hero – Next Level Web Development, Assignment 2

**Project:** EventHive API

**Author:** Taifur Rahman

**GitHub Repository:** https://github.com/taifurrahman27/nl-b08-a02-eventhive-api
