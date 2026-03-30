const fs = require('fs');
const path = require('path');

const tripsPath = path.join(__dirname, '..', '..', 'data', 'trips.json');

const readTrips = () => {
  const data = fs.readFileSync(tripsPath, 'utf8');
  return JSON.parse(data);
};

const home = (req, res) => {
  res.render('travel', {
    title: 'Travlr Getaways',
    trips: readTrips()
  });
};

const travel = (req, res) => {
  res.render('travel', {
    title: 'Travel',
    trips: readTrips()
  });
};

module.exports = {
  home,
  travel
};