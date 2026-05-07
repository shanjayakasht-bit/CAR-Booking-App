# 🚗 Naga Cars and Travels - Full Stack Application

Welcome to the Naga Cars and Travels project! This repository contains a premium travel booking system.

## 🚀 Instant Run (No Setup Required)
If you are having trouble with `npm install` or running the development server, I have created an **Instant Run** version for you:
1.  Open the file `NagaTravels_Instant_Run.html` directly in your web browser.
2.  This file contains the high-fidelity UI and requires **no installation**.

---

## 🛠️ Development Setup (Full Stack)

If you want to run the full application with the backend, follow these steps:

### Prerequisites
- [Node.js](https://nodejs.org/) (Version 16 or higher recommended)
- [MongoDB](https://www.mongodb.com/) (Optional, fallback to mock data included)

### 1. Frontend Setup (React + Vite)
```bash
cd frontend
npm install
npm run dev
```
*The frontend will be available at `http://localhost:5173`.*

### 2. Backend Setup (Node.js + Express)
```bash
cd backend
npm install
npm start
```
*The backend will be available at `http://localhost:5000`.*

---

## ⚠️ Troubleshooting "The page throws an error"

If you see errors when opening the files, please check the following:

1.  **Don't Open `index.html` Directly**: Modern React apps (Vite) cannot be opened by just double-clicking the `index.html` file. You **must** run `npm run dev` and open the URL provided in the terminal.
2.  **CORS Errors**: If the frontend cannot talk to the backend, ensure both are running at the same time.
3.  **Missing Dependencies**: If `npm install` fails, make sure you have an active internet connection and that Node.js is correctly installed on your system.
4.  **Permission Errors**: On Windows, you might need to run your terminal (Command Prompt or PowerShell) as **Administrator**.

---

## 🏗️ Project Structure
- `/frontend`: React source code, Tailwind CSS, and assets.
- `/backend`: Express.js server, JWT Auth, and Booking routes.
- `NagaTravels_Instant_Run.html`: Standalone demo for immediate viewing.

---

## 📞 Need Help?
If you still encounter issues, please let me know the specific error message shown in your terminal!
