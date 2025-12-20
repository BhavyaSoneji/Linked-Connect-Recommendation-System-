# Recommendation Algorithm

## How It Works

Find "friends of friends" - like Facebook suggests people.

```
Step 1: Get your connections → Set for O(1) lookup
Step 2: For each user:
        - Skip if you/connected/ignored
        - Count mutual friends (Set intersection)
        - Score = (2 × mutuals) + (same field? 1:0)
Step 3: Sort by score, return top 5
```

---

## Example

**Network:**
```
You ── Bob ── Dave
 │           
Carol ── Eve
```

**Checking Dave:**
- Mutuals: Bob (1)
- Same field: Yes
- Score = 2 + 1 = **3**

**Checking Eve:**
- Mutuals: Bob, Carol (2)
- Same field: Yes
- Score = 4 + 1 = **5**

**Result:** Eve first (5), Dave second (3)

---

## Code

```javascript
const mySet = new Set(user.connections);
const recs = [];

for (const candidate of allUsers) {
  if (skip conditions) continue;
  
  let mutuals = 0;
  for (const id of candidate.connections) {
    if (mySet.has(id)) mutuals++;
  }
  
  const score = (2 * mutuals) + (sameField ? 1 : 0);
  recs.push({ user: candidate, score });
}

return recs.sort((a,b) => b.score - a.score).slice(0, 5);
```

---

## Why Set?

**Array:** `includes()` = O(n) → 10,000 operations for 100 connections  
**Set:** `has()` = O(1) → 200 operations  
**50x faster!**

---

## Complexity

- Time: O(U × C) where U=users, C=connections
- Space: O(U + C)

---

Done! Simple friend-of-friend algorithm.
