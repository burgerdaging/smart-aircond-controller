from fastapi import FastAPI, APIRouter, HTTPException
from database import AirconDB
from models import AirconState, UpdateAirconState
from fastapi.middleware.cors import CORSMiddleware

# Create the FastAPI app instance
app = FastAPI(title="Smart Aircon Controller", version="1.0")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  # React dev server URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Create a router for your endpoints
router = APIRouter()
db = AirconDB()

@router.get("/api/units", response_model=list[AirconState])
def get_all_units():
    return db.get_all_units()

@router.get("/api/units/{unit_id}", response_model=AirconState)
def get_unit_by_id(unit_id: int): # Expect an integer ID from the URL
    # Convert the integer ID to a string to match the keys in your database
    unit = db.get_unit(str(unit_id))
    if unit:
        return unit
    raise HTTPException(status_code=404, detail="Unit not found")

@router.patch("/api/units/{unit_id}", response_model=AirconState)
def update_unit(unit_id: int, update_data: UpdateAirconState): #expect an integer kot maybe better to use str
    if updated := db.update_unit(str(unit_id), update_data.dict(exclude_unset=True)):
        return updated
    raise HTTPException(status_code=404, detail="Unit not found")

# Include the router in the app
app.include_router(router)