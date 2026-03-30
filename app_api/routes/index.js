const express = require('express');
const router = express.Router();

console.log('API routes file loaded');

router.get('/trips', (req, res) => {
  console.log('Trips route hit');
  res.json({ message: 'Trips route is working' });
});

module.exports = router;