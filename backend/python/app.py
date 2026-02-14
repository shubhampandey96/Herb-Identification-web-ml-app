from flask import Flask, request, jsonify
from flask_cors import CORS
import tensorflow as tf
from tensorflow.keras.preprocessing import image
import numpy as np
import os

app = Flask(__name__)
CORS(app)  # ✅ Allow frontend (React) requests

# --- Load trained model ---
MODEL_PATH = r"C:\Users\Shubham\Desktop\Plant Detection\ml-model\plant_model.keras"
model = tf.keras.models.load_model(MODEL_PATH)

# --- Load labels automatically from dataset directory ---
TRAIN_DIR = r"C:\Users\Shubham\Desktop\Plant Detection\ml-model\dataset_resized\train"
if os.path.exists(TRAIN_DIR):
    class_labels = sorted(os.listdir(TRAIN_DIR))
else:
    class_labels = [
        'Aloevera', 'camphor', 'Eucalyptus', 'Ginger', 'Hibiscus',
        'Jasmine', 'Marigold', 'Mint', 'Neem', 'Onion', 'Raddish',
        'Seethapala', 'Tomato', 'Tulsi', 'Turmeric'
    ]

print("✅ Loaded model successfully")
print("✅ Class labels detected:", class_labels)
print("✅ Model output shape:", model.output_shape)


# --- Prediction Endpoint ---
@app.route('/api/ml/predict', methods=['POST'])
def predict():
    try:
        if 'image' not in request.files:
            return jsonify({'error': 'No image uploaded'}), 400

        file = request.files['image']
        os.makedirs('temp', exist_ok=True)
        file_path = os.path.join('temp', file.filename)
        file.save(file_path)

        # Preprocess image
        img = image.load_img(file_path, target_size=(128, 128))
        img_array = image.img_to_array(img)
        img_array = np.expand_dims(img_array, axis=0) / 255.0

        # Predict
        preds = model.predict(img_array)
        preds = preds[0]
        class_idx = int(np.argmax(preds))
        confidence = float(np.max(preds))

        os.remove(file_path)

        if class_idx >= len(class_labels):
            return jsonify({
                'error': 'Predicted index beyond class label list.',
                'predicted_index': class_idx,
                'available_labels': len(class_labels)
            }), 500

        return jsonify({
            'label': class_labels[class_idx],
            'confidence': round(confidence, 3)
        })

    except Exception as e:
        print("❌ Error during prediction:", str(e))
        return jsonify({'error': str(e)}), 500


if __name__ == '__main__':
    app.run(host='127.0.0.1', port=5001, debug=True)
