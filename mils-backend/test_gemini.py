import os
from dotenv import load_dotenv
import google.generativeai as genai

load_dotenv()
genai.configure(api_key=os.getenv('GEMINI_API_KEY'))
try:
    models = genai.list_models()
    with open("gemini_models.txt", "w") as f:
        for m in models:
            if 'generateContent' in m.supported_generation_methods:
                f.write(m.name + "\n")
except Exception as e:
    import traceback
    with open("gemini_models.txt", "w") as f:
        f.write(traceback.format_exc())
