// src/index.js
import React from 'react';
import ReactDOM from 'react-dom/client'; // Use the new ReactDOM API
import App from './App';
import { BrowserRouter as Router } from 'react-router-dom'; // Only here in index.js
// src/index.js
import 'bootstrap/dist/css/bootstrap.min.css'; // Import Bootstrap CSS
import "bootstrap/dist/js/bootstrap.bundle.min.js";


// Create root and render the app
const root = ReactDOM.createRoot(document.getElementById('root'));

// Wrap the entire app with Router here, NOT inside App.js
root.render(
  <React.StrictMode>
    <Router>
      <App />
    </Router>
  </React.StrictMode>
);
