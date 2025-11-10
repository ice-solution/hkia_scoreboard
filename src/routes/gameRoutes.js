const express = require('express');
const { gameStart, gameEnd } = require('../controllers/gameController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/gamestart', authMiddleware, gameStart);
router.post('/gameend', authMiddleware, gameEnd);

module.exports = router;

