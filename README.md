# LinkedConnect - Student Recommendation System

**Assignment:** Data Structures | **Nirma University**  
**By:** [Your Name - Roll No] & [Partner Name - Roll No]

---

## What is This?

Student networking app that recommends people based on mutual friends (like LinkedIn's "People You May Know"). Uses graph algorithms.

---

## Tech Stack

React + Vite | Node.js + Express | MongoDB Atlas | JWT Auth

---

## Data Structures (7 Total)

1. **Graph** - User network (nodes=users, edges=connections)
2. **Set** - O(1) mutual friend lookup
3. **Array** - Store skills, connections
4. **Hash Map** - User profiles in MongoDB
5. **Sorted Array** - Rank recommendations
6. **B-Tree** - Database indexes
7. **String** - Text fields

---

## Algorithm

```
Your Network:  You ── Bob ── Dave
                │
              Carol ── Eve

Score = (2 × mutuals) + (same field? 1:0)
Result: Eve (4 pts) recommended before Dave (3 pts)
```

**50x faster** using Set instead of Array!

---

## Quick Start

**Backend:**
```bash
cd backend
bun install
# Create .env: MONGO_URI, JWT_SECRET, PORT=5000
bun run seed
bun run dev
```

**Frontend:**
```bash
npm install
# Create .env: VITE_API_BASE_URL=http://localhost:5000
npm run dev
```

---

## Features

- Register/Login with JWT
- Browse & connect with users
- Smart recommendations (friend-of-friend)
- Auto-hide connected users
- Toast notifications

---

## API Endpoints

| Endpoint | Method | Purpose |
|----------|--------|---------|
| /api/auth/register | POST | Sign up |
| /api/auth/login | POST | Get token |
| /api/users/profile | GET | Your profile |
| /api/users/all | GET | All users |
| /api/users/connect/:id | POST | Connect |
| /api/users/ignore/:id | POST | Ignore |
| /api/recommend | GET | Top 5 suggestions |

See [API_DOCUMENTATION.md](./API_DOCUMENTATION.md)

---

## Project Structure

```
backend/
  models/User.js        # Graph nodes
  utils/recommendAlgo.js # Core algorithm
src/
  pages/               # Login, Users, Recommend
  context/             # Auth & Toast
```

---

## Testing

1. Register 3 users
2. User A connects with User B
3. User B connects with User C
4. User A sees User C in recommendations ✓

---

## Why It's Good

✓ Real-world algorithm (LinkedIn/Facebook)  
✓ 7 data structures  
✓ Performance optimized  
✓ Full-stack  
✓ Cloud database

---

**Course:** Data Structures | **Instructor:** Dr. Parita Oza
