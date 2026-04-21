const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');

require('./app_api/models/db');
const Trip = mongoose.model('trips');

const tripsPath = path.join(__dirname, 'data', 'trips.json');

const seedDB = async () => {
  try {
    const data = fs.readFileSync(tripsPath, 'utf8');
    const trips = JSON.parse(data);

    await Trip.deleteMany({});
    await Trip.insertMany(trips);

    console.log('Database successfully seeded');
    mongoose.connection.close();
  } catch (err) {
    console.log('Error seeding database:', err);
    mongoose.connection.close();
  }
};

seedDB();