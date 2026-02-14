const express = require('express');
const router = express.Router();
const { createHerb, getHerbs, searchHerbs } = require('../controllers/herbController');
const { classifyHerb } = require('../controllers/mlController'); // ML prediction controller
const { protect } = require('../middleware/authMiddleware');
const upload = require('../middleware/upload'); // For handling image uploads

// Existing herb routes
router.get('/', getHerbs);
router.post('/search', searchHerbs);
router.post('/', protect, createHerb);

// NEW: Predict route for ML model
// Protected route (requires auth) and handles image upload
router.post('/predict', protect, upload.single('image'), classifyHerb);

module.exports = router;
