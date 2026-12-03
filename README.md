# EventHive API

A RESTful backend API for **EventHive**, an event management and ticket booking platform. It allows users to register as attendees or organizers, explore events, book tickets, and manage their bookings.

Organizers can create and manage their own events, while attendees can book tickets and manage their reservations.

## Live Deployment

**Live API:** https://nl-b08-a02-eventhive-api.onrender.com

**API Base URL:** https://nl-b08-a02-eventhive-api.onrender.com/api/v1

**GitHub Repository:** https://github.com/taifurrahman27/nl-b08-a02-eventhive-api

## Features

- User registration and login with JWT authentication
- Role-based authorization (Attendee and Organizer)
- Create, view, update, and delete events
- Search events by title and description
- Book event tickets
- View personal booking history
- Cancel bookings and restore available seats
- Secure password hashing using bcrypt
- PostgreSQL database with relational constraints
- Centralized error handling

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
- A PostgreSQL database

### 1. Clone the repository

```bash
git clone https://github.com/taifurrahman27/nl-b08-a02-eventhive-api.git
```

### 2. Navigate to the project directory

```bash
cd nl-b08-a02-eventhive-api
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the root directory using `.env.example` as a reference.

```env
PORT=5000
DATABASE_URL=your_postgresql_connection_string
JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=1d
```

Replace the placeholder values with your actual configuration.

**Note:** Never commit your actual `.env` file or expose database credentials and JWT secrets.

### 5. Run the development server

```bash
npm run dev
```

The development server will run at:

```text
http://localhost:5000
```

### 6. Build the project

```bash
npm run build
```

### 7. Run the production server

```bash
npm start
```

## API Documentation

### Base URL

Local:

```text
http://localhost:5000/api/v1
```

Production:

```text
https://nl-b08-a02-eventhive-api.onrender.com/api/v1
```

### Authentication Endpoints

| Method | Endpoint       | Access | Description           |
| ------ | -------------- | ------ | --------------------- |
| POST   | `/auth/signup` | Public | Register a new user   |
| POST   | `/auth/login`  | Public | Login and receive JWT |

### Event Endpoints

| Method | Endpoint      | Access                  | Description            |
| ------ | ------------- | ----------------------- | ---------------------- |
| POST   | `/events`     | Organizer               | Create an event        |
| GET    | `/events`     | Public                  | Retrieve all events    |
| GET    | `/events/:id` | Public                  | Retrieve event details |
| PATCH  | `/events/:id` | Event Owner (Organizer) | Update an event        |
| DELETE | `/events/:id` | Event Owner (Organizer) | Delete an event        |

**Event Search:** The events endpoint supports an optional `search` query parameter.

Example:

```http
GET /api/v1/events?search=technology
```

### Booking Endpoints

| Method | Endpoint               | Access        | Description                |
| ------ | ---------------------- | ------------- | -------------------------- |
| POST   | `/bookings`            | Authenticated | Book event tickets         |
| GET    | `/bookings`            | Authenticated | Retrieve personal bookings |
| PATCH  | `/bookings/:id/cancel` | Booking Owner | Cancel a booking           |

## Authentication and Authorization

Protected endpoints require a valid JWT token in the `
