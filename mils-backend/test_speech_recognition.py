import requests
import os

def test_speech_api():
    # URL of the speech analysis endpoint
    url = 'http://127.0.0.1:5000/analyze-speech'

    # Create a dummy audio file or use an existing one
    # For a real test, you'd want a real .wav file.
    # We will simulate a simple text file renamed purely to see if the endpoint handles errors gracefully
    # or you can provide a valid WAV file later.
    test_audio_path = 'test_audio.wav'
    
    if not os.path.exists(test_audio_path):
        with open(test_audio_path, 'wb') as f:
            f.write(b"dummy audio content")

    try:
        with open(test_audio_path, 'rb') as f:
            files = {'audio': f}
            print(f"Sending POST request to {url}...")
            response = requests.post(url, files=files)
            
        print(f"Status Code: {response.status_code}")
        try:
            print(f"Response: {response.json()}")
        except Exception:
            print(f"Raw Response: {response.text}")
    except Exception as e:
        print(f"Error: {e}")
    finally:
        # Clean up
        if os.path.exists(test_audio_path) and os.path.getsize(test_audio_path) < 100:
            # only delete if we created the dummy file
            os.remove(test_audio_path)

if __name__ == '__main__':
    test_speech_api()
