import os
from dotenv import load_dotenv
import google.generativeai as genai

load_dotenv()
api_key = os.getenv("GEMINI_API_KEY")
genai.configure(api_key=api_key)
model = genai.GenerativeModel('gemini-2.5-flash')

prompt = "You are MILS, a helpful AI virtual workspace assistant. Keep responses helpful, concise, and professional. The user says: What is 2+2?"
response = model.generate_content(prompt)
print("TEST 1:", response.text)

prompt = "You are MILS, a helpful AI virtual workspace assistant. Keep responses helpful, concise, and professional. The user says: hello"
response = model.generate_content(prompt)
print("TEST 2:", response.text)
