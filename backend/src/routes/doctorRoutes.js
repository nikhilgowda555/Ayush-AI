const express = require('express');
const router = express.Router();
const { getPendingQueue, verifyDraft } = require('../controllers/doctorController');
const { protect } = require('../middleware/authMiddleware');

router.get('/queue', protect(['doctor']), getPendingQueue);
router.post('/verify', protect(['doctor']), verifyDraft);

module.exports = router;
