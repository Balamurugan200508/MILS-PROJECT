import speech_recognition as sr

def analyze_audio(file_path):
    """
    Analyzes an audio file and returns the transcript and extracted action items.
    """
    recognizer = sr.Recognizer()

    try:
        with sr.AudioFile(file_path) as source:
            # Read the entire audio file
            audio_data = recognizer.record(source)

        # Transcribe using Google's free Web Speech API
        transcript = recognizer.recognize_google(audio_data)
        
        # Simple extraction logic for "action items"
        action_items = []
        transcript_lower = transcript.lower()

        if "meeting" in transcript_lower or "meet" in transcript_lower:
            action_items.append("Schedule Meeting")
        
        if "call" in transcript_lower:
            action_items.append("Schedule Call")
            
        if "sprint" in transcript_lower or "planning" in transcript_lower:
            action_items.append("Sprint Planning")

        if "code" in transcript_lower or "develop" in transcript_lower:
            action_items.append("Development Task")

        if "review" in transcript_lower:
            action_items.append("Code/Doc Review")

        # If no specific keywords, but transcript exists
        if not action_items and len(transcript.split()) > 3:
             action_items.append("General Task")

        return {
            "transcript": transcript,
            "action_items": action_items
        }

    except sr.UnknownValueError:
        return {
            "transcript": "Could not understand audio.",
            "action_items": []
        }
    except sr.RequestError as e:
        return {
            "transcript": f"Speech API error: {e}",
            "action_items": []
        }
    except Exception as e:
         return {
            "transcript": f"Error processing audio: {e}",
            "action_items": []
        }
