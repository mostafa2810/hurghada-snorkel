# 🚀 Installation Guide

This project uses **Vite** as the frontend build tool. To get started with development or customization, please follow the instructions below.

---

## 📌 Prerequisites

Make sure you have the following installed:

- **Node.js** (v16 or higher recommended)  
  👉 Download from [nodejs.org](https://nodejs.org/en/)  
- **npm** (comes bundled with Node.js)

---

## 📥 Install Project Dependencies

Go to the project root directory and run:

```bash
npm install
```

## 🟢 Start the Development Server

To launch the development server and start working with live reloading:

```bash
npm run dev
```

Starts a local server at: http://localhost:8080
Watches all source files
Automatically reloads the browser on changes

## 🏗️ Build for Production

To generate an optimized production-ready build, run:
```bash
npm run build
```

Outputs static files to the dist/ directory
CSS and JavaScript are minified
All assets are versioned for cache busting

## 📦 Preview Production Build

To preview the production build, run:
```bash
npm run preview
```

Serves the contents of the dist/ directory
Good for final testing before deployment

## 📁 Project Structure

tourly/
├── src/
│   ├── assets/
│   │   ├── css/
│   │   ├── js/
│   │   ├── img/
│   │   └── scss/
│   └── index.html
├── dist/                 # Build output (after `npm run build`)
├── package.json
├── vite.config.js
└── README.md

Happy Coding! 🎉