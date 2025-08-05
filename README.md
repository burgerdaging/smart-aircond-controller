## Smart Air Conditioning Controller 🧊
A full-stack simulation of a smart aircon controller that allows users to view, control, and update air conditioning units remotely through a modern UI and RESTful API.

## Setup Instructions (Frontend Terminal 1)

1. Navigate to the frontend directory:
### `cd frontend`

2. Install dependencies:
### `npm install`

3. Start the frontend:
### `npm start`
Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

## Backend (FastAPI) (Backendend Terminal 2)

1. Navigate to the backend directory:
### `cd backend`

2. Create virtual environment (VE):
### `python -m venv venv`

3. Activate virtual environment (VE):
### `venv\Scripts\activate`

4. Install dependencies:
### `pip install -r requirements.txt`

5. Start the backend server:
### `uvicorn main:app --reload`
API will be available at [http://localhost:8000]
Can test API at [http://localhost:8000/docs]

The page will reload when you make changes.\
You may also see any lint errors in the console.

## 📦 Architecture Overview

1. Frontend: React-based dashboard UI

2. Backend: FastAPI server with RESTful endpoints

3. Data Layer: In-memory store simulating aircon unit states

4. Data Flow: On startup, 3 default aircon units(LivingRoom, Bedroom, DiningRoom) are created.

5. Client sends API requests (GET/PATCH).

# API Endpoints
GET /api/units → List all aircon unit states
GET /api/units/{id} → List a specific room aircon unit states
PATCH /api/units/{id} → Update specific unit state

# Screenshot / Video
![alt text](image.png)
![alt text](image-1.png)

[![Watch the video](https://img.youtube.com/vi/PK0QsBgRwlE/maxresdefault.jpg)](https://youtu.be/PK0QsBgRwlE)

### [Watch this my demo](https://youtu.be/PK0QsBgRwlE)

# Reflection (Code Quality) 🪞

1. Implement persistent storage using a database (e.g., SQLite or PostgreSQL)

2. Add more Error handling to assist for code growth

3. Increases efficiency of the code

4. Somewhat able to tackle readability and maintanability of the code

# Reflection (Modularity) 🪞
1. Avoid duplicate in the code, abstract to reusable one.

2. Somewhat manage to handle seperation of concern during backend.

3. Somewhat tackle the reusability code during building the components of the front-end


# Reflection (Usability & Responsiveness) 🪞
1. Add more Error prevention and recovery 

2. Test performance of the app to see how quickly it is loaded.

# Reflection (Completeness & Functionality) 🪞
1. Able to put in relevant data fields in the requirements.

# Reflection (Thoughtfullness in System Design) 🪞
1. Add more code comments for future growth of the system.

2. Prepared READ.MD, screenshot and video.
