from flask import Flask, request, jsonify
from flask_cors import CORS
import cv2
import numpy as np
from utils.emotion_detector import detect_emotion
from utils.speech_analyzer import analyze_audio
import os
import tempfile
app = Flask(__name__)
CORS(app)

@app.route("/")
def home():
    return "MILS Emotion Detection API Running"

@app.route("/detect-emotion", methods=["POST"])
def detect():
    file = request.files["image"]
    image = cv2.imdecode(
        np.frombuffer(file.read(), np.uint8),
        cv2.IMREAD_COLOR
    )
    results = detect_emotion(image)
    return jsonify(results)

# Global state for motion detection
previous_frame = None

@app.route("/analyze-motion", methods=["POST"])
def analyze_motion():
    global previous_frame
    
    file = request.files["image"]
    image = cv2.imdecode(
        np.frombuffer(file.read(), np.uint8),
        cv2.IMREAD_COLOR
    )
    
    gray = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)
    gray = cv2.GaussianBlur(gray, (21, 21), 0)
    
    if previous_frame is None:
        previous_frame = gray
        return jsonify({"motion_score": 0.0, "status": "Focused & Still"})
        
    # Calculate absolute difference
    frame_diff = cv2.absdiff(previous_frame, gray)
    thresh = cv2.threshold(frame_diff, 25, 255, cv2.THRESH_BINARY)[1]
    
    # Calculate score based on percentage of changed pixels
    changed_pixels = np.sum(thresh) / 255
    total_pixels = gray.shape[0] * gray.shape[1]
    motion_percentage = (changed_pixels / total_pixels) * 100
    
    # Update previous frame
    previous_frame = gray
    
    # Classify motion
    if motion_percentage > 5.0:
        status = "High Activity"
    elif motion_percentage > 1.0:
        status = "Slight Movement"
    else:
        status = "Focused & Still"
        
    return jsonify({
        "motion_score": round(motion_percentage, 2),
        "status": status
    })

@app.route("/analyze-speech", methods=["POST"])
def check_speech():
    if "audio" not in request.files:
         return jsonify({"error": "No audio file provided"}), 400
         
    audio_file = request.files["audio"]
    
    # Save temporarily to let speech_recognition read it
    temp_dir = tempfile.gettempdir()
    temp_path = os.path.join(temp_dir, "temp_audio.wav")
    audio_file.save(temp_path)
    
    try:
        # Analyze the saved audio file
        result = analyze_audio(temp_path)
    finally:
        # Clean up
        if os.path.exists(temp_path):
             os.remove(temp_path)
             
    return jsonify(result)

@app.route("/analyze-speech", methods=["POST"])
def analyze_speech():
    if "audio" not in request.files:
        return jsonify({"error": "No audio file provided"}), 400
    
    file = request.files["audio"]
    if file.filename == "":
        return jsonify({"error": "Empty filename"}), 400
        
    temp_dir = tempfile.gettempdir()
    temp_path = os.path.join(temp_dir, "temp_audio_" + file.filename)
    file.save(temp_path)
    
    try:
        results = analyze_audio(temp_path)
    finally:
        if os.path.exists(temp_path):
            try:
                os.remove(temp_path)
            except Exception:
                pass
            
    return jsonify(results)

if __name__ == "__main__":
    app.run(debug=True)
