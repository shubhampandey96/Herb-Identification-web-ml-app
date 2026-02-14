const sendToPython = require('../utils/sendToPython');
const Herb = require('../models/Herb');

exports.classifyHerb = async (req, res) => {
  try {
    const imagePath = req.file.path;
    const { label } = await sendToPython(imagePath);

    const herb = await Herb.findOne({
      $or: [
        { scientificName: new RegExp(label, 'i') },
        { localNames: { $regex: label, $options: 'i' } },
      ],
    });

    if (!herb) return res.status(404).json({ error: 'Herb not found' });
    res.json({ prediction: label, herb });
  } catch (err) {
    res.status(500).json({ error: 'Prediction failed' });
  }
};
