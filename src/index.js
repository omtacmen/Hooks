import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.js';
import './index.css';

// ¿Dónde vamos a mostrar la aplicación? En el div con id root de index.html.
const root = createRoot(document.getElementById('root'));
root.render(<App />);
