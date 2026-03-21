const express = require('express');
const path = require('path');
const fs = require('fs');
const hbs = require('hbs');

const routes = require('./app_server/routes/index');

const app = express();

app.set('views', path.join(__dirname, 'app_server', 'views'));
app.set('view engine', 'hbs');

// Load shared header/footer fragments once
app.locals.header = fs.readFileSync(
  path.join(__dirname, 'app_server', 'views', 'partials', 'header.hbs'),
  'utf8'
);

app.locals.footer = fs.readFileSync(
  path.join(__dirname, 'app_server', 'views', 'partials', 'footer.hbs'),
  'utf8'
);

app.use(express.static(path.join(__dirname, 'public')));
app.use('/', routes);

const port = 3000;

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});