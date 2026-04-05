const express = require('express');
const router = express.Router();
const { createChatQuery, getUserHistory } = require('../controllers/chatController');
const { protect } = require('../middleware/authMiddleware');

router.post('/', protect(['patient']), createChatQuery);
router.get('/history', protect(['patient']), getUserHistory);

module.exports = router;
