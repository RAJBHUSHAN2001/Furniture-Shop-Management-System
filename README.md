# 🪑 Furniture Hub - MERN Stack Management System

A comprehensive furniture shop management system built using the MERN stack (MongoDB, Express, React, Node.js). This project features a customer-facing frontend, an administrative dashboard, and a robust backend API.

## 📁 Project Structure

```text
MERN_STACK_Project/
├── admin/          # React Admin Dashboard
├── backend/        # Express.js API & Node.js Server
│   └── scripts/    # Utility scripts (seeding, etc.)
├── frontend/       # Customer-facing React Application
├── package.json    # Root configuration for orchestration
└── start_all.bat   # Windows batch script to launch all services
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (Local or Atlas)
- npm or yarn

### Installation

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd MERN_STACK_Project
   ```

2. **Install all dependencies:**
   You can use the provided batch script:
   ```bash
   install_deps.bat
   ```
   Or run the root npm command:
   ```bash
   npm install
   ```

3. **Environment Setup:**
   Create a `.env` file in the `backend/` directory with the following variables:
   ```env
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret
   PORT=5000
   ```

### Running the Application

To start the backend, frontend, and admin panels simultaneously, run:
```bash
npm run dev
```
Alternatively, on Windows, you can double-click `start_all.bat`.

## 🛠️ Tech Stack
- **Frontend:** React, Tailwind CSS, Vite
- **Backend:** Node.js, Express.js
- **Database:** MongoDB (Mongoose)
- **Admin:** React, Styled Components

## ✨ Features
- **Customer Frontend:** Product browsing, categories, shopping cart, user authentication.
- **Admin Panel:** Product management, order tracking, user management.
- **Backend:** Secure JWT authentication, RESTful API endpoints.
