# Developer Guide: Market Yard Transport Management System

This guide provides developers with the necessary instructions to set up, run, and understand the core architecture of the Transport Management System.

##  Prerequisites
- **Node.js** (v16 or higher recommended)
- **MongoDB** (running locally on default port 27017, or a MongoDB Atlas URI)

---

##  Getting Started

The project is structured as a monorepo containing two main directories: `client/` (Frontend) and `server/` (Backend). You need to run both concurrently in separate terminal windows.

### 1. Setup the Backend (Server)
1. Open a terminal and navigate to the server folder:
   ```bash
   cd server
   ```
2. Install the necessary dependencies:
   ```bash
   npm install
   ```
3. Check or configure the environment variables in `server/.env`:
   ```env
   PORT=5000
   MONGO_URI='mongodb://127.0.0.1:27017/Tranportation_System'
   JWT_SECRET=mysecrete
   ADMIN_EMAIL=admin@gmail.com
   ADMIN_PASSWORD=123
   ALLOW_ORIGIN=http://localhost:5173
   ```
4. Start the backend server:
   ```bash
   npm start
   # or node index.js
   ```
   *The server should report "App is running on http://0.0.0.0:5000" and "Connected to MongoDB".*

### 2. Setup the Frontend (Client)
1. Open a new terminal and navigate to the client folder:
   ```bash
   cd client
   ```
2. Install the necessary dependencies:
   ```bash
   npm install
   ```
3. Check or configure the environment variables in `client/.env`:
   ```env
   VITE_API_BASE_URL=http://localhost:5000/api
   ```
4. Start the Vite development server:
   ```bash
   npm run dev
   ```
   *Vite will launch the development server, usually on `http://localhost:5173`. Open this URL in your browser.*

---

##  Architecture & How It Works

The application follows a standard **MERN** (MongoDB, Express, React, Node.js) architecture.

### Database (MongoDB & Mongoose)
- The database is managed via **Mongoose** Object Data Modeling (ODM). 
- Schemas are located in `server/models/`. Key models include `User`, `Goods`, `PurchaseOrder`, and `TransporterBooking`.

### Backend (Node.js & Express)
- **Controllers** (`server/controllers/`): Contain the core business logic (e.g., fetching queries, saving records).
- **Routes** (`server/routes/`): Define API endpoints (e.g., `/api/login`) and link them to their respective controllers.
- **Middleware** (`server/middlewares/`): Primarily houses `auth.js`, responsible for parsing and verifying incoming JWT tokens.

### Frontend (React & Vite)
- **Component-based Design**: Located in `client/src/components/`, managing specific feature UI and logic (Dashboard, Goods, Login).
- **Material UI (MUI)**: The primary library for pre-built, responsive React UI components.
- **API Communication**: The frontend communicates with the backend APIs using **Axios**. 
  - *Magic happens in `client/src/api/axios.js`:* An Axios request interceptor automatically pulls the JWT token from `localStorage` and injects it into the `Authorization` header (`Bearer <token>`) for all outgoing requests.

### Authentication Flow
1. User logs in by submitting credentials to `/api/login`.
2. Backend verifies credentials (or checks `.env` for the admin) and returns a JSON Web Token (JWT) along with basic user details.
3. Frontend saves the `token`, `userRole`, and `id` in `localStorage`.
4. Frontend redirects the user to `/home`, and subsequent API requests are authenticated seamlessly via the Axios interceptor.
