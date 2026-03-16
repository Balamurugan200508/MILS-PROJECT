import json
import urllib.request
import urllib.error

url = 'http://127.0.0.1:5000/chat'
data = {
    "message": "What is my task for today? And what do I have on day 14?",
    "context": {
        "events": {
            "8": [{"type": "work", "title": "Sprint Planning"}, {"type": "ai", "title": "Deep Work Block"}],
            "12": [{"type": "personal", "title": "Gym Session"}],
            "14": [{"type": "work", "title": "Client Meeting"}, {"type": "alert", "title": "Conflict"}]
        }
    }
}

req = urllib.request.Request(url, data=json.dumps(data).encode('utf-8'), headers={'Content-Type': 'application/json'})
try:
    with urllib.request.urlopen(req) as response:
        print(response.read().decode('utf-8'))
except urllib.error.URLError as e:
    print(f"Error: {e}")
