require('./app_api/models/db');

const express = require('express');
const path = require('path');
const hbs = require('hbs');

const app = express();

const apiRoutes = require('./app_api/routes/index');
const viewRoutes = require('./app_server/routes/index');

app.set('views', path.join(__dirname, 'app_server', 'views'));
app.set('view engine', 'hbs');

hbs.registerPartials(path.join(__dirname, 'app_server', 'views', 'partials'));

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, 'public')));

app.use('/api', apiRoutes);
app.use('/', viewRoutes);

const port = 3000;

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});