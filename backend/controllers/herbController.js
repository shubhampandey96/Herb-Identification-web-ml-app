const Herb = require('../models/Herb');

// Create a new herb
exports.createHerb = async (req, res) => {
  try {
    const herb = await Herb.create(req.body);
    res.status(201).json(herb);
  } catch (error) {
    console.error('Error creating herb:', error);
    res.status(500).json({ message: 'Error creating herb' });
  }
};

// Get all herbs
exports.getHerbs = async (req, res) => {
  try {
    const herbs = await Herb.find();
    res.json(herbs);
  } catch (error) {
    console.error('Error fetching herbs:', error);
    res.status(500).json({ message: 'Error fetching herbs' });
  }
};

// Search herbs by query string
exports.searchHerbs = async (req, res) => {
  const { q } = req.query;

  // ✅ Validate query
  if (!q || typeof q !== 'string' || q.trim() === '') {
    return res.status(400).json({ message: 'Invalid or missing search query' });
  }

  try {
    const herbs = await Herb.find({
      $or: [
        { scientificName: { $regex: q, $options: 'i' } },
        { localNames: { $regex: q, $options: 'i' } },
        { benefits: { $regex: q, $options: 'i' } },
      ],
    });

    res.json(herbs);
  } catch (error) {
    console.error('Search error:', error);
    res.status(500).json({ message: 'Server error during herb search' });
  }
};
