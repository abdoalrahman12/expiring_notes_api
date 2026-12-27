# ⏳ Expiring Notes API

A RESTful API built with **Node.js, Express.js, and MySQL** that allows users to create temporary notes that automatically expire after a specified time.

Users can retrieve their notes before expiration, delete them manually, or enable the **Burn After Read** feature to make a note disappear after its first successful read.

## 🚀 Features

- **Create Notes:** Create a note with custom content and expiration time.
- **Automatic Expiration:** Notes become unavailable after their expiration time.
- **Burn After Read:** Optionally delete a note immediately after its first successful read.
- **Get Notes:** Retrieve note content and remaining time.
- **Delete Notes:** Manually delete notes using their ID.
- **Input Validation:** Validate request data and note IDs.
- **Error Handling:** Handle invalid JSON and database errors.
- **Request Logger:** Log HTTP methods, URLs, status codes, and response times.
- **MySQL Database:** Store notes persistently using MySQL.

## 🛠️ Technologies Used

- Node.js
- Express.js
- MySQL
- MySQL2
- Postman
- XAMPP

## 📁 Project Structure

```text
Expiring Notes API/
│
├── src/
│   ├── config/
│   │   └── db.js
│   │
│   ├── controllers/
│   │   └── notes.controller.js
│   │
│   ├── middlewares/
│   │   └── requestLogger.js
│   │
│   ├── routes/
│   │   └── notes.routes.js
│   │
│   └── app.js
│
├── index.js
├── package.json
└── package-lock.json
```

## ⚙️ Installation & Setup

### 1. Clone the repository

```bash
git clone YOUR_REPOSITORY_URL
```

### 2. Navigate to the project directory

```bash
cd "Expiring Notes API"
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure MySQL

- Start Apache and MySQL from XAMPP.
- Open phpMyAdmin.
- Create a database named `expiring_notes`.
- Create the following table:

```sql
CREATE TABLE notes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    content TEXT NOT NULL,
    expires_at DATETIME NOT NULL,
    burn_after_read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

Make sure the database connection settings in `src/config/db.js` match your local MySQL configuration.

### 5. Run the server

```bash
node index.js
```

Or use Nodemon:

```bash
npx nodemon index.js
```

The server will run at:

`http://localhost:3000`

## 📌 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/notes` | Create a new note |
| GET | `/notes/:id` | Retrieve a note |
| DELETE | `/notes/:id` | Delete a note |

## 📝 API Usage

### 1. Create a Note

**POST** `/notes`

Request Body:

```json
{
    "content": "This is my temporary note",
    "expiresInSeconds": 300,
    "burnAfterRead": false
}
```

Response: `201 Created`

```json
{
    "id": 1,
    "expiresAt": "2026-12-27T14:00:00.000Z"
}
```

### 2. Retrieve a Note

**GET** `/notes/1`

Response: `200 OK`

```json
{
    "id": 1,
    "content": "This is my temporary note",
    "remainingSeconds": 250
}
```

Possible responses:

- `200 OK` – Note retrieved successfully.
- `400 Bad Request` – Invalid note ID.
- `404 Not Found` – Note does not exist.
- `410 Gone` – Note has expired.

### 3. Delete a Note

**DELETE** `/notes/1`

Response: `200 OK`

```json
{
    "message": "Note deleted successfully"
}
```

## 🔥 Burn After Read

When `burnAfterRead` is set to `true`, the note is deleted after its first successful retrieval.

Example:

```json
{
    "content": "This message will disappear",
    "expiresInSeconds": 60,
    "burnAfterRead": true
}
```

- First GET request: Returns the note successfully.
- Second GET request: Returns `404 Not Found`.

## 📋 Validation Rules

- Content must be a non-empty string.
- Expiration time must be a positive integer.
- `burnAfterRead` must be a boolean if provided.
- Note ID must be a valid positive integer.
- Invalid JSON requests are handled with a clear error response.

---

## 🔗 Submission Links

All task solutions are available through the following links:

### 1. GitHub Repository – Expiring Notes API
[View Project on GitHub](https://github.com/abdoalrahman12/expiring_notes_api)

### 2. LeetCode Challenge – Timeout Cancellation (2715)
[View LeetCode Submission](https://leetcode.com/problems/timeout-cancellation/submissions/2226021507/)

### 3. SQL Challenge – Customers & Orders (Ideone)
[View SQL Solution on Ideone](https://ideone.com/4wBdIo)