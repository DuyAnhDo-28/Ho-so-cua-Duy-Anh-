# Security Specification — Portfolio Owner-Only Admin Panel

## 1. Data Invariants

1. **Public Read-Only Surface**: Any visitor (authenticated or unauthenticated) may read (`get` or `list`) documents in `/projects/{projectId}` and `/readingNotes/{noteId}` **only** when `resource.data.isPublished == true`. Unpublished drafts are readable strictly by the verified owner admin.
2. **Strict Single-Owner Write Gate**: Only an authenticated Google user whose `request.auth.token.email == "dongocduyanh.ai@gmail.com"` **and** `request.auth.token.email_verified == true` may `create`, `update`, or `delete` documents in `/projects` and `/readingNotes`.
3. **Default-Deny Catch-All**: Every other path in Firestore is explicitly denied for both reads and writes (`match /{document=**} { allow read, write: if false; }`).
4. **Immutable Ownership & Temporal Integrity**:
   - On `create`: `authorUid == request.auth.uid`, `createdAt == request.time`, and `updatedAt == request.time`.
   - On `update`: `authorUid == resource.data.authorUid`, `createdAt == resource.data.createdAt`, and `updatedAt == request.time`.
5. **Strict Key & Size Enforcement**: Every write must pass `isValidProject(incoming())` or `isValidReadingNote(incoming())` with strict `hasAll` + `hasOnly` key allowlists, explicit `.size()` bounds on every string and list, and valid `^[a-zA-Z0-9_\-]+$` IDs.

## 2. The "Dirty Dozen" Attack Payloads (All Must Return `PERMISSION_DENIED`)

1. **Unauthenticated Create on `/projects/hack-1`**: Anonymous visitor tries to publish a fake project.
2. **Non-Admin Authenticated Create on `/readingNotes/hack-2`**: Signed-in user `attacker@gmail.com` (`email_verified: true`) attempts to write a reading note.
3. **Unverified Admin Email Spoof on `/projects/spoof-1`**: Token has `email: "dongocduyanh.ai@gmail.com"` but `email_verified: false`.
4. **Shadow / Ghost Field Injection on Create**: Admin creates a project with extra key `isAdminOverride: true` (blocked by `keys().hasOnly(...)`).
5. **Shadow / Ghost Field Injection on Update**: Admin updates a reading note with extra key `role: "superadmin"` (blocked by `affectedKeys().hasOnly(...)` + `isValidReadingNote`).
6. **Author UID Spoofing**: Admin attempts to create a document with `authorUid: "other-user-uid"` instead of `request.auth.uid`.
7. **Immutable `createdAt` Tampering**: Admin attempts to modify `createdAt` or `authorUid` on an existing document during `update`.
8. **Client-Forged Timestamp**: Admin supplies a client-side past/future timestamp instead of `serverTimestamp()` (`request.time`).
9. **ID Poisoning**: Admin attempts to create `/projects/../../admin` or a 200-character ID failing `isValidId()`.
10. **Denial-of-Wallet Oversized String**: Admin sends a `summary` > 800 characters or `coreThesis` > 1000 characters.
11. **Unbounded Array / Invalid Enum**: Admin sends `keyTakeaways` with 25 elements or `type: "Podcast"` instead of `"Book" | "Research Paper"`.
12. **Unpublished Draft Scraping**: Public visitor calls `get` or `list` on `/projects/draft-1` where `isPublished: false`, or reads an unknown collection `/admins/secret`.

## 3. Red Team Verification Checklist

- **Shadow Update Test**: Blocked via `hasOnly` in both `isValidProject` / `isValidReadingNote` and `affectedKeys().hasOnly(...)`.
- **Email Spoofing Test**: Blocked via `request.auth.token.email_verified == true`.
- **PII Blanket Test**: Visitor contact inquiries in `/contactMessages/{messageId}` contain sender PII (`name`, `email`, `message`) and are strictly isolated: public visitors are permitted only validated `create` (`isRead == false`, `createdAt == request.time`), while `get`, `list`, `update`, and `delete` are exclusively restricted to `isOwnerAdmin()`. Public portfolio documents (`/projects`, `/readingNotes`) contain zero private user PII.
- **Query Trust Test**: `allow list` explicitly checks `existing().isPublished == true || isOwnerAdmin()` so public clients cannot list unpublished drafts.
- **Value Poisoning Test**: `isValidProject(incoming())` / `isValidReadingNote(incoming())` wraps every `create` and `update`.
