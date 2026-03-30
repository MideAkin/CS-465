const express = require('express');
const router = express.Router();
const ctrlMain = require('../controllers/travlr');

router.get('/', ctrlMain.home);
router.get('/travel', ctrlMain.travel);

module.exports = router;