const fs = require('fs');
const path = require('path');

const tripsFilePath = path.join(__dirname, '../../data/trips.json');

const readTrips = () => {
  try {
    const data = fs.readFileSync(tripsFilePath, 'utf8');
    return JSON.parse(data);
  } catch (err) {
    return [];
  }
};

const writeTrips = (trips) => {
  fs.writeFileSync(tripsFilePath, JSON.stringify(trips, null, 2));
};

const tripsList = (req, res) => {
  try {
    const trips = readTrips();
    res.status(200).json(trips);
  } catch (err) {
    res.status(500).json({ message: 'Error retrieving trips', error: err.message });
  }
};

const tripsFindCode = (req, res) => {
  try {
    const trips = readTrips();
    const trip = trips.find(t => t.code === req.params.tripCode);

    if (!trip) {
      return res.status(404).json({ message: 'Trip not found' });
    }

    res.status(200).json(trip);
  } catch (err) {
    res.status(500).json({ message: 'Error retrieving trip', error: err.message });
  }
};

const tripsAddTrip = (req, res) => {
  try {
    const trips = readTrips();

    const newTrip = {
      code: req.body.code,
      name: req.body.name,
      length: req.body.length,
      start: req.body.start,
      resort: req.body.resort,
      perPerson: req.body.perPerson,
      image: req.body.image,
      description: req.body.description
    };

    trips.push(newTrip);
    writeTrips(trips);

    res.status(201).json(newTrip);
  } catch (err) {
    res.status(400).json({ message: 'Error adding trip', error: err.message });
  }
};

const tripsUpdateTrip = (req, res) => {
  try {
    const trips = readTrips();
    const index = trips.findIndex(t => t.code === req.params.tripCode);

    if (index === -1) {
      return res.status(404).json({ message: 'Trip not found' });
    }

    trips[index] = {
      code: req.body.code,
      name: req.body.name,
      length: req.body.length,
      start: req.body.start,
      resort: req.body.resort,
      perPerson: req.body.perPerson,
      image: req.body.image,
      description: req.body.description
    };

    writeTrips(trips);
    res.status(200).json(trips[index]);
  } catch (err) {
    res.status(400).json({ message: 'Error updating trip', error: err.message });
  }
};

const tripsDeleteTrip = (req, res) => {
  try {
    const trips = readTrips();
    const index = trips.findIndex(t => t.code === req.params.tripCode);

    if (index === -1) {
      return res.status(404).json({ message: 'Trip not found' });
    }

    const deletedTrip = trips.splice(index, 1);
    writeTrips(trips);

    res.status(200).json({ message: 'Trip deleted successfully', deletedTrip });
  } catch (err) {
    res.status(500).json({ message: 'Error deleting trip', error: err.message });
  }
};

module.exports = {
  tripsList,
  tripsFindCode,
  tripsAddTrip,
  tripsUpdateTrip,
  tripsDeleteTrip
};
