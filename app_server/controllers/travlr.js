const fs = require('fs');
const path = require('path');

const travel = (req, res) => {
    const tripsPath = path.join(__dirname, '..', '..', 'data', 'trips.json');
    const tripsData = fs.readFileSync(tripsPath, 'utf8');
    const trips = JSON.parse(tripsData);

    res.render('travel', {
        title: 'Travlr Getaways',
        trips: trips
    });
};

module.exports = {
    travel
};