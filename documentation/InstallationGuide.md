# Installation and Deployment Guide

Follow this guide to deploy and boot the Enterprise Banking Management System.

---

## Prerequisites
1. **Node.js** (v18 or higher recommended) with `npm` package manager.
2. **Oracle Database XE** (or standard Enterprise Edition) running locally or remotely on port `1521` (Service name `XE` or custom SID).

---

## Step 1: Database Setup and Deployment
1. Connect to your database as `SYSDBA` or `SYSTEM` using a SQL client:
   ```bash
   sqlplus sys/your_sys_password@localhost:1521/XE as sysdba
   ```
2. Execute the scripts in `database/sql/` sequentially:
   - `01_create_user.sql` (Creates `c##banking_admin2` user with passwords `Password123` and necessary grants)
3. Disconnect and log back in as `c##banking_admin2`:
   ```bash
   sqlplus c##banking_admin2/Password123@localhost:1521/XE
   ```
4. Run the rest of the scripts in order:
   - `02_tables.sql`
   - `03_constraints.sql`
   - `04_sequences.sql`
   - `05_sample_data.sql`
   - `06_views.sql`
   - `07_queries.sql`
   - `08_functions.sql`
   - `09_procedures.sql`
   - `10_package.sql`
   - `11_triggers.sql`
   - `12_indexes.sql`
   - `13_audit.sql`
   - `14_reports.sql`
   - `15_grants.sql`

---

## Step 2: Configure the Backend Server
1. Navigate to the `server/` directory.
2. Install npm dependencies:
   ```bash
   cd server
   npm install
   ```
3. Edit the environmental configuration file `.env`:
   ```env
   PORT=5000
   DB_USER=c##banking_admin2
   DB_PASSWORD=Password123
   DB_CONNECTION_STRING=localhost:1521/XE
   JWT_SECRET=super_secret_jwt_key
   SESSION_SECRET=session_encryption_key
   ```
4. Start the Node/Express server:
   ```bash
   npm start
   ```
   You should see:
   ```
   Oracle Database Connection Pool initialized successfully.
   Enterprise Banking REST API Server is running on port 5000
   ```

---

## Step 3: Configure the Frontend Client
1. Open a new terminal window and navigate to the `client/` directory.
2. Install client dependencies:
   ```bash
   cd client
   npm install
   ```
3. Boot the Vite development server:
   ```bash
   npm run dev
   ```
   This starts the front-end portal at `http://localhost:3000`.

---

## Step 4: Login to the Application
Use one of the seeded default employee logins (Password is **password123** for all):
- **Administrator**: username `admin`
- **Branch Manager**: username `manager`
- **Teller / Teller Services**: username `teller`
- **Credit Analyst**: username `credit_analyst1`
