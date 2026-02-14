const express = require('express');
const router = express.Router();
const upload = require('../middleware/upload'); // Handles image uploads
const { classifyHerb } = require('../controllers/mlController'); // ML logic
const { protect } = require('../middleware/authMiddleware'); // Auth middleware

// POST /api/ml/predict
// Protected route: only authenticated users can access
// Expects form-data with single field: "image"
router.post('/predict', protect, upload.single('image'), classifyHerb);

module.exports = router;
