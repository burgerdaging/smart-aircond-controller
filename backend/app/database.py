#In-memory database 
from uuid import uuid4
from models import AirconState

class AirconDB:
    def __init__(self):
        self.units = {}
        self.__init__default_units()

    def __init__default_units(self):
        units = [
             {"id": 1,"name": "Bedroom", "temperature": 22, "fan_speed": 2, "mode": "cool"},
            {"id": 2,"name": "Living Room", "temperature": 24, "fan_speed": 3, "mode": "fan"},
            {"id": 3,"name": "Dining Room", "temperature": 23, "fan_speed": 1, "mode": "dry"}
        ]
        for unit in units:
            self.create_unit(unit)

    def create_unit(self, unit_data):
        unit_key = str(unit_data["id"])
        self.units[unit_key] = AirconState(**unit_data)
        return self.units[unit_key]
    
    def get_all_units(self):
        return list(self.units.values())

    def get_unit(self, unit_id):
        return self.units.get(unit_id)
    #data type str and dict for hint in docs
    def update_unit(self, unit_id: str, update_data: dict):
        if unit := self.units.get(unit_id):
            update_dict = {k: v for k, v in update_data.items() if v is not None}
            self.units[unit_id] = unit.copy(update=update_dict)
            return self.units[unit_id]
        return None