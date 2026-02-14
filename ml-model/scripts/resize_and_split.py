import os
import random
from PIL import Image

# ✅ Use relative paths based on current script location
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
PROJECT_ROOT = os.path.dirname(BASE_DIR)

DATASET_DIR = os.path.join(PROJECT_ROOT, "dataset", "all")
OUTPUT_DIR = os.path.join(PROJECT_ROOT, "dataset_resized")

IMG_SIZE = (128, 128)
VAL_SPLIT = 0.2  # 20% for validation

def resize_and_save(img_path, save_path):
    try:
        img = Image.open(img_path).convert("RGB")
        img = img.resize(IMG_SIZE)
        img.save(save_path)
    except Exception as e:
        print(f"⚠️ Could not process {img_path}: {e}")

def resize_and_split():
    if not os.path.exists(OUTPUT_DIR):
        os.makedirs(os.path.join(OUTPUT_DIR, "train"), exist_ok=True)
        os.makedirs(os.path.join(OUTPUT_DIR, "val"), exist_ok=True)

    for class_name in os.listdir(DATASET_DIR):
        class_path = os.path.join(DATASET_DIR, class_name)
        if not os.path.isdir(class_path):
            continue

        images = os.listdir(class_path)
        random.shuffle(images)

        split_idx = int(len(images) * (1 - VAL_SPLIT))
        train_images = images[:split_idx]
        val_images = images[split_idx:]

        # Create train/val class folders
        train_dir = os.path.join(OUTPUT_DIR, "train", class_name)
        val_dir = os.path.join(OUTPUT_DIR, "val", class_name)
        os.makedirs(train_dir, exist_ok=True)
        os.makedirs(val_dir, exist_ok=True)

        # Save train images
        for img_name in train_images:
            img_path = os.path.join(class_path, img_name)
            save_path = os.path.join(train_dir, img_name)
            resize_and_save(img_path, save_path)

        # Save validation images
        for img_name in val_images:
            img_path = os.path.join(class_path, img_name)
            save_path = os.path.join(val_dir, img_name)
            resize_and_save(img_path, save_path)

    print("✅ Dataset resized and split into train/val successfully!")

if __name__ == "__main__":
    resize_and_split()
