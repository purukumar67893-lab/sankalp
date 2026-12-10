# Security Specification: Sankalp Defence Academy

## 1. Data Invariants
1. **Owner-Scoped Progress**: All user profile, bookmark, mistake log, mock attempt, and vocabulary revision documents live under `/users/{userId}/...` and are readable/writable strictly by the authenticated verified owner (`request.auth.uid == userId`) or an explicitly verified admin.
2. **Identity Integrity**: Every document created inside `/users/{userId}/...` must enforce `incoming().userId == userId` (or `uid == userId` on profile) and `request.auth.uid == userId`.
3. **Admin-Only Question Bank Writes**: `customQuestions/{questionId}` can be listed/read by authenticated users ONLY when `resource.data.isPublished == true` (or by an admin). Creating, updating, or deleting `customQuestions` requires `isAdmin()` (verified email matching bootstrap admin `purukumar67893@gmail.com` or trusted `/admins/{uid}` marker).
4. **Temporal & Immutable Integrity**: `createdAt` must equal `request.time` on create and remain unchanged on update; `updatedAt` must equal `request.time` on create and update.
5. **Strict Key & Size Bounds**: Every document enforces exact `keys().hasAll(...) && keys().hasOnly(...)` on create, `affectedKeys().hasOnly(...)` on update, and explicit `.size()` limits on all strings and lists.

## 2. The "Dirty Dozen" Payloads
1. **Identity Spoofing**: Creating `/users/otherUid/bookmarks/b1` with `userId: 'otherUid'` while authenticated as `attackerUid` -> `PERMISSION_DENIED`.
2. **Ghost Field Shadow Update**: Updating `/users/uid` with `{ todayCompleted: 5, isAdmin: true }` -> `PERMISSION_DENIED`.
3. **Unverified Email Bypass**: Attempting write with `email_verified: false` -> `PERMISSION_DENIED`.
4. **Admin Email Spoof**: Accessing admin-only `customQuestions` create with `email: 'purukumar67893@gmail.com'` and `email_verified: false` -> `PERMISSION_DENIED`.
5. **1MB String Poisoning**: Submitting a `questionId` or `bookmarkId` of 2,000 characters -> `PERMISSION_DENIED` (`isValidId` rejects `> 128` chars).
6. **Client Timestamp Forgery**: Creating a `MockAttempt` with a backdated `createdAt` timestamp instead of `serverTimestamp()` -> `PERMISSION_DENIED`.
7. **Immutable Field Tampering**: Updating a `MistakeRecord` and altering `createdAt` or `userId` -> `PERMISSION_DENIED`.
8. **Blanket List Query Scraping**: Listing `/users` or `/users/otherUid/mistakes` as non-owner -> `PERMISSION_DENIED`.
9. **Unpublished Draft Leak**: Non-admin attempting `get` or `list` on `/customQuestions` where `isPublished == false` -> `PERMISSION_DENIED`.
10. **Non-Admin Question Injection**: Standard signed-in user attempting to create a document in `/customQuestions` -> `PERMISSION_DENIED`.
11. **Malformed Options Array**: Admin attempting to create `customQuestions` with 2 options instead of 4 or `correctIndex: 9` -> `PERMISSION_DENIED`.
12. **Profile Role Escalation**: User attempting to write to `/admins/{request.auth.uid}` -> `PERMISSION_DENIED`.
