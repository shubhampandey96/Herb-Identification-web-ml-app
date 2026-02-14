# api/api.py
import os
from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import numpy as np
from PIL import Image
import tensorflow as tf
from ..scripts.utils import preprocess_image_pil, load_class_names

app = FastAPI(title="Herb ML API")

# Allow CORS (adjust origins in production)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

BASE_DIR = os.path.join(os.path.dirname(__file__), "..")
MODELS_DIR = os.path.join(BASE_DIR, "models")
MODEL_PATH = os.path.join(MODELS_DIR, "plant_cnn_model.h5")
LABELS_PATH = os.path.join(MODELS_DIR, "class_names.txt")

if not os.path.exists(MODEL_PATH) or not os.path.exists(LABELS_PATH):
    raise RuntimeError("Model or labels not found. Train model or place files in models/")

model = tf.keras.models.load_model(MODEL_PATH)
class_names = load_class_names(LABELS_PATH)

@app.get("/")
def root():
    return {"status": "ok", "models_loaded": len(class_names)}

@app.post("/predict")
async def predict(file: UploadFile = File(...)):
    try:
        contents = await file.read()
        img = Image.open(io.BytesIO(contents)).convert("RGB")
    except Exception as e:
        raise HTTPException(status_code=400, detail="Invalid image file") from e

    arr = preprocess_image_pil(img, target_size=(128,128))
    preds = model.predict(arr)
    idx = int(np.argmax(preds[0]))
    confidence = float(preds[0][idx])
    return {"predicted_plant": class_names[idx], "confidence": confidence}
