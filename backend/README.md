# LinkedConnect - Backend

A recommendation system for students to connect with others who share similar interests, courses, or skills.

## Project Overview

LinkedConnect helps students connect with other learners who share similar interests, courses, or skills — like a mini LinkedIn. The backend provides APIs for user authentication, profile management, connections, and recommendations.

## Technology Stack

- **Runtime:** Bun
- **Server:** Express.js
- **Database:** MongoDB (via Mongoose)
- **Authentication:** JWT + bcryptjs
- **Validation:** express-validator

## Getting Started

### Prerequisites

- Bun runtime
- MongoDB database (local or Atlas)
- Postman (for testing)

### Installation

1. Clone the repository
2. Navigate to the backend directory
3. Install dependencies:
   ```
   bun install
   ```
4. Create a `.env` file based on `.env.example` with your MongoDB URI and JWT secret
5. Run the development server:
   ```
   bun run dev
   ```

### Seed Data

To populate the database with sample users:

```
bun run seed
```

## API Endpoints

### Authentication

- **POST /api/auth/register** - Register a new user
  - Body: `{ name, email, password, field, skills }`
- **POST /api/auth/login** - Login and get JWT token
  - Body: `{ email, password }`

### User Management

- **GET /api/users/profile** - Get logged-in user profile
- **POST /api/users/connect/:id** - Connect with another user
- **POST /api/users/ignore/:id** - Ignore another user
- **GET /api/users/all** - Get all users (for demo)

### Recommendations

- **GET /api/recommend** - Get personalized user recommendations

## Recommendation Algorithm

The recommendation system uses the following algorithm:

1. Find friends-of-friends (mutual connections)
2. Add bonus for users in the same academic field
3. Exclude self, connected users, and ignored users
4. Score calculation: `score = (2 × mutualConnections) + (sameField ? 1 : 0)`
5. Sort users by descending score
6. Return top 5 recommendations

## Project Structure

```
backend/
├── config/
│   └── db.js                 # MongoDB connection setup
├── controllers/
│   ├── authController.js     # Authentication logic
│   ├── userController.js     # User management logic
│   └── recommendController.js # Recommendation logic
├── middleware/
│   └── authMiddleware.js     # JWT verification
├── models/
│   └── User.js               # User schema and model
├── routes/
│   ├── authRoutes.js         # Authentication routes
│   ├── userRoutes.js         # User management routes
│   └── recommendRoutes.js    # Recommendation routes
├── seed/
│   └── seedData.js           # Sample data for testing
├── utils/
│   └── recommendAlgo.js      # Recommendation algorithm
├── .env.example              # Example environment variables
├── package.json              # Dependencies and scripts
└── server.js                 # Entry point
```

## Testing with Postman

1. Register a user: `POST /api/auth/register`
2. Login to get token: `POST /api/auth/login`
3. Add the token to Authorization header: `Bearer <token>`
4. Test protected routes:
   - Get profile: `GET /api/users/profile`
   - Connect with users: `POST /api/users/connect/:id`
   - Get recommendations: `GET /api/recommend`