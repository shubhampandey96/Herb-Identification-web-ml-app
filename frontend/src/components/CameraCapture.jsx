import { useRef, useState, useEffect, useContext } from "react";
import { AuthContext } from "../context/AuthContext";

const CameraCapture = () => {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [imageData, setImageData] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [facingMode, setFacingMode] = useState("environment"); // "user" or "environment"
  const { token } = useContext(AuthContext);

  // ✅ Your backend ML endpoint (change if your backend URL differs)
  const API_URL = "http://localhost:5000/api/ml/classify"; 

  // Start camera whenever facingMode changes
  useEffect(() => {
    const startCamera = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode },
        });
        if (videoRef.current) videoRef.current.srcObject = stream;
      } catch (err) {
        console.error("Camera access denied:", err);
        setError("Camera access denied. Please allow camera permissions.");
      }
    };
    startCamera();

    // Cleanup when unmounted or camera switched
    return () => {
      if (videoRef.current?.srcObject) {
        videoRef.current.srcObject.getTracks().forEach((track) => track.stop());
      }
    };
  }, [facingMode]);

  // Capture image
  const captureImage = () => {
    const canvas = canvasRef.current;
    const video = videoRef.current;
    if (!video || !canvas) return;

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext("2d");
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    const dataURL = canvas.toDataURL("image/jpeg");
    setImageData(dataURL);
    setResult(null);
  };

  // ✅ Upload image to backend + ML model
  const uploadImage = async () => {
    if (!imageData) return;
    try {
      setLoading(true);
      setError(null);

      const blob = await (await fetch(imageData)).blob();
      const formData = new FormData();
      formData.append("image", blob, "capture.jpg");

      const res = await fetch(API_URL, {
        method: "POST",
        headers: {
          // ✅ Include token only if available
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: formData,
      });

      if (!res.ok) throw new Error("Failed to classify image");
      const data = await res.json();

      // ✅ Handle backend response format consistently
      setResult({
        prediction: data.prediction || data.label || "Unknown Herb",
        herb: data.herb || null,
      });
    } catch (err) {
      console.error("Upload failed:", err);
      setError("Failed to classify image. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Toggle camera
  const switchCamera = () => {
    setFacingMode((prev) => (prev === "user" ? "environment" : "user"));
  };

  return (
    <div className="space-y-4">
      <video
        ref={videoRef}
        autoPlay
        playsInline
        className="rounded shadow w-full max-w-md mx-auto"
      />
      <canvas ref={canvasRef} className="hidden" />

      <div className="flex justify-center gap-4">
        <button
          onClick={captureImage}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          📸 Capture
        </button>

        {imageData && (
          <button
            onClick={uploadImage}
            disabled={loading}
            className={`px-4 py-2 rounded text-white ${
              loading
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-green-600 hover:bg-green-700"
            }`}
          >
            {loading ? "⏳ Processing..." : "🚀 Classify"}
          </button>
        )}

        <button
          onClick={switchCamera}
          className="bg-purple-600 text-white px-4 py-2 rounded"
        >
          🔄 Switch Camera
        </button>
      </div>

      {error && <p className="text-red-600 text-center mt-2">{error}</p>}

      {imageData && (
        <div className="text-center">
          <h3 className="font-semibold mt-4">Captured Image:</h3>
          <img
            src={imageData}
            alt="Captured"
            className="mx-auto rounded shadow max-w-xs"
          />
        </div>
      )}

      {result && (
        <div className="mt-6 p-4 border rounded shadow bg-gray-50">
          <h2 className="text-xl font-bold text-green-700">
            🌿 Prediction: {result.prediction}
          </h2>

          {result.herb && (
            <div className="mt-2 text-left">
              <p>
                <strong>Scientific Name:</strong> {result.herb.scientificName}
              </p>
              {result.herb.localNames && (
                <p>
                  <strong>Local Names:</strong>{" "}
                  {result.herb.localNames.join(", ")}
                </p>
              )}
              {result.herb.benefits && (
                <p>
                  <strong>Benefits:</strong>{" "}
                  {result.herb.benefits.join(", ")}
                </p>
              )}
              {result.herb.usage && (
                <p>
                  <strong>Usage:</strong> {result.herb.usage}
                </p>
              )}
              {result.herb.precautions && (
                <p>
                  <strong>Precautions:</strong> {result.herb.precautions}
                </p>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default CameraCapture;
