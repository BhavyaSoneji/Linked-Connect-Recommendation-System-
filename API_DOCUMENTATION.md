# API Documentation

**Base:** `http://localhost:5000` | **Auth:** `Authorization: Bearer <token>`

---

## Endpoints

| Method | Path | Auth | Purpose |
|--------|------|------|---------|
| POST | /api/auth/register | No | Sign up |
| POST | /api/auth/login | No | Get token |
| GET | /api/users/profile | Yes | Your data |
| GET | /api/users/all | Yes | All users |
| POST | /api/users/connect/:id | Yes | Connect |
| POST | /api/users/ignore/:id | Yes | Ignore |
| GET | /api/recommend | Yes | Top 5 |

---

## Examples

**Register:**
```http
POST /api/auth/register
{"name":"John","email":"john@nu.ac.in","password":"pass","field":"CS","skills":["React"]}
→ Returns: user + token
```

**Login:**
```http
POST /api/auth/login
{"email":"john@nu.ac.in","password":"pass"}
→ Returns: user + token
```

**Get Recommendations:**
```http
GET /api/recommend
Authorization: Bearer <token>
→ Returns: [{"user":{...},"score":5},...]
```

**Score:** `(2×mutuals) + (sameField?1:0)`

---

## Testing

1. Register → get token
2. Get all users → pick ID
3. Connect with user
4. Get recommendations

**Errors:** 400 (bad), 401 (no auth), 404 (not found)

**Endpoint:** `POST /api/auth/register`  
**Authentication:** Not required  
**Description:** Create a new user account

#### Request Body:
```json
{
  "name": "John Doe",
  "email": "john.doe@nirmauni.ac.in",
  "password": "SecurePass123!",
  "field": "Computer Science",
  "skills": ["JavaScript", "React", "Node.js", "MongoDB"]
}
```

#### Field Validation:
| Field | Type | Required | Validation |
|-------|------|----------|------------|
| name | String | Yes | Min 2 characters |
| email | String | Yes | Valid email format, unique |
| password | String | Yes | Min 6 characters |
| field | String | Yes | Academic field of study |
| skills | Array | No | Array of strings |

#### Success Response (201 Created):
```json
{
  "message": "User registered successfully",
  "user": {
    "_id": "6747f9a8e123456789abcdef",
    "name": "John Doe",
    "email": "john.doe@nirmauni.ac.in",
    "field": "Computer Science",
    "skills": ["JavaScript", "React", "Node.js", "MongoDB"],
    "connections": [],
    "ignored": []
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

#### Error Responses:
```json
// 400 - Validation Error
{
  "message": "Email already exists"
}

// 400 - Missing Fields
{
  "message": "Please provide all required fields"
}
```

---

### 2. Login User

**Endpoint:** `POST /api/auth/login`  
**Authentication:** Not required  
**Description:** Authenticate user and receive JWT token

#### Request Body:
```json
{
  "email": "john.doe@nirmauni.ac.in",
  "password": "SecurePass123!"
}
```

#### Success Response (200 OK):
```json
{
  "message": "Login successful",
  "user": {
    "_id": "6747f9a8e123456789abcdef",
    "name": "John Doe",
    "email": "john.doe@nirmauni.ac.in",
    "field": "Computer Science",
    "skills": ["JavaScript", "React", "Node.js", "MongoDB"],
    "connections": ["abc123", "def456"],
    "ignored": []
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

#### Error Responses:
```json
// 401 - Invalid Credentials
{
  "message": "Invalid email or password"
}

// 404 - User Not Found
{
  "message": "User not found"
}
```

---

## User Management Endpoints

### 3. Get Current User Profile

**Endpoint:** `GET /api/users/profile`  
**Authentication:** Required (Bearer Token)  
**Description:** Retrieve logged-in user's profile information

#### Request Headers:
```http
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

#### Success Response (200 OK):
```json
{
  "_id": "6747f9a8e123456789abcdef",
  "name": "John Doe",
  "email": "john.doe@nirmauni.ac.in",
  "field": "Computer Science",
  "skills": ["JavaScript", "React", "Node.js", "MongoDB"],
  "connections": [
    "abc123def456789012345678",
    "def456abc789012345678901"
  ],
  "ignored": [
    "xyz789abc012345678901234"
  ]
}
```

#### Error Responses:
```json
// 401 - Unauthorized
{
  "message": "Not authorized, token failed"
}

// 404 - User Not Found
{
  "message": "User not found"
}
```

---

### 4. Get All Users

**Endpoint:** `GET /api/users/all`  
**Authentication:** Required (Bearer Token)  
**Description:** Retrieve list of all registered users (for discovery)

#### Request Headers:
```http
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

#### Success Response (200 OK):
```json
[
  {
    "_id": "abc123def456789012345678",
    "name": "Jane Smith",
    "email": "jane.smith@nirmauni.ac.in",
    "field": "Computer Science",
    "skills": ["Python", "Machine Learning", "TensorFlow"],
    "connections": ["6747f9a8e123456789abcdef"],
    "ignored": []
  },
  {
    "_id": "def456abc789012345678901",
    "name": "Bob Johnson",
    "email": "bob.johnson@nirmauni.ac.in",
    "field": "Mechanical Engineering",
    "skills": ["CAD", "AutoCAD", "SolidWorks"],
    "connections": ["6747f9a8e123456789abcdef"],
    "ignored": []
  }
  // ... more users
]
```

---

### 5. Connect with User

**Endpoint:** `POST /api/users/connect/:id`  
**Authentication:** Required (Bearer Token)  
**Description:** Create a connection with another user (bidirectional)

#### URL Parameters:
| Parameter | Description |
|-----------|-------------|
| `:id` | MongoDB ObjectId of user to connect with |

#### Request:
```http
POST /api/users/connect/abc123def456789012345678
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

#### Success Response (200 OK):
```json
{
  "message": "Connected successfully",
  "user": {
    "_id": "6747f9a8e123456789abcdef",
    "name": "John Doe",
    "email": "john.doe@nirmauni.ac.in",
    "field": "Computer Science",
    "skills": ["JavaScript", "React", "Node.js", "MongoDB"],
    "connections": [
      "abc123def456789012345678",
      "def456abc789012345678901"
    ],
    "ignored": []
  }
}
```

#### Error Responses:
```json
// 400 - Already Connected
{
  "message": "Already connected with this user"
}

// 400 - Cannot Connect to Self
{
  "message": "Cannot connect with yourself"
}

// 404 - User Not Found
{
  "message": "User not found"
}
```

#### Side Effects:
- Adds target user to current user's `connections` array
- Adds current user to target user's `connections` array
- Removes target user from current user's `ignored` array (if present)

---

### 6. Ignore User

**Endpoint:** `POST /api/users/ignore/:id`  
**Authentication:** Required (Bearer Token)  
**Description:** Add user to ignore list (won't appear in recommendations)

#### URL Parameters:
| Parameter | Description |
|-----------|-------------|
| `:id` | MongoDB ObjectId of user to ignore |

#### Request:
```http
POST /api/users/ignore/xyz789abc012345678901234
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

#### Success Response (200 OK):
```json
{
  "message": "User ignored successfully",
  "user": {
    "_id": "6747f9a8e123456789abcdef",
    "name": "John Doe",
    "email": "john.doe@nirmauni.ac.in",
    "field": "Computer Science",
    "skills": ["JavaScript", "React", "Node.js", "MongoDB"],
    "connections": ["abc123def456789012345678"],
    "ignored": ["xyz789abc012345678901234"]
  }
}
```

#### Error Responses:
```json
// 400 - Already Ignored
{
  "message": "User already ignored"
}

// 400 - Cannot Ignore Self
{
  "message": "Cannot ignore yourself"
}

// 404 - User Not Found
{
  "message": "User not found"
}
```

---

## Recommendation Endpoints

### 7. Get Personalized Recommendations

**Endpoint:** `GET /api/recommend`  
**Authentication:** Required (Bearer Token)  
**Description:** Get top 5 user recommendations based on mutual connections and field matching

#### Request Headers:
```http
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

#### Success Response (200 OK):
```json
[
  {
    "user": {
      "_id": "rec1abc123456789012345678",
      "name": "Alice Brown",
      "email": "alice.brown@nirmauni.ac.in",
      "field": "Computer Science",
      "skills": ["Python", "Django", "PostgreSQL"],
      "connections": [
        "abc123def456789012345678",
        "def456abc789012345678901"
      ],
      "ignored": []
    },
    "score": 5
  },
  {
    "user": {
      "_id": "rec2def456789012345678901",
      "name": "Charlie Davis",
      "email": "charlie.davis@nirmauni.ac.in",
      "field": "Computer Science",
      "skills": ["Java", "Spring Boot", "MySQL"],
      "connections": ["abc123def456789012345678"],
      "ignored": []
    },
    "score": 3
  },
  {
    "user": {
      "_id": "rec3xyz789012345678901234",
      "name": "Diana Evans",
      "email": "diana.evans@nirmauni.ac.in",
      "field": "Electrical Engineering",
      "skills": ["Circuit Design", "PCB Layout"],
      "connections": ["def456abc789012345678901"],
      "ignored": []
    },
    "score": 2
  }
]
```

#### Score Calculation:
```javascript
score = (2 × mutualConnections) + (sameField ? 1 : 0)
```

| Scenario | Mutual Connections | Same Field | Score |
|----------|-------------------|------------|-------|
| Best match | 2 | Yes | 5 |
| Good match | 2 | No | 4 |
| Medium match | 1 | Yes | 3 |
| Low match | 1 | No | 2 |
| Field only | 0 | Yes | 1 |
| No match | 0 | No | 0 |

#### Filtering Logic:
Excluded from recommendations:
- Current user (self)
- Already connected users
- Ignored users

#### Empty Response:
```json
[]
```
Returns empty array if no recommendations available.

---

## Error Responses

### Common HTTP Status Codes:

| Code | Status | Meaning |
|------|--------|---------|
| 200 | OK | Request successful |
| 201 | Created | Resource created successfully |
| 400 | Bad Request | Invalid input or validation error |
| 401 | Unauthorized | Missing or invalid authentication |
| 404 | Not Found | Resource not found |
| 500 | Internal Server Error | Server-side error |

### Standard Error Format:
```json
{
  "message": "Error description here"
}
```

---

## Testing with Postman

### Setup Instructions:

1. **Create New Collection:**
   - Name: "LinkedConnect API"
   - Base URL: `http://localhost:5000`

2. **Environment Variables:**
   ```
   base_url: http://localhost:5000
   token: (will be set after login)
   ```

---

### Test Workflow:

#### Step 1: Register User
```http
POST {{base_url}}/api/auth/register
Content-Type: application/json

{
  "name": "Test User 1",
  "email": "test1@nirmauni.ac.in",
  "password": "password123",
  "field": "Computer Science",
  "skills": ["React", "Node.js"]
}
```
**Action:** Copy token from response and save to environment variable

---

#### Step 2: Login
```http
POST {{base_url}}/api/auth/login
Content-Type: application/json

{
  "email": "test1@nirmauni.ac.in",
  "password": "password123"
}
```
**Action:** Copy token from response

---

#### Step 3: Set Authorization Header
For all protected routes, add header:
```
Authorization: Bearer {{token}}
```

---

#### Step 4: Get Profile
```http
GET {{base_url}}/api/users/profile
Authorization: Bearer {{token}}
```

---

#### Step 5: Get All Users
```http
GET {{base_url}}/api/users/all
Authorization: Bearer {{token}}
```
**Action:** Copy a user ID from response

---

#### Step 6: Connect with User
```http
POST {{base_url}}/api/users/connect/USER_ID_HERE
Authorization: Bearer {{token}}
```

---

#### Step 7: Get Recommendations
```http
GET {{base_url}}/api/recommend
Authorization: Bearer {{token}}
```

---

#### Step 8: Ignore User
```http
POST {{base_url}}/api/users/ignore/USER_ID_HERE
Authorization: Bearer {{token}}
```

---

### Postman Collection JSON:

```json
{
  "info": {
    "name": "LinkedConnect API",
    "schema": "https://schema.getpostman.com/json/collection/v2.1.0/collection.json"
  },
  "item": [
    {
      "name": "Auth",
      "item": [
        {
          "name": "Register",
          "request": {
            "method": "POST",
            "header": [{"key": "Content-Type", "value": "application/json"}],
            "url": "{{base_url}}/api/auth/register",
            "body": {
              "mode": "raw",
              "raw": "{\n  \"name\": \"Test User\",\n  \"email\": \"test@nirmauni.ac.in\",\n  \"password\": \"password123\",\n  \"field\": \"Computer Science\",\n  \"skills\": [\"React\", \"Node.js\"]\n}"
            }
          }
        },
        {
          "name": "Login",
          "request": {
            "method": "POST",
            "header": [{"key": "Content-Type", "value": "application/json"}],
            "url": "{{base_url}}/api/auth/login",
            "body": {
              "mode": "raw",
              "raw": "{\n  \"email\": \"test@nirmauni.ac.in\",\n  \"password\": \"password123\"\n}"
            }
          }
        }
      ]
    },
    {
      "name": "Users",
      "item": [
        {
          "name": "Get Profile",
          "request": {
            "method": "GET",
            "header": [{"key": "Authorization", "value": "Bearer {{token}}"}],
            "url": "{{base_url}}/api/users/profile"
          }
        },
        {
          "name": "Get All Users",
          "request": {
            "method": "GET",
            "header": [{"key": "Authorization", "value": "Bearer {{token}}"}],
            "url": "{{base_url}}/api/users/all"
          }
        },
        {
          "name": "Connect User",
          "request": {
            "method": "POST",
            "header": [{"key": "Authorization", "value": "Bearer {{token}}"}],
            "url": "{{base_url}}/api/users/connect/:id"
          }
        },
        {
          "name": "Ignore User",
          "request": {
            "method": "POST",
            "header": [{"key": "Authorization", "value": "Bearer {{token}}"}],
            "url": "{{base_url}}/api/users/ignore/:id"
          }
        }
      ]
    },
    {
      "name": "Recommendations",
      "item": [
        {
          "name": "Get Recommendations",
          "request": {
            "method": "GET",
            "header": [{"key": "Authorization", "value": "Bearer {{token}}"}],
            "url": "{{base_url}}/api/recommend"
          }
        }
      ]
    }
  ]
}
```

---

## Rate Limiting & Security

### Current Implementation:
- **CORS:** Enabled for `http://localhost:5173`
- **JWT Expiry:** Tokens don't expire (modify in production)
- **Password Hashing:** bcryptjs with 10 salt rounds
- **Rate Limiting:** Not implemented (recommended for production)

### Recommended for Production:
```javascript
// Add rate limiting
const rateLimit = require('express-rate-limit');
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});
app.use('/api/', limiter);
```

---

**End of API Documentation**
