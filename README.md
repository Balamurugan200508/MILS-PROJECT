# MILS Project (Multi-Modal Interactive Life System)

MILS is an immersive, AI-driven Virtual Workspace that combines a futuristic 2.5D isometric smart-home simulation with real-time productivity analytics, deep work tools, and an AI-powered assistant.

## Features
- **Virtual Isometric Environment:** A high-fidelity simulated home/office space powered by React Three Fiber and Three.js, featuring real-world environment textures and ambient lighting.
- **AI-Powered Avatar Backend:** A Python Flask backend supporting speech recognition, emotion analysis (via OpenCV/TensorFlow), and generative AI intelligence.
- **Interactive Dashboards:** Immersive glassmorphism UI for Calendar, Settings, and Analytics built with React, Tailwind CSS, and Framer Motion.
- **Micro-Animations & Visuals:** Rich micro-interactions and dynamic gradients designed for a stunning dark-mode-first aesthetic.

## Tech Stack

### Frontend (`react-app/`)
- **Core:** React 19, Vite
- **3D/Graphics:** Three.js, React Three Fiber (`@react-three/drei`, `@react-three/fiber`), Phaser
- **Styling:** Tailwind CSS, `clsx`, `tailwind-merge`
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Data Viz & APIs:** Recharts, RecordRTC

### Backend (`mils-backend/`)
- **Core:** Python, Flask Frameowrk
- **AI & Analytics:** TensorFlow, OpenCV (`opencv-python`), Numpy
- **Audio:** SpeechRecognition
- **Other:** Pillow, Flask-CORS

## Getting Started

### Prerequisites
- Node.js & npm (for the frontend)
- Python 3.8+ & pip (for the backend)

### Backend Setup
1. Navigate to the backend directory: `cd mils-backend`
2. Create a virtual environment: `python -m venv venv`
3. Activate the virtual environment (Windows: `venv\Scripts\activate`)
4. Install dependencies: `pip install -r requirements.txt`
5. Run the server: `python app.py`

### Frontend Setup
1. Navigate to the frontend directory: `cd react-app`
2. Install dependencies: `npm install`
3. Start the dev server: `npm run dev`

## License
MIT
