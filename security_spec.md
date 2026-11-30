# DeutschAkademie Firestore Security Specification

## 1. Data Invariants
1. User progress documents at `/users/{userId}` can ONLY be read, created, updated, or deleted by the authenticated owner whose `request.auth.uid == userId` and `request.auth.token.email_verified == true`.
2. Collection-wide listing of `/users` is strictly denied (`allow list: if false`).
3. Exam attempts at `/users/{userId}/exams/{examId}` require the parent `/users/{userId}` document to exist (Master Gate), belong strictly to `request.auth.uid`, and are immutable after creation (`allow update: if false`).
4. Every string, list, and map field has strict type, enum, and size upper bounds matching `firebase-blueprint.json`.
5. Timestamps (`createdAt`, `updatedAt`) are strictly verified against `request.time`.

## 2. Adversarial "Dirty Dozen" Payloads (All Must Fail with PERMISSION_DENIED)
1. Unauthenticated read/write to `/users/uid1`.
2. Cross-user read/write (`auth.uid = 'uid2'` reading `/users/uid1`).
3. Unverified email (`email_verified: false`) attempting write to `/users/uid1`.
4. Collection list query on `/users`.
5. Spoofed `userId` field inside `/users/uid1` (`userId: 'uid2'`).
6. Shadow/ghost field injection (`{ ..., isAdmin: true }`).
7. Oversized `displayName` (> 80 chars) or invalid `level` (`'C2'`).
8. Negative or overflow XP (`xp: -50` or `xp: 9999999`).
9. Mutating immutable `createdAt` or `userId` on update.
10. Client-forged timestamp (`updatedAt != request.time`).
11. Creating an `/users/uid1/exams/ex1` record without parent `/users/uid1` existing.
12. Updating an existing immutable exam attempt at `/users/uid1/exams/ex1`.
