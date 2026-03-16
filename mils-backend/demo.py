import os
import traceback
from dotenv import load_dotenv
import google.generativeai as genai

load_dotenv()
api_key = os.getenv("GEMINI_API_KEY")

try:
    genai.configure(api_key=api_key)
    model = genai.GenerativeModel('gemini-2.5-flash')
    print("Testing connection...")
    response = model.generate_content('test')
    print("Success:", response.text)
except Exception as e:
    print("FAILED TO CONNECT:")
    print(traceback.format_exc())
