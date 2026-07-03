# Polls API

A simple MVC-style Express API for creating polls, listing them, voting on options, and viewing vote counts. The app uses MongoDB via Mongoose and supports a basic duplicate-vote restriction per IP address.

## Features
- Create a poll with a question and multiple options
- List all polls
- Vote on a poll option
- View poll details with current vote counts
- Prevent duplicate votes from the same IP

## Project Structure
- `server.js` — application entrypoint
- `src/app.js` — Express app setup
- `src/controllers/` — request handlers
- `src/services/` — business logic
- `src/models/` — MongoDB models
- `src/config/` — database connection setup

## Setup
1. Install dependencies:
   ```bash
   npm install
   ```
2. Create or update `.env`:
   ```env
   PORT=3000
   MONGO_URI=mongodb://127.0.0.1:27017/polls-api
   ```
3. Start the server:
   ```bash
   npm start
   ```

## API Endpoints

### 1) Create a poll
- Method: `POST`
- Path: `/polls`
- Request body:
  ```json
  {
    "question": "Favorite color?",
    "options": ["Red", "Blue", "Green"]
  }
  ```
- Success response: `201 Created`
  ```json
  {
    "id": "poll_id",
    "question": "Favorite color?",
    "options": [
      { "id": 0, "text": "Red", "votes": 0 },
      { "id": 1, "text": "Blue", "votes": 0 },
      { "id": 2, "text": "Green", "votes": 0 }
    ]
  }
  ```
- Error response: `400 Bad Request`
  ```json
  {
    "error": "Question and at least two options are required"
  }
  ```

### 2) List all polls
- Method: `GET`
- Path: `/polls`
- Success response: `200 OK`
  ```json
  [
    {
      "id": "poll_id",
      "question": "Favorite color?",
      "options": [
        { "id": 0, "text": "Red", "votes": 0 },
        { "id": 1, "text": "Blue", "votes": 0 }
      ]
    }
  ]
  ```

### 3) Vote on a poll
- Method: `POST`
- Path: `/polls/:id/vote`
- Request body:
  ```json
  {
    "optionIndex": 0
  }
  ```
- Success response: `201 Created`
  ```json
  {
    "id": "poll_id",
    "question": "Favorite color?",
    "options": [
      { "id": 0, "text": "Red", "votes": 1 },
      { "id": 1, "text": "Blue", "votes": 0 }
    ]
  }
  ```
- Error responses:
  - `400 Bad Request` for invalid option index
  - `404 Not Found` if the poll does not exist
  - `409 Conflict` if the same IP has already voted

### 4) Get poll details
- Method: `GET`
- Path: `/polls/:id`
- Success response: `200 OK`
  ```json
  {
    "id": "poll_id",
    "question": "Favorite color?",
    "options": [
      { "id": 0, "text": "Red", "votes": 1 },
      { "id": 1, "text": "Blue", "votes": 0 }
    ]
  }
  ```
- Error response: `404 Not Found`
  ```json
  {
    "error": "Poll not found"
  }
  ```

## Example Requests

### Create poll
```bash
curl -X POST http://localhost:3000/polls \
  -H "Content-Type: application/json" \
  -d '{"question":"Favorite color?","options":["Red","Blue"]}'
```

### List polls
```bash
curl http://localhost:3000/polls
```

### Vote
```bash
curl -X POST http://localhost:3000/polls/1/vote \
  -H "Content-Type: application/json" \
  -d '{"optionIndex":0}'
```

### Get poll details
```bash
curl http://localhost:3000/polls/1
```

## Testing
Run the test suite with:
```bash
npm test
```
