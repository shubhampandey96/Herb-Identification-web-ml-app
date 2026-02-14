# predict.py

import os
import numpy as np
import cv2
from tensorflow.keras.models import load_model

# ✅ Disable GPU (force CPU training/inference)
os.environ["CUDA_VISIBLE_DEVICES"] = "-1"

# ✅ Model path (same as in model.py)
MODEL_PATH = "plant_model.keras"

# ✅ Define categories (must match folder names used in training)
CATEGORIES = ['basil', 'mint', 'neem', 'tulsi', 'hibiscus', 'aloe_vera']

# ✅ Load the trained model
if not os.path.exists(MODEL_PATH):
    raise FileNotFoundError("❌ Trained model not found! Please train the model first (run model.py).")

model = load_model(MODEL_PATH)
print("✅ Model loaded successfully from:", MODEL_PATH)


def predict_plant(image_path):
    """
    Predict plant type from an input image.
    :param image_path: Path to input image
    :return: Predicted label, confidence percentage
    """
    try:
        if not os.path.exists(image_path):
            raise FileNotFoundError(f"Image not found: {image_path}")

        # --- Read and preprocess the image ---
        img = cv2.imread(image_path)
        if img is None:
            raise ValueError("Unable to read image. Check the path or file format.")

        img = cv2.resize(img, (128, 128))      # Must match training image size
        img = img.astype("float32") / 255.0    # Normalize
        img = np.expand_dims(img, axis=0)      # Add batch dimension

        # --- Make prediction ---
        prediction = model.predict(img)
        label_index = np.argmax(prediction)
        confidence = float(np.max(prediction) * 100)
        predicted_label = CATEGORIES[label_index]

        print(f"🌿 Predicted Plant: {predicted_label} ({confidence:.2f}% confidence)")
        return predicted_label, confidence

    except Exception as e:
        print("❌ Error during prediction:", str(e))
        return None, 0.0


# ✅ Example usage (you can change this image path)
if __name__ == "__main__":
    test_image = r"C:\Users\Lenovo\plant_dataset\test\mint\sample1.jpg"  # update this with a valid image
    if os.path.exists(test_image):
        predict_plant(test_image)
    else:
        print("⚠️ Please provide a valid test image path to run prediction.")
