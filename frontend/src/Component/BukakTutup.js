import React, { useState } from 'react';
import { PowerOnIcon, PowerOffIcon } from "./Icon";
import { updateUnit } from './api';

const W1idgetOnOff = ({ isOn, togglePower, unitId, onUpdate }) => {
  const [isUpdating, setIsUpdating] = useState(false);

  const handleTogglePower = async () => {
    if (isUpdating) return; // Prevent multiple clicks
    
    setIsUpdating(true);
    try {
      // Update backend
      const updatedUnit = await updateUnit(unitId, {
        is_on: !isOn
      });
      
      // update local state
      if (onUpdate) {
        onUpdate(updatedUnit);
      }
    } catch (error) {
      console.error('Failed to toggle power:', error);
      // You might want to show an error message to the user
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <div style={{
      padding: '10px',
      textAlign: 'center',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: '10px'
    }}>
      <h3>Power {isOn ? 'On' : 'Off'}</h3>
      <button 
        onClick={handleTogglePower}
        disabled={isUpdating}
        style={{
          background: 'none',
          border: 'none',
          cursor: isUpdating ? 'not-allowed' : 'pointer', // Fixed cursor style
          padding: '8px',
          borderRadius: '50%',
          backgroundColor: isOn ? '#e8f5e9' : '#ffebee',
          opacity: isUpdating ? 0.6 : 1
        }}
      >
        {isOn ? <PowerOnIcon /> : <PowerOffIcon />}
      </button>
      <p style={{ margin: 0, color: isOn ? 'green' : 'red' }}>
        {isUpdating ? 'Updating...' : (isOn ? 'Device is ON' : 'Device is OFF')}
      </p>
    </div>
  );
};

export default W1idgetOnOff;