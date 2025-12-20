# Data Structures in Recommendation System

**Project:** LinkedConnect - Student Recommendation System  
**Course:** Data Structures  
**Date:** October 25, 2025

---

## 1. Overview

This recommendation system uses **graph-based architecture** to connect students with similar interests. Users are nodes in a graph, and connections are edges. The system recommends "friends-of-friends" based on mutual connections and shared academic fields.

---

## 2. Data Structures Used

| Data Structure | Where Used | Purpose | Complexity |
|----------------|------------|---------|------------|
| **Array** | Skills, connections, followers | Store multiple items | O(1) access, O(n) search |
| **Set (Hash Set)** | Mutual connection check | Fast lookup | O(1) operations |
| **Graph** | User network | Model relationships | O(V + E) traversal |
| **Hash Map** | User documents | Key-value storage | O(1) get/set |
| **Sorted Array** | Ranking recommendations | Top-K selection | O(n log n) sort |
| **B-Tree** | Database indexes | Fast queries | O(log n) search |

---

## 3. Detailed Explanation

### 3.1 Arrays
**Used for:** Storing skills, connections, followers, and ignored users.

```javascript
skills: ["JavaScript", "React", "Node.js"]
connections: [userId1, userId2, userId3]
```

**Operations:**
- Add connection: `O(1)`
- Check if connected: `O(n)`
- Iterate all: `O(n)`

---

### 3.2 Hash Set
**Used for:** Finding mutual connections efficiently.

```javascript
const connectionSet = new Set(user.connections);
const mutualCount = otherUser.connections.filter(id => 
  connectionSet.has(id)  // O(1) lookup
).length;
```

**Benefit:** Reduces complexity from O(n×m) to O(n+m)

---

### 3.3 Graph
**Representation:** Undirected graph where users are vertices and connections are edges.

```
Visual:
  John ─── Jane
   │        │
  Bob ──── Alice
   │
  Mike
```

**Graph Operations:**
- Find friend-of-friends (2-hop neighbors)
- Calculate mutual connections
- Traverse social network

**Algorithm:** Uses BFS-like traversal at depth 2 for recommendations.

---

### 3.4 Hash Map
**Used for:** Storing user profile data (name, email, field, bio, etc.)

```javascript
{
  "_id": "123",
  "name": "John Doe",
  "email": "john@example.com",
  "field": "Computer Science"
}
```

**Benefit:** O(1) access to any user attribute.

---

### 3.5 Sorted Array
**Used for:** Ranking recommendations by score.

```javascript
recommendations.sort((a, b) => b.score - a.score);  // O(n log n)
return recommendations.slice(0, 5);  // Top 5
```

**Scoring Formula:**
```
score = (2 × mutualConnections) + (sameField ? 1 : 0)
```

---

### 3.6 B-Tree
**Used for:** MongoDB indexes on email and _id fields.

**Benefit:** Fast user lookup during login - O(log n) instead of O(n).

---

## 4. Recommendation Algorithm

### Pseudocode:
```
1. Get current user's connections → Set for O(1) lookup
2. For each user in database:
   a. Skip if self, already connected, or ignored
   b. Find mutual connections (Set intersection)
   c. Calculate score based on mutuals + same field
   d. Add to recommendations array
3. Sort recommendations by score (descending)
4. Return top 5
```

### Complexity Analysis:
- **Time:** O(V × E + R log R)
  - V = users, E = avg connections, R = recommendations
- **Space:** O(V + E)

---

## 5. Graph Theory Concepts

| Term | Application |
|------|-------------|
| **Vertex** | User in the system |
| **Edge** | Connection between users |
| **Degree** | Number of connections |
| **2-hop neighbor** | Friend-of-friend |
| **BFS traversal** | Finding recommendations |

---

## 6. Code Example

### Finding Mutual Connections (Set Intersection):

```javascript
// Convert to Set for fast lookup
const userConnectionsSet = new Set(currentUser.connections);

// Find mutual connections
const mutualConnections = candidateUser.connections
  .filter(id => userConnectionsSet.has(id))  // O(1) per check
  .length;

// Calculate score
const score = (2 * mutualConnections) + 
              (candidateUser.field === currentUser.field ? 1 : 0);
```

---

## 7. Performance Optimization

### Without Set (Slow):
```javascript
// O(n × m) - nested loops
const mutual = user1.connections.filter(id => 
  user2.connections.includes(id)  // O(m) lookup
);
```

### With Set (Fast):
```javascript
// O(n + m) - linear time
const set = new Set(user1.connections);
const mutual = user2.connections.filter(id => set.has(id));
```

**For 100 connections each:**
- Without Set: 10,000 operations
- With Set: 200 operations
- **50x faster!**

---

## 8. Real-World Application

This system is similar to:
- **LinkedIn:** "People You May Know"
- **Facebook:** "Friend Suggestions"
- **Twitter:** "Who to Follow"

All use **graph-based algorithms** to find relevant connections through mutual friends and shared interests.

---

## 9. Summary

**7 Data Structures Used:**
1. Arrays - storing collections
2. Sets - fast lookups
3. Graphs - modeling relationships
4. Hash Maps - user data
5. Sorted Arrays - ranking
6. B-Trees - database indexes
7. Strings - text fields

**Key Algorithm:** Friend-of-Friend recommendation using graph traversal and weighted scoring.

**Complexity:** O(V × E) time, O(V + E) space - efficient for social networks.

---

**End of Document**
