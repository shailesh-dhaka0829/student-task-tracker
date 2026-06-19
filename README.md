# Academic Task Tracker (MERN)

A modern, production-ready Student Task Tracker application built using the MERN stack (MongoDB, Express, React, Node.js). Featuring a premium dark-themed Glassmorphism UI, validation layers at both client and server boundaries, and a live statistics dashboard with dynamic overdue warnings.

This project is prepared with clean modular files ready for professional internship evaluations and version control commits.

---

## Features Implemented
1. **Core Task CRUD:** Add, retrieve, edit, and delete academic tasks.
2. **Interactive Dashboard Statistics:** 
   - **Total Tasks:** Cumulative count.
   - **Pending Tasks:** Open workloads.
   - **Completed Tasks:** Finished workloads.
   - **Overdue Tasks:** Dynamically flagged tasks that are pending *and* whose due dates are strictly prior to the current system date/time.
3. **Advanced Filter & Sorting Panel:** 
   - Real-time text search covering title and description.
   - Filtering by priority (`low`, `medium`, `high`) or completion status (`pending`, `completed`).
   - Sorting by due date (ascending/descending), priority level, or creation date.
4. **Strict Multi-Layer Validation:**
   - **Backend:** Express custom middleware and Mongoose schema validations enforcing types and rejecting empty values.
   - **Frontend:** State validation blocking invalid payloads before server round-trips.
5. **Premium UI/UX System:** Built using Vanilla CSS with high-performance CSS transitions, customized checkboxes, hover state scaling, pulsing indicators, and layout adaptability across desktop and mobile browsers.
6. **Robust Deletion Safety:** Features an inline delete confirmation flow within task cards.

---

## Directory Structure
```text
student-task-tracker/
├── README.md               # Root guide and instructions
├── .gitignore              # Git exclusions
├── server/                 # Express REST API (Backend)
│   ├── .env.example        # Reference environment config
│   ├── .env                # Runtime environment variables
│   ├── index.js            # Node Entry point
│   ├── config/db.js        # Mongoose connection helper
│   ├── models/Task.js      # Mongoose Schema
│   ├── controllers/        # Express Route Handlers
│   └── routes/             # REST Route mappings
└── client/                 # React SPA (Frontend Vite)
    ├── index.html          # HTML Shell loading google fonts
    ├── src/
    │   ├── main.jsx        # Mount configuration
    │   ├── App.jsx         # App state manager & layouts
    │   ├── index.css       # Glassmorphic dark design system
    │   ├── components/     # Reusable UI elements
    │   └── utils/api.js    # Client-side API fetch utilities
```

---

## Environment Variables
Environment configurations are managed within `server/.env`. Reference templates are available in `server/.env.example`.

### Server Configuration
- `PORT`: Port matching backend server (e.g., `5000`).
- `NODE_ENV`: Execution environment (e.g., `development`, `production`).
- `MONGO_URI`: MongoDB Atlas connection URI or local MongoDB fallback URI.

---

## Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v16+ recommended)
- [MongoDB](https://www.mongodb.com/) (either running locally on port 27017 or a MongoDB Atlas URI string)

### Installation
1. **Clone the repository:**
   ```bash
   git clone <repository_url>
   cd student-task-tracker
   ```

2. **Set up the Backend Server:**
   ```bash
   cd server
   npm install
   ```
   Create a `.env` file matching `.env.example` configurations and specify your `MONGO_URI`.

3. **Set up the Frontend Client:**
   ```bash
   cd ../client
   npm install
   ```

---

## Running the Application

For local development, you should run the backend and frontend simultaneously:

1. **Start the Express API Server:**
   ```bash
   cd server
   # Starts server on http://localhost:5000
   node index.js
   ```

2. **Start the Vite React Development Server:**
   ```bash
   cd client
   # Starts development server on http://localhost:5173
   npm run dev
   ```

3. **View in Browser:**
   Open [http://localhost:5173](http://localhost:5173) in your web browser.

---

## AI Usage & Assistance
This project was built with the assistance of Antigravity, an AI agent developed by Google DeepMind:
- **Architectural Design:** Assisted in designing a clean backend model separation (controllers, models, validation middleware) and modular React state components.
- **Form Validations:** Developed dual-layer checks on inputs (Express middleware validation + React state checks) and error handling blocks.
- **Glassmorphism Styling:** Generated the design token system, CSS variables, and layout styles using Vanilla CSS rules.
- **Refactoring:** Handled debounced search implementations to preserve network bandwidth and inline confirm-to-delete safety UI.
