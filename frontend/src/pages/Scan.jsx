import React, { useState } from "react";
import axios from "axios";
import CameraCapture from "../components/CameraCapture";

const Scan = () => {
  const [uploadedImage, setUploadedImage] = useState(null);
  const [fileData, setFileData] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  // Handle image upload
  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      setUploadedImage(URL.createObjectURL(file));
      setFileData(file);
      setResult(null);
    }
  };

  // Send image to backend for prediction
  const handlePredict = async () => {
    if (!fileData) {
      alert("Please upload an image first!");
      return;
    }

    const formData = new FormData();
    formData.append("image", fileData);

    setLoading(true);
    try {
      const token = localStorage.getItem("token"); // optional auth

      const res = await axios.post(
        "http://127.0.0.1:5001/api/ml/predict", // ✅ matches Flask
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
            ...(token && { Authorization: `Bearer ${token}` }),
          },
        }
      );

      setResult(res.data);
    } catch (error) {
      console.error("Prediction Error:", error);
      alert(
        error.response?.data?.message ||
          "Error connecting to backend or ML model."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 flex flex-col items-center space-y-6">
      <h2 className="text-xl font-bold">🌿 Scan a Herb</h2>

      {/* Image / Camera */}
      <div className="border rounded-lg p-2">
        {uploadedImage ? (
          <img
            src={uploadedImage}
            alt="Uploaded Herb"
            className="max-w-xs max-h-72 rounded-lg"
          />
        ) : (
          <CameraCapture />
        )}
      </div>

      {/* Buttons */}
      <div className="flex space-x-3">
        <label className="bg-green-500 text-white px-4 py-2 rounded-lg shadow-md cursor-pointer">
          Upload
          <input
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            className="hidden"
          />
        </label>

        {uploadedImage && (
          <>
            <button
              onClick={handlePredict}
              className="bg-blue-500 text-white px-4 py-2 rounded-lg shadow-md"
              disabled={loading}
            >
              {loading ? "Analyzing..." : "Predict"}
            </button>

            <button
              onClick={() => {
                setUploadedImage(null);
                setFileData(null);
                setResult(null);
              }}
              className="bg-red-500 text-white px-4 py-2 rounded-lg shadow-md"
            >
              Reset
            </button>
          </>
        )}
      </div>

      {/* ✅ Updated Prediction Result Section */}
      {result && (
        <div className="mt-6 p-4 border border-green-400 rounded-lg bg-green-900/40 text-center w-80 text-green-100 shadow-lg">
          <h3 className="text-lg font-semibold text-green-300 flex justify-center items-center gap-2">
            ✅ Prediction Result
          </h3>
          <p className="mt-2">
            <strong className="text-green-200">Label:</strong> {result.label}
          </p>
          <p>
            <strong className="text-green-200">Confidence:</strong>{" "}
            {(result.confidence * 100).toFixed(2)}%
          </p>
        </div>
      )}
    </div>
  );
};

export default Scan;
