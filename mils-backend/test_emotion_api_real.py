import requests
import sys

test_image_path = r'C:\Users\balam\.gemini\antigravity\brain\16c86d1c-9fe9-4db7-a080-0a2717954271\face_test_1772701142677.png'

print(f"Testing with image: {test_image_path}")

# Send request to the server
url = 'http://127.0.0.1:5000/detect-emotion'

try:
    with open(test_image_path, 'rb') as f:
        files = {'image': f}
        response = requests.post(url, files=files)
        
    print(f"Status Code: {response.status_code}")
    if response.status_code == 200:
        print(f"Response: {response.json()}")
    else:
        print(f"Response (Text): {response.text}")
except Exception as e:
    print(f"Error: {e}")
