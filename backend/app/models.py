#Data Models
from enum import Enum
from pydantic import BaseModel
from typing import Optional

class AirconMode(str, Enum):
    COOL = "cool"
    FAN = "fan"
    DRY = "dry"

class AirconState(BaseModel):
    id: int
    name: str
    is_on: bool = False
    temperature: int = 22
    fan_speed: int = 2
    mode: AirconMode = AirconMode.COOL

class UpdateAirconState(BaseModel):
    name: Optional[str] = None
    is_on: Optional[bool] = None
    temperature: Optional[int] = None
    fan_speed: Optional[int] = None 
    mode: Optional[AirconMode] = None