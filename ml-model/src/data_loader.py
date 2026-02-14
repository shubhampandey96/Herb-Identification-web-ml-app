# data_loader.py

import os
from tensorflow.keras.preprocessing.image import ImageDataGenerator

# ✅ Dynamically set dataset paths based on your project structure
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DATASET_DIR = os.path.join(BASE_DIR, "..", "dataset_resized")

TRAIN_DIR = os.path.join(DATASET_DIR, "train")
VAL_DIR = os.path.join(DATASET_DIR, "val")

# ✅ Image and batch configuration (must match model.py)
IMG_SIZE = (128, 128)
BATCH_SIZE = 32

def get_data_generators():
    """
    Create and return train and validation data generators
    for the plant identification model.
    """

    # --- Check folder existence ---
    if not os.path.exists(TRAIN_DIR):
        raise FileNotFoundError(f"❌ Training folder not found: {TRAIN_DIR}")
    if not os.path.exists(VAL_DIR):
        raise FileNotFoundError(f"❌ Validation folder not found: {VAL_DIR}")

    # --- Data augmentation for training ---
    train_datagen = ImageDataGenerator(
        rescale=1.0 / 255,       # Normalize pixel values
        rotation_range=25,       # Random rotations
        zoom_range=0.2,          # Random zooms
        shear_range=0.2,         # Shear transformations
        horizontal_flip=True     # Random horizontal flips
    )

    # --- Validation generator (no augmentation) ---
    val_datagen = ImageDataGenerator(rescale=1.0 / 255)

    # --- Create training generator ---
    train_generator = train_datagen.flow_from_directory(
        TRAIN_DIR,
        target_size=IMG_SIZE,
        batch_size=BATCH_SIZE,
        class_mode="categorical",
        shuffle=True
    )

    # --- Create validation generator ---
    val_generator = val_datagen.flow_from_directory(
        VAL_DIR,
        target_size=IMG_SIZE,
        batch_size=BATCH_SIZE,
        class_mode="categorical",
        shuffle=False
    )

    print("\n✅ Data generators created successfully!")
    print(f"📂 Training samples: {train_generator.samples}")
    print(f"📂 Validation samples: {val_generator.samples}")
    print(f"🌿 Classes detected: {train_generator.class_indices}")

    return train_generator, val_generator


# --- Run a quick test if this file is executed directly ---
if __name__ == "__main__":
    train_gen, val_gen = get_data_generators()
