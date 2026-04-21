const express = require('express');
const router = express.Router();

const ctrlTrips = require('../controllers/trips');
const ctrlAuth = require('../controllers/authentication');

// auth routes
router.post('/register', ctrlAuth.register);
router.post('/login', ctrlAuth.login);

// trip routes
router.get('/trips', ctrlTrips.tripsList);
router.get('/trips/:tripCode', ctrlTrips.tripsFindCode);
router.post('/trips', ctrlTrips.tripsAddTrip);
router.put('/trips/:tripCode', ctrlTrips.tripsUpdateTrip);
router.delete('/trips/:tripCode', ctrlTrips.tripsDeleteTrip);

module.exports = router;