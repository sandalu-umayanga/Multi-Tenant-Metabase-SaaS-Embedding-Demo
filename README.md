# Metabase Static Embedding Demo

This is a multi-tenant SaaS demonstration application that embeds Metabase dashboards using Signed JWTs.

## Prerequisites
- Node.js
- PostgreSQL running locally (Database name: `TortilBudget`)

## Setup Instructions

### 1. Backend Server Setup
1. Open a terminal and navigate to the `server` directory:
   `cd server`
2. Install dependencies:
   `npm install`
3. Set up the environment variables. Copy `.env.template` to `.env` and configure your credentials.
4. Start the backend server:
   `node server.js`
   *(Ensure PostgreSQL is running and credentials match)*

### 2. Frontend React Client Setup
1. Open a **new** terminal and navigate to the `client` directory:
   `cd client`
2. Install dependencies:
   `npm install`
3. Start the Vite development server:
   `npm run dev`

### 3. Usage
- Once both servers are running, open your browser to `http://localhost:5173`.
- You will see a mock login page. Selecting a user simulates a login action.
- After logging in, the frontend sends the user's `tenant_id` to the backend.
- The backend generates a signed JWT and returns the constructed Metabase iframe URL.
- The React frontend displays the Metabase dashboard locked to the active user's tenant.
