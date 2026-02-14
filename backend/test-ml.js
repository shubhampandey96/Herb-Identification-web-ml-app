const sendToPython = require('./utils/sendToPython');
const path = require('path');

(async () => {
  try {
    // 🔹 Point to your existing image inside uploads/
    const imagePath = path.join(__dirname, 'uploads', '20190822_173627.jpg');

    console.log('🧠 Sending image to Python ML model...');
    const response = await sendToPython(imagePath);

    console.log('✅ Response from ML model:', response);
  } catch (err) {
    console.error('❌ Error connecting to Python server:', err.message);
  }
})();
