require('./app_api/models/db');

const express = require('express');
const path = require('path');
const hbs = require('hbs');
const mongoose = require('mongoose');

const app = express();

const viewRoutes = require('./app_server/routes/index');
const Trip = mongoose.model('Trip');

app.set('views', path.join(__dirname, 'app_server', 'views'));
app.set('view engine', 'hbs');

hbs.registerPartials(path.join(__dirname, 'app_server', 'views', 'partials'));

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, 'public')));

app.get('/api/test', (req, res) => {
  res.json({ message: 'API is working' });
});

app.get('/api/trips', async (req, res) => {
  try {
    const trips = await Trip.find();
    res.status(200).json(trips);
  } catch (err) {
    res.status(500).json(err);
  }
});

app.use('/', viewRoutes);

const port = 3000;

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});