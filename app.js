require('./app_api/models/db');

const express = require('express');
const path = require('path');
const hbs = require('hbs');

const app = express();

// Routes
const apiRoutes = require('./app_api/routes/index');
const viewRoutes = require('./app_server/routes/index');

// View engine setup
app.set('views', path.join(__dirname, 'app_server', 'views'));
app.set('view engine', 'hbs');

hbs.registerPartials(path.join(__dirname, 'app_server', 'views', 'partials'));

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, 'public')));

// ✅ CORS (THIS IS WHAT MODULE 6 NEEDS)
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE');
  next();
});

// Routes
app.use('/api', apiRoutes);
app.use('/', viewRoutes);

// Server
const port = 3000;

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});