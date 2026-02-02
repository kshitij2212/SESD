# Cricket Player Management API

A TypeScript-based REST API for managing cricket player statistics. Built with Express.js and follows Object-Oriented Programming (OOP) principles.

## Features

- **CRUD Operations**: Create, Read, Update, and Delete player records.
- **Data Persistence**: Uses a local JSON file (`data/players.json`) for data storage.
- **Validation**: Input validation for player roles, stats, and types.
- **TypeScript**: Fully typed codebase for reliability.

## Tech Stack

- Node.js
- Express.js
- TypeScript
- UUID (for unique IDs)

## Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Build the project:
   ```bash
   npm run build
   ```

4. Start the server (Development mode):
   ```bash
   npm run dev
   ```

## API Endpoints

### 1. Create Player
- **Endpoint**: `POST /players`
- **Body**:
  ```json
  {
    "name": "Virat Kohli",
    "age": 35,
    "country": "India",
    "role": "Batsman",
    "matchesPlayed": 280,
    "runs": 13000,
    "wickets": 4,
    "battingAverage": 58.7,
    "bowlingAverage": 0
  }
  ```

### 2. Get All Players
- **Endpoint**: `GET /players`

### 3. Get Player by ID
- **Endpoint**: `GET /players/:id`

### 4. Update Player
- **Endpoint**: `PUT /players/:id`
- **Body** (fields are optional):
  ```json
  {
    "runs": 13100,
    "matchesPlayed": 281
  }
  ```

### 5. Delete Player
- **Endpoint**: `DELETE /players/:id`

## Project Structure

```
src/
├── controllers/    # Request handlers
├── services/       # Business logic & Data access
├── routes/         # API Route definitions
├── utils/          # Interfaces & Enums
├── app.ts          # Express app configuration
└── server.ts       # Entry point
data/
└── players.json    # Data store
```
