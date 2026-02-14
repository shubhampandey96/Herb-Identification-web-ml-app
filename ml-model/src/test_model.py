import sys
import os
import tensorflow as tf
from tensorflow.keras.preprocessing import image
import numpy as np

# --- Model and dataset paths ---
MODEL_PATH = r"C:\Users\Shubham\Desktop\Plant Detection\ml-model\plant_model.keras"
DATASET_PATH = r"C:\Users\Shubham\Desktop\Plant Detection\ml-model\dataset_resized\val"

# --- Get input arguments from terminal ---
if len(sys.argv) != 3:
    print("Usage: python test_model.py <PlantFolderName> <ImageFileName>")
    sys.exit(1)

plant_folder = sys.argv[1]
image_file = sys.argv[2]

TEST_IMAGE_PATH = os.path.join(DATASET_PATH, plant_folder, image_file)

if not os.path.exists(TEST_IMAGE_PATH):
    print(f"❌ Image not found at: {TEST_IMAGE_PATH}")
    sys.exit(1)

print("🔍 Loading model...")
model = tf.keras.models.load_model(MODEL_PATH)
print(f"✅ Model loaded successfully from: {MODEL_PATH}")

# --- Preprocess the test image ---
img = image.load_img(TEST_IMAGE_PATH, target_size=(128, 128))
img_array = image.img_to_array(img)
img_array = np.expand_dims(img_array, axis=0) / 255.0

# --- Predict ---
predictions = model.predict(img_array)
predicted_class_index = np.argmax(predictions)
confidence = np.max(predictions)

# --- Class labels (load from your training data generator if needed) ---
class_labels = sorted(os.listdir(os.path.join(DATASET_PATH, plant_folder, "..", "..", "train"))) if os.path.exists(os.path.join(DATASET_PATH, "..", "train")) else None
if not class_labels:
    class_labels = sorted(os.listdir(os.path.join(DATASET_PATH, plant_folder, "..")))  # fallback

predicted_class = class_labels[predicted_class_index] if predicted_class_index < len(class_labels) else "Unknown"

print(f"\n🌿 Prediction: {predicted_class} (Confidence: {confidence:.2f})")
print(f"🖼️ Tested Image: {TEST_IMAGE_PATH}")
