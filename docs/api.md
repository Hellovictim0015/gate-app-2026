# Prashn mobile API — v1

**This file is the single source of truth for the API the Flutter app calls.** Update it in the same commit as any change under `app/api/v1/`.

- Base URL: `https://<host>/api/v1` (local: `http://localhost:3000/api/v1`; Android emulator: `http://10.0.2.2:3000/api/v1`)
- JSON in, JSON out. Send `Content-Type: application/json` on requests with a body.
- Timestamps are ISO 8601 UTC strings. IDs are opaque strings (cuid).
- Option keys are letters: `A`, `B`, `C`, `D` (up to `F`), in the order the options are listed.

## Authentication

Every endpoint except `auth/send-otp` and `auth/verify-otp` needs:

```
Authorization: Bearer <token>
```

The token is a JWT (HS256) from `auth/verify-otp`, valid for `JWT_EXPIRES_IN` (default 30 days). There is no refresh token: on `401`, send the user back to login.

## Errors

Every error has the same shape:

```json
{ "error": { "code": "VALIDATION_ERROR", "message": "Request body or query is invalid", "details": [...] } }
```

| Status | `code` | When |
|---|---|---|
| 400 | `VALIDATION_ERROR` | Body or query failed validation. `details` is `[{ path, message }]`. |
| 400 | `BAD_REQUEST` | Body is not JSON, or the request makes no sense (e.g. question 64 in a 6-question paper). |
| 400 | `OTP_NOT_REQUESTED` / `OTP_EXPIRED` / `OTP_INVALID` | See OTP below. `OTP_INVALID` has `details.attemptsLeft`. |
| 401 | `UNAUTHORIZED` | Missing, bad or expired token, or the user was deleted. |
| 404 | `NOT_FOUND` | Missing, unpublished, or belongs to another user. |
| 429 | `OTP_RESEND_TOO_SOON` | `details.retryAfterSec` says how long to wait. |
| 429 | `OTP_LOCKED` | 5 wrong codes; request a new one. |
| 500 | `INTERNAL` | Server bug. |

## Visibility

The app only sees **active** branches, **published** papers, and **published** topics inside **published** courses. Anything else returns `404`.

---

## Auth

### `POST /auth/send-otp`

```json
{ "phone": "9876543210" }
```

`phone` takes a 10-digit Indian mobile number starting 6–9, with or without `+91`, `91` or `0`, spaces or dashes. It is stored as `+919876543210`.

**200**
```json
{ "phone": "+919876543210", "expiresInSec": 600, "resendAfterSec": 30 }
```

Rules: the code is 6 digits and valid for 10 minutes. Only the newest code works. A new code can be requested 30 s after the previous one (`429 OTP_RESEND_TOO_SOON` otherwise).

Development: no SMS is sent. The code is printed in the server console as `[otp] +919876543210 → 123456`, and `OTP_DEV_CODE` from `.env` is also accepted (never in production).

### `POST /auth/verify-otp`

```json
{ "phone": "9876543210", "code": "123456" }
```

**200**
```json
{
  "token": "eyJhbGciOi...",
  "user": { "id": "cm…", "phone": "+919876543210", "name": null, "selectedBranch": null, "createdAt": "…" },
  "isNewUser": true
}
```

Creates the user on first login. 5 wrong codes lock the request (`429 OTP_LOCKED`) until a new code is sent. A code works once.

---

## Profile

### `GET /me`

**200** `{ "user": User }`

```json
{ "id": "cm…", "phone": "+919876543210", "name": "Asha",
  "selectedBranch": { "code": "ME", "name": "Mechanical Engineering" }, "createdAt": "…" }
```

### `PATCH /me`

Any subset of:

```json
{ "name": "Asha", "selectedBranchCode": "ME" }
```

`selectedBranchCode: null` clears the branch. **200** `{ "user": User }`. Unknown or inactive branch: `404`.

---

## Branches & papers

### `GET /branches`

All active branches in display order.

```json
{ "branches": [
  { "code": "ME", "name": "Mechanical Engineering", "order": 1, "paperCount": 10, "courseYear": 2027 }
] }
```

`courseYear` is the latest published prep course for the branch, or `null`.

### `GET /branches/:code/papers`

Published papers for the latest 10 years, newest first. `code` is case-insensitive.

```json
{
  "branch": { "code": "ME", "name": "Mechanical Engineering" },
  "papers": [
    { "id": "cm…", "year": 2026, "shift": "FULL", "isLatest": true,
      "totalQuestions": 65, "totalMarks": 100, "durationMin": 180, "availableQuestions": 65,
      "lastAttempt": { "id": "cm…", "score": 54.33, "maxScore": 100, "submittedAt": "…" } }
  ]
}
```

`shift` is `"FULL"` when the year had one paper, or `"MORNING"` / `"AFTERNOON"` when it was held in two shifts with different questions (both are listed, morning first, and both have `isLatest` in the newest year). A year never mixes `FULL` with the two shifts. `lastAttempt` is this user's most recent submitted attempt, or `null`. `availableQuestions` is how many questions have been entered so far.

### `GET /papers/:id`

The paper with all its questions, **without answers**.

```json
{
  "paper": { "id": "cm…", "branch": { "code": "ME", "name": "…" }, "year": 2025, "shift": "FULL",
             "totalQuestions": 65, "totalMarks": 100, "durationMin": 180 },
  "questions": [
    { "id": "cm…", "number": 1, "section": "GA", "type": "MCQ", "marks": 1, "negativeMarks": 0.3333,
      "text": "Select the word that is closest in meaning to “candid”.", "imageUrl": null,
      "options": [ { "key": "A", "text": "Frank", "imageUrl": null }, { "key": "B", "text": "Secretive", "imageUrl": null } ],
      "isBookmarked": false }
  ]
}
```

- `section`: `GA` (General Aptitude, Q1–10) or `CORE` (the branch subject, Q11–65).
- `type`: `MCQ` (one correct option), `MSQ` (one or more), `NAT` (numeric answer, `options` is empty).
- `imageUrl` may be a relative path such as `/uploads/abc.png`; prefix it with the server origin.
- Each option has `key`, `text` and `imageUrl`. An option can be a figure (e.g. four graphs to choose from): then `imageUrl` is set and `text` may be empty, so show the image whenever it is present. Practice MCQ options always have `imageUrl: null`.

The app has two ways to use a paper:

- **Practice mode**: check one question at a time with `POST /papers/:id/questions/:number/check`. Nothing is saved.
- **Exam mode**: answer offline, then submit everything with `POST /papers/:id/attempts`, then show `GET /attempts/:id/result`.

### `POST /papers/:id/questions/:number/check`

Practice mode. Checks one answer and reveals that question's answer and solution. Nothing is stored.

```json
{ "selectedOptions": ["A"] }      // MCQ / MSQ
{ "natValue": 10 }                // NAT
{}                                // reveal without answering
```

**200**
```json
{ "questionId": "cm…", "isCorrect": true, "marksAwarded": 1,
  "correctOptions": ["A"], "natMin": null, "natMax": null, "solution": "…" }
```

`isCorrect` is `null` when nothing was answered.

### `POST /papers/:id/attempts`

Exam mode. Submits a full attempt and scores it on the server.

```json
{
  "timeTakenSec": 9420,
  "answers": [
    { "questionNumber": 1, "selectedOptions": ["A"], "timeTakenSec": 40 },
    { "questionNumber": 12, "selectedOptions": ["A", "C"] },
    { "questionNumber": 36, "natValue": 10.0 }
  ]
}
```

Questions left out count as skipped. `timeTakenSec` per answer is optional.

**201**
```json
{ "attempt": { "id": "cm…", "score": 54.33, "maxScore": 100, "correctCount": 40, "wrongCount": 9,
               "skippedCount": 16, "timeTakenSec": 9420, "submittedAt": "…" } }
```

**Marking (GATE rules)**

| Type | Correct | Wrong | Skipped |
|---|---|---|---|
| MCQ | +marks | −negativeMarks (⅓ of marks) | 0 |
| MSQ | +marks only if the selected set exactly equals the correct set | 0 (no partial, no negative) | 0 |
| NAT | +marks if `natMin ≤ value ≤ natMax` | 0 | 0 |

Scores are rounded to 2 decimals. `maxScore` is the sum of marks of the questions currently in the paper.

### `GET /attempts/:id/result`

Only the attempt's owner can read it. For a **paper** attempt:

```json
{
  "attempt": { "id": "cm…", "kind": "PAPER", "status": "SUBMITTED", "score": 54.33, "maxScore": 100,
               "correctCount": 40, "wrongCount": 9, "skippedCount": 16, "timeTakenSec": 9420,
               "startedAt": "…", "submittedAt": "…",
               "paper": { "id": "cm…", "branchCode": "ME", "year": 2025, "shift": "FULL" }, "topic": null },
  "sections": [
    { "section": "GA", "score": 12.67, "maxScore": 15, "correct": 8, "wrong": 1, "skipped": 1 },
    { "section": "CORE", "score": 41.66, "maxScore": 85, "correct": 32, "wrong": 8, "skipped": 15 }
  ],
  "questions": [
    { "...": "question fields as in GET /papers/:id",
      "correctOptions": ["A"], "natMin": null, "natMax": null, "solution": "…",
      "yourAnswer": { "selectedOptions": ["B"], "natValue": null },
      "isCorrect": false, "marksAwarded": -0.33 }
  ]
}
```

For a **practice** attempt (`kind: "PRACTICE"`, `topic` set) `sections` is absent and each item in `questions` is a practice MCQ with `correctOption`, `explanation`, `tag`, `yourAnswer` (`"A"`) and `isCorrect`.

---

## Prep course

### `GET /courses`

Every published course on an active branch, newest exam year first. The app lists these behind "Start preparing".

```json
{ "courses": [
    { "id": "cm…", "branch": { "code": "ME", "name": "Mechanical Engineering" }, "examYear": 2027,
      "title": "GATE 2027 Mechanical", "sectionCount": 4, "subjectCount": 19, "topicCount": 17 } ] }
```

`topicCount` counts published topics only.

### `GET /courses/:id`

One published course, same body as `GET /branches/:code/course`. Draft or unknown: `404`.

### `GET /branches/:code/course?year=2027`

Latest published course for the branch, or the one for `year`.

```json
{
  "course": {
    "id": "cm…", "branch": { "code": "ME", "name": "…" }, "examYear": 2027,
    "title": "GATE 2027 Mechanical", "subjectCount": 19,
    "sections": [
      { "id": "cm…", "name": "Aptitude & Engineering Maths", "order": 1,
        "subjects": [ { "id": "cm…", "name": "General Aptitude", "order": 1, "topicCount": 17 } ] }
    ]
  }
}
```

### `GET /subjects/:id/topics`

Published topics in order, with this user's practice progress.

```json
{
  "subject": { "id": "cm…", "name": "General Aptitude" },
  "topics": [
    { "id": "cm…", "name": "Ratios & percentages", "group": "Quantitative Aptitude", "order": 6,
      "hasLesson": true, "practiceCount": 100, "pyqCount": 14, "answeredCount": 7, "correctCount": 5 }
  ]
}
```

`group` is the sub-heading inside the subject (Verbal / Quantitative / Analytical / Spatial Aptitude); it can be `null`.

### `GET /topics/:id/lesson`

```json
{
  "topic": { "id": "cm…", "name": "Ratios & percentages", "subject": { "id": "cm…", "name": "General Aptitude" } },
  "lesson": { "id": "cm…", "updatedAt": "…", "blocks": [ Block, … ] }
}
```

`404` if the topic has no lesson yet (`hasLesson: false`).

**Blocks** are rendered top to bottom. Every block has `id` and `type`. Optional fields are `null` when empty.

| `type` | Fields |
|---|---|
| `text` | `heading?`, `body` |
| `formula` | `label?`, `expression` (plain text or LaTeX), `note?` |
| `image` | `url`, `alt`, `caption?` |
| `table` | `caption?`, `headers: string[]`, `rows: string[][]` |
| `example` | `title?`, `question`, `steps: string[]`, `answer` |
| `callout` | `variant`: `tip` \| `trap` \| `note`, `title?`, `body` |

Ignore unknown `type`s so new block types don't break older app versions.

### `GET /topics/:id/pyqs`

Previous-year questions tagged with this topic, from published papers of any branch, newest first. No answers; reveal them with `POST /papers/:paperId/questions/:number/check`.

```json
{ "topic": { "id": "cm…", "name": "…" },
  "questions": [ { "...": "question fields as in GET /papers/:id",
                   "paper": { "id": "cm…", "branchCode": "ME", "year": 2025, "shift": "FULL" } } ] }
```

---

## Topic practice

Each user has one running practice record per topic. Answering a question again replaces the earlier answer.

### `GET /topics/:id/practice?difficulty=ALL&page=1&pageSize=20`

| Query | Values | Default |
|---|---|---|
| `difficulty` | `ALL`, `EASY`, `MEDIUM`, `HARD` (any case) | `ALL` |
| `page` | 1, 2, … | 1 |
| `pageSize` | 1–50 | 20 (matches the 1–20, 21–40 … sets in the design) |

```json
{
  "topic": { "id": "cm…", "name": "Ratios & percentages" },
  "difficulty": "ALL", "page": 1, "pageSize": 20, "total": 100, "totalPages": 5,
  "counts": { "EASY": 40, "MEDIUM": 40, "HARD": 20 },
  "items": [
    { "id": "cm…", "order": 7, "position": 7, "difficulty": "MEDIUM",
      "text": "A shirt's price is first increased by 10% and then decreased by 10%…", "imageUrl": null,
      "options": [ { "key": "A", "text": "No change", "imageUrl": null }, { "key": "B", "text": "1% decrease", "imageUrl": null } ],
      "isBookmarked": false,
      "answer": null }
  ]
}
```

`answer` is `null` until the user answers. After that it is
`{ "selectedOption": "B", "isCorrect": true, "correctOption": "B", "explanation": "…" }`, so the palette and feedback can be restored.

### `POST /practice/answers`

```json
{ "mcqId": "cm…", "selectedOption": "B", "timeTakenSec": 35 }
```

**200**
```json
{ "attemptId": "cm…", "mcqId": "cm…", "selectedOption": "B", "isCorrect": true,
  "correctOption": "B", "explanation": "Net % = 10 + (−10) + (10 × −10)/100 = −1." }
```

### `GET /topics/:id/practice/summary`

For the result screen.

```json
{
  "topic": { "id": "cm…", "name": "Ratios & percentages", "subjectId": "cm…" },
  "attemptId": "cm…",
  "total": 100, "answered": 100, "correct": 72, "wrong": 28, "accuracy": 72, "timeTakenSec": 3120,
  "levels": [
    { "difficulty": "EASY", "total": 40, "answered": 40, "correct": 36 },
    { "difficulty": "MEDIUM", "total": 40, "answered": 40, "correct": 28 },
    { "difficulty": "HARD", "total": 20, "answered": 20, "correct": 8 }
  ],
  "weakAreas": [ { "tag": "Successive % change", "wrong": 7 } ]
}
```

`weakAreas` groups wrong answers by the MCQ's `tag` (top 5). `attemptId` is `null` if nothing was answered; it also works with `GET /attempts/:id/result`.

---

## Bookmarks

### `GET /bookmarks?type=all&limit=30&cursor=`

`type`: `all` | `question` | `practice`. Newest first. Pass `nextCursor` as `cursor` to get the next page.

Bookmarked items include their answers and solutions.

```json
{
  "items": [
    { "id": "cm…", "createdAt": "…", "type": "question",
      "question": { "...": "question fields", "correctOptions": ["A"], "natMin": null, "natMax": null,
                    "solution": "…", "paper": { "id": "cm…", "branchCode": "ME", "year": 2025 } },
      "practiceMcq": null },
    { "id": "cm…", "createdAt": "…", "type": "practice", "question": null,
      "practiceMcq": { "...": "practice MCQ fields", "correctOption": "B", "explanation": "…", "tag": "…",
                       "topic": { "id": "cm…", "name": "Ratios & percentages" } } }
  ],
  "nextCursor": null
}
```

### `POST /bookmarks`

Exactly one of:

```json
{ "questionId": "cm…" }
{ "practiceMcqId": "cm…" }
```

**201** `{ "bookmark": { "id": "cm…", "questionId": "cm…" } }`. Saving the same item twice returns the existing bookmark.

### `DELETE /bookmarks?id=…` | `?questionId=…` | `?practiceMcqId=…`

Exactly one parameter. **204** on success, `404` if there was no such bookmark.

---

## Changelog

- **v1** (2026-10-21): first version.
- 2026-10-21: papers have `shift` (`FULL` / `MORNING` / `AFTERNOON`) instead of `session`; added `GET /courses` and `GET /courses/:id`.


## Payments (Razorpay)

Keys are saved by an admin in **Admin → Payments** (stored encrypted, never sent to the app except the public key id).
While payments are OFF, or a course price is 0, every course stays open.

- Prices are in **paise** on `courses.price` (default 99900 = ₹999), edited per course on the Courses page or for all
  courses on the Payments page.
- `GET /courses`, `GET /courses/:id`, `GET /branches/:code/course` include `access: { price, currency, paid, owned, locked }`.
- `POST /courses/:id/order` → `{ keyId, orderId, amount, currency, name, description }` (price taken from the database).
  Errors: `409 FREE_COURSE`, `409 ALREADY_OWNED`, `503 PAYMENTS_OFF`, `502 GATEWAY_ERROR`.
- `POST /payments/verify` body `{ razorpayOrderId, razorpayPaymentId, razorpaySignature }`. The server checks
  `HMAC_SHA256(orderId|paymentId, keySecret)` and only then grants the course.
- `POST /payments/razorpay/webhook` (public, signed with the webhook secret): backup for `payment.captured` / `order.paid`.
- Locked content (`/topics/:id/lesson`, `/practice`, `/practice/summary`, `/pyqs`, `POST /practice/answers`) answers
  `402 PAYMENT_REQUIRED` with `details: { courseId, price }` until the course is bought. PYQ papers and mock tests are free.
