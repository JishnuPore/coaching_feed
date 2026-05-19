# Realtime Coaching Feed Application

A real-time coaching feed application built with Next.js, Node.js, Express, MongoDB, Redis, and Socket.IO.

## Architecture Explanation

- **Frontend**: Next.js App Router for UI.
- **Backend**: Express server exposing REST APIs (`/feed`).
- **Database**: MongoDB for permanent storage of feeds.
- **Cache**: Redis used as a read cache for listing feeds, drastically reducing DB load.
- **Realtime**: Socket.IO for broadcasting new feeds instantly to connected clients.

## Cache Flow

1. **GET /feed**: Reads cache. If data is present in Redis, returns immediately. Otherwise, queries MongoDB, populates Redis cache, and returns data.
2. **POST /feed**: Cache invalidation happens on feed creation. When a new feed is created, the Redis cache for feeds is deleted so the next `GET` request fetches fresh data.

## Websocket Flow

1. **Client Connection**: Frontend connects to the backend Socket.IO server on page load.
2. **Emission**: Upon a successful `POST /feed`, the backend emits a `new-feed` event to all connected clients.
3. **Frontend Update**: Connected clients listen for `new-feed` and prepend the new item to their state, updating the UI instantly without a refresh.
4. **Cleanup**: The frontend unsubscribes listeners upon unmounting to prevent duplicates.
5. **Resilience**: Socket.IO reconnect is enabled automatically in the client configuration.

## Setup Steps

### Prerequisites
- Node.js
- MongoDB running locally or on Atlas
- Redis running locally

### Backend Setup

1. Navigate to the `backend` directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file (see example below).
4. Start the server:
   ```bash
   npm run dev
   ```

### Frontend Setup

1. Navigate to the `frontend` directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Next.js development server:
   ```bash
   npm run dev
   ```

## Environment Variables Example

Create a `.env` file in the `backend` folder:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/coaching_feed
REDIS_URL=redis://localhost:6379
```
