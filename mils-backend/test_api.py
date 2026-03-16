import requests
import sys

URL = "http://127.0.0.1:5000/detect-emotion"
IMAGE_PATH = "test.jpg"

try:
    with open(IMAGE_PATH, 'rb') as img:
        files = {'image': img}
        response = requests.post(URL, files=files)
        
    print(f"Status Code: {response.status_code}")
    print(f"Response Body: {response.json()}")
except Exception as e:
    print(f"Error occurred: {e}")
    sys.exit(1)
