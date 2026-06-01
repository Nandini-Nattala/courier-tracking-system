# Setup and Installation Guide

Follow these steps to set up and run the SwiftTrack Logistics Portal locally on your machine.

---

## 📋 Prerequisites
- **Node.js** (v16+ recommended)
- **npm** (comes with Node)
- **MySQL Server** (local server running on port 3306, e.g., via XAMPP, WAMP, MySQL Installer)

---

## 🗄 1. Database Configuration

1. Make sure your local MySQL database service is running.
2. Open your MySQL command-line client or administration client (like phpMyAdmin or MySQL Workbench) and execute the following query:
   ```sql
   CREATE DATABASE IF NOT EXISTS `courier_db`;
   ```
3. *(Optional)* If you wish to create the table structure manually, you can run the SQL queries located inside the [schema.sql](file:///c:/Users/nandinin/Desktop/courier_tracking_system/backend/schema.sql) file. However, our Sequelize ORM is configured to automatically sync and create/modify the table structure on startup.

---

## ⚙ 2. Backend Installation

1. Navigate to the `backend/` directory in your terminal.
2. Verify that there is a `.env` file. If not, copy `.env.example` into a new file named `.env`:
   ```bash
   cp .env.example .env
   ```
3. Open the `.env` file and verify the connection credentials:
   - `DB_USER`: Set to your MySQL user (e.g. `root`).
   - `DB_PASSWORD`: Set to your MySQL password (leave blank ` ` if no password).
   - `DB_NAME`: Must match the database name you created (`courier_db`).
   - `PORT`: Server port (default `5000`).

4. Run the seed script to wipe the database and populate it with 15+ mock shipments spanning across multiple months:
   ```bash
   npm run seed
   ```
5. Start the backend developer API server with hot-reloading (nodemon):
   ```bash
   npm run dev
   ```
   The backend API will run at `http://localhost:5000`.

---

## 💻 3. Frontend Installation

1. Navigate to the `frontend/` directory in a new terminal window.
2. Verify dependencies are installed:
   - If not installed, run:
     ```bash
     npm install
     ```
3. Start the Vite React development server:
   ```bash
   npm run dev
   ```
4. The client application will launch. Open the terminal link (usually `http://localhost:5173` or similar local address) in your browser to access the SwiftTrack Portal!

---

## 📡 4. Verifying API Health
Open your browser or API client (Postman/Thunder Client) and navigate to the following endpoints to verify correct operation:
- Backend Status: [http://localhost:5000/health](http://localhost:5000/health)
- Fetch Shipments: [http://localhost:5000/api/shipments](http://localhost:5000/api/shipments)
- Fetch Statistics Summary: [http://localhost:5000/api/shipments/stats/summary](http://localhost:5000/api/shipments/stats/summary)
