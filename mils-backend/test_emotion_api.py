import requests
import cv2
import numpy as np
import os

# Create a dummy image
img = np.zeros((100, 100, 3), dtype=np.uint8)
cv2.rectangle(img, (20, 20), (80, 80), (0, 255, 0), -1)

# Save dummy image
test_image_path = 'test_image.jpg'
cv2.imwrite(test_image_path, img)

# Send request to the server
url = 'http://127.0.0.1:5000/detect-emotion'

try:
    with open(test_image_path, 'rb') as f:
        files = {'image': f}
        response = requests.post(url, files=files)
        
    print(f"Status Code: {response.status_code}")
    print(f"Response: {response.json()}")
except Exception as e:
    print(f"Error: {e}")
finally:
    # Clean up
    if os.path.exists(test_image_path):
        os.remove(test_image_path)
