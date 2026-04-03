# Todo Frontend 🚀

A modern, responsive, glassmorphism-styled React frontend for the Spring Boot Todo application. Built with Vite and React.

## 🌟 Features
- **Modern Aesthetic**: Stunning dark-mode UI with glassmorphism effects.
- **REST Integration**: Seamlessly communicates with the backend API via Axios.
- **Vite Proxy**: Built-in CORS circumvention for frictionless local development.
- **Full CRUD**: View, Add, Delete, and Toggle your tasks directly.

## 🛠️ Tech Stack
- React 19
- Vite
- Axios
- Vanilla HTML/CSS (Custom Component Toolkit)

## 📦 Getting Started

### Prerequisites
- Node.js (v18+ recommended)
- The Spring Boot Todo Backend must be running (by default on port `8081`).

### Installation
1. Make sure you are in the React project directory:
   ```bash
   cd todo-frontend-react
   ```
2. Install dependencies:
   ```bash
   npm install
   ```

### Running Locally
To spin up the local development server, run:
```bash
npm run dev
```

You can now navigate to `http://localhost:5173`. 
The Vite proxy configuration built into `vite.config.js` will automatically forward backend API requests (e.g. `/api/todos`) to your local backend on `http://localhost:8081`!

## ✨ Project Structure
- `src/App.jsx`: Main interface component with data fetching logic.
- `src/App.css`: Pure UI magic; gradient variables and glass effects!
- `vite.config.js`: Module bundler and dev server proxy settings.
