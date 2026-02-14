import os
import tensorflow as tf
from tensorflow.keras.callbacks import EarlyStopping, ModelCheckpoint
from src.data_loader import get_data_generators
from src import model as cnn_model  # ✅ changed

# ✅ Use only CPU
tf.config.set_visible_devices([], 'GPU')
print("✅ TensorFlow is using CPU only for training.\n")

# ✅ Load train and validation data
train_gen, val_gen = get_data_generators()

# ✅ Build model
num_classes = len(train_gen.class_indices)
model = cnn_model.model  # ✅ changed

# ✅ Compile model
model.compile(optimizer='adam', loss='categorical_crossentropy', metrics=['accuracy'])

# ✅ Define callbacks
os.makedirs("models", exist_ok=True)
checkpoint = ModelCheckpoint("models/plant_cnn_model.h5", monitor='val_accuracy', save_best_only=True, verbose=1)
early_stop = EarlyStopping(monitor='val_loss', patience=5, restore_best_weights=True, verbose=1)

# ✅ Train the model
print("🌿 Starting training on CPU...\n")
history = model.fit(train_gen, validation_data=val_gen, epochs=25, callbacks=[checkpoint, early_stop], verbose=1)

# ✅ Save the final trained model
model.save("models/plant_cnn_model.h5")
print("\n🎉 Training complete! Model saved at: models/plant_cnn_model.h5")
