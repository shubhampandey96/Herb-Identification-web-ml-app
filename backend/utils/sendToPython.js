const axios = require('axios');
const fs = require('fs');
const FormData = require('form-data');

const sendToPython = async (imagePath) => {
  const form = new FormData();
  form.append('image', fs.createReadStream(imagePath));

  const response = await axios.post('http://localhost:5001/predict', form, {
    headers: form.getHeaders(),
  });

  return response.data; // { label: 'Tulsi' }
};

module.exports = sendToPython;

