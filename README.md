# Lead Management System - Full Stack Project

## Tech Stack

### Frontend

-   React 18 with TypeScript
-   Tailwind CSS for styling
-   React Hook Form for form management
-   Yup for validation
-   Axios for API calls

### Backend

-   Node.js with Express
-   MongoDB with Mongoose ODM
-   CORS middleware
-   JSON request parsing

## Quick Start

### Prerequisites

-   Node.js (v14 or later)
-   MongoDB (local installation or MongoDB Atlas)
-   npm or yarn

### Backend Setup

1. Navigate to the backend directory:

    ```bash
    cd backend
    ```

2. Install dependencies:

    ```bash
    npm install
    ```

3. Start MongoDB (if running locally):

    ```bash
    mongod
    ```

4. Start the backend server:

    ```bash
    npm start
    ```

    The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:

    ```bash
    cd lead-task-fullstack-enhanced
    ```

2. Install dependencies:

    ```bash
    npm install
    ```

3. Start the development server:

    ```bash
    npm run dev
    ```

    The frontend will run on `http://localhost:5173`

## API Endpoints

### Leads

-   `GET /api/leads` - Get all leads (with filtering and pagination)
-   `GET /api/leads/:id` - Get a specific lead
-   `POST /api/leads` - Create a new lead
-   `PUT /api/leads/:id` - Update a lead
-   `DELETE /api/leads/:id` - Delete a lead
-   `GET /api/leads/stats` - Get lead statistics

### Health Check

-   `GET /api/health` - Check server status
