const express = require('express');
const path = require('path');
const app = express();

// View engine setup (for EJS)
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Serve static files (CSS, images, JS in /public)
app.use(express.static(path.join(__dirname, 'public')));

// Serve React build (after `npm run build`)
app.use(express.static(path.join(__dirname, 'build')));

// Example API route
app.get('/api/hello', (req, res) => {
  res.json({ message: 'Hello from Express backend!' });
});

// Example EJS route
app.get('/ejs', (req, res) => {
  res.render('index', { title: 'CosmicArt Ecommerce' });
});

// Catch-all: send React index.html for unknown routes
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'build', 'index.html'));
});

module.exports = app;
