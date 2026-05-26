# CAR REPAIR MANAGEMENT SYSTEM (CRPMS)

## Overview
SmartPark is a company located in Rubavu District, Western Province of Rwanda, providing vehicle repair and maintenance services. This **Car Repair Management System (CRPMS)** is a modern, responsive web-based MERN application built to digitize and manage the car repair process, replacing the old manual, paper-based system.

## Tech Stack
- **Frontend**: React.js, React Router DOM, Axios, Tailwind CSS, React Icons, React Hot Toast, Framer Motion, Lucide React
- **Backend**: Node.js, Express.js, MongoDB, Mongoose, JWT, bcrypt
- **Database**: MongoDB (Database Name: `crpms`)

## System Features
- **User Authentication**: Secure Login system with JWT authentication and bcrypt password hashing.
- **Car Registration**: Register vehicle plate numbers, car types, models, years, driver details, and mechanics.
- **Service Catalog**: Manage the catalog of available repair services and their prices.
- **Service Records**: Track car repair activities, including costs and payment status.
- **Payment Processing**: Handle payments (full or partial) and update service records automatically.
- **Analytics Dashboard**: View aggregate totals and key performance indicators.
- **Reporting**: Generate Service Bill Reports and Daily Service Payment Reports, with PDF/Print export support.
- **Design Aesthetic**: Premium "Diamond Tech" Obsidian Dark mode with Glassmorphism UI, smooth Framer Motion animations, and responsive layout.

## Installation & Setup

### Prerequisites
- Node.js installed
- MongoDB installed and running locally on port 27017

### 1. Backend Setup
1. Open a terminal and navigate to the backend directory:
   ```bash
   cd backend-project
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the server:
   ```bash
   npm run dev
   ```
   *The server runs on `http://localhost:5000`.*

### 2. Frontend Setup
1. Open a new terminal and navigate to the frontend directory:
   ```bash
   cd frontend-project
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
   *The application will run on `http://localhost:5173`.*

## Default Credentials
When the database is empty, register a new Admin account via an API client (like Postman), or temporarily adjust the `/register` route for public access, to create your first user.

### Example Registration Payload (POST `http://localhost:5000/api/auth/register`)
```json
{
  "username": "admin",
  "password": "password123",
  "role": "admin"
}
```

## Deployment Guide
1. Create a MongoDB Atlas cluster for the production database.
2. Update the `MONGO_URI` in `.env` to point to your cloud database.
3. For backend deployment, use services like Render, Heroku, or DigitalOcean App Platform. Set environment variables in the cloud provider's dashboard.
4. For frontend deployment, use Vercel or Netlify. Make sure to build the app using `npm run build` and configure the output directory (usually `dist`). Update the `baseURL` in `src/services/api.js` to point to your deployed backend URL.

---
**Developed by Senior MERN Stack Software Engineer**
