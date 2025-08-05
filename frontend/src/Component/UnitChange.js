import React, { useState, useEffect } from 'react';
import { ButtonGroup, Button } from '@progress/kendo-react-buttons';
import { BedroomIcon, LivingRoomIcon, DiningRoomIcon, RoomIcon } from "./Icon";
import axios from 'axios';

const W5idgetUnitorRoomChange = ({ currentRoom, setCurrentRoom, rooms, updateRoomSettings }) => {
    const [units, setUnits] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const API_BASE_URL = process.env.REACT_APP_BE_URL || 'http://localhost:8000';
    
    // Define room data with icons and labels
    const roomData = {
        bedroom: {
            label: 'Bedroom',
            icon: <BedroomIcon />,
            color: '#7986cb'
        },
        livingroom: {
            label: 'Living Room',
            icon: <LivingRoomIcon />,
            color: '#4db6ac'
        },
        diningroom: {
            label: 'Dining Room',
            icon: <DiningRoomIcon />,
            color: '#ff8a65'
        }
    };

    const fetchUnits = async () => {
        try {
            setLoading(true);
            const response = await axios.get(`${API_BASE_URL}/api/units`);
            setUnits(response.data);
            setError(null);
        } catch (err) {
            console.error('Error fetching units:', err);
            setError('Failed to fetch units from server');
        } finally {
            setLoading(false);
        }
    };

    const updateUnitOnBackend = async (unitId, settings) => {
        try {
            const response = await axios.patch(`${API_BASE_URL}/api/units/${unitId}`, settings);
            return response.data;
        } catch (err) {
            console.error('Error updating unit:', err);
            throw err;
        }
    };

    useEffect(() => {
        fetchUnits();
    }, []);

    const getRoomFromUnits = (roomKey) => {
        // You'll need to map your room keys to unit IDs
        // This is an example mapping - adjust based on your data structure
        const roomToUnitMap = {
            bedroom: 1,
            livingroom: 2,
            diningroom: 3
        };

        const unitId = roomToUnitMap[roomKey];
        const unit = units.find(u => u.id === unitId);
        
        if (unit) {
            return {
                isOn: unit.is_on,
                temperature: unit.temperature,
                fanSpeed: unit.fan_speed,
                mode: unit.mode
            };
        }
        
        // Return default values if unit not found
        return {
            isOn: false,
            temperature: 22,
            fanSpeed: 'Medium',
            mode: 'Cool'
        };
    };

    const handleRoomChange = (room) => {
        setCurrentRoom(room);
    };

    const handleCopySettings = async (sourceRoom, targetRoom) => {
        if (sourceRoom === targetRoom) return;
        
        try {
            const sourceSettings = getRoomFromUnits(sourceRoom);
            
            // Update on backend
            const roomToUnitMap = {
                bedroom: 1,
                livingroom: 2,
                diningroom: 3
            };
            
            const targetUnitId = roomToUnitMap[targetRoom];
            await updateUnitOnBackend(targetUnitId, {
                is_on: sourceSettings.isOn,
                temperature: sourceSettings.temperature,
                fan_speed: sourceSettings.fanSpeed,
                mode: sourceSettings.mode
            });
            
            await fetchUnits();
            
            if (updateRoomSettings) {
                updateRoomSettings(targetRoom, sourceSettings);
            }
        } catch (err) {
            console.error('Error copying settings:', err);
            setError('Failed to copy settings');
        }
    };

    if (loading) {
        return (
            <div style={{ padding: '15px', textAlign: 'center' }}>
                <p>Loading units...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div style={{ padding: '15px', textAlign: 'center', color: 'red' }}>
                <p>{error}</p>
                <Button onClick={fetchUnits}>Retry</Button>
            </div>
        );
    }

    const currentRoomData = getRoomFromUnits(currentRoom);

    // Below this is just frontend
    return (
        <div style={{
            padding: '15px',
            textAlign: 'center',
            backgroundColor: '#f5f5f5',
            borderRadius: '8px'
        }}>
            <h3 style={{ marginBottom: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <RoomIcon style={{ marginRight: '10px' }} />
                Room Control
            </h3>
            
            <div style={{ marginBottom: '20px' }}>
                <ButtonGroup width="100%">
                    {Object.keys(roomData).map((roomKey) => (
                        <Button
                            key={roomKey}
                            togglable={true}
                            selected={currentRoom === roomKey}
                            onClick={() => handleRoomChange(roomKey)}
                            style={{
                                backgroundColor: currentRoom === roomKey ? roomData[roomKey].color : '#e0e0e0',
                                color: currentRoom === roomKey ? 'white' : '#424242',
                                borderColor: roomData[roomKey].color,
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                padding: '10px 5px'
                            }}
                        >
                            <div style={{ marginBottom: '5px' }}>{roomData[roomKey].icon}</div>
                            <span>{roomData[roomKey].label}</span>
                        </Button>
                    ))}
                </ButtonGroup>
            </div>
            
            <div style={{
                backgroundColor: 'white',
                padding: '15px',
                borderRadius: '8px',
                marginBottom: '15px'
            }}>
                <h4 style={{ marginBottom: '10px', color: roomData[currentRoom].color }}>
                    {roomData[currentRoom].label} Settings
                </h4>
                <div style={{ textAlign: 'left', marginBottom: '10px' }}>
                    <div><strong>Power:</strong> {currentRoomData.isOn ? 'ON' : 'OFF'}</div>
                    <div><strong>Temperature:</strong> {currentRoomData.temperature}°C</div>
                    <div><strong>Fan Speed:</strong> {currentRoomData.fanSpeed}</div>
                    <div><strong>Mode:</strong> {currentRoomData.mode}</div>
                </div>
                <Button onClick={fetchUnits} style={{ marginTop: '10px' }}>
                    Refresh Data
                </Button>
            </div>
            
            <div>
                <h5 style={{ marginBottom: '10px' }}>Copy Settings To:</h5>
                <ButtonGroup width="100%">
                    {Object.keys(roomData)
                        .filter(roomKey => roomKey !== currentRoom)
                        .map((targetRoom) => (
                            <Button
                                key={targetRoom}
                                onClick={() => handleCopySettings(currentRoom, targetRoom)}
                                style={{
                                    backgroundColor: '#f5f5f5',
                                    color: roomData[targetRoom].color,
                                    borderColor: roomData[targetRoom].color,
                                    padding: '5px 10px'
                                }}
                            >
                                {roomData[targetRoom].label}
                            </Button>
                        ))}
                </ButtonGroup>
            </div>
        </div>
    );
};

export default W5idgetUnitorRoomChange;