const express = require('express');
const { getScoreboard } = require('../controllers/scoreboardController');

const router = express.Router();

router.get('/scoreboard', getScoreboard);

module.exports = router;

