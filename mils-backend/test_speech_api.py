import requests
import wave
import struct
import os

filename = 'test_audio.wav'

with wave.open(filename, 'w') as w:
    w.setnchannels(1)
    w.setsampwidth(2)
    w.setframerate(44100)
    # 1 second of silence
    for _ in range(44100):
        w.writeframesraw(struct.pack('<h', 0))

URL = 'http://127.0.0.1:5000/analyze-speech'

try:
    with open(filename, 'rb') as f:
        files = {'audio': f}
        response = requests.post(URL, files=files)
        
    print(f'Status Code: {response.status_code}')
    print(f'Response Data: {response.json()}')
except Exception as e:
    print(f'Error: {e}')
finally:
    if os.path.exists(filename):
        os.remove(filename)

