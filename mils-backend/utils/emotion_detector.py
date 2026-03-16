import cv2
import numpy as np
from tensorflow.keras.models import load_model
from tensorflow.keras.optimizers import Adam
from utils.labels import emotion_labels

# Load face detection model
face_cascade = cv2.CascadeClassifier(
    "static/haarcascade_frontalface_default.xml"
)

# Fix old 'lr' argument in saved model
def Adam_with_lr_fix(**kwargs):
    if 'lr' in kwargs:
        kwargs['learning_rate'] = kwargs.pop('lr')
    return Adam(**kwargs)

# Load emotion detection model safely with custom_objects
model = load_model("model/emotion_model.hdf5", custom_objects={'Adam': Adam_with_lr_fix}, compile=False)

def detect_emotion(image):
    """
    Detects emotions in the input image using a pre-trained model.
    
    Args:
        image (numpy.ndarray): BGR image (OpenCV format)
    
    Returns:
        list: List of dictionaries containing detected emotions and face boxes.
              Example: [{"emotion": "happy", "box": [x, y, w, h]}, ...]
    """
    # Convert to grayscale for face detection
    gray = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)

    # Detect faces
    faces = face_cascade.detectMultiScale(
        gray,
        scaleFactor=1.3,
        minNeighbors=5
    )

    results = []

    for (x, y, w, h) in faces:
        # Crop the face region
        face = gray[y:y+h, x:x+w]

        # Resize to 48x48 (model input size)
        face = cv2.resize(face, (48, 48))
        face = face / 255.0  # Normalize
        face = np.reshape(face, (1, 48, 48, 1))  # Add batch & channel dimensions

        # Predict emotion
        prediction = model.predict(face, verbose=0)
        emotion = emotion_labels[np.argmax(prediction)]

        # Append result
        results.append({
            "emotion": emotion,
            "box": [int(x), int(y), int(w), int(h)]
        })

    return results