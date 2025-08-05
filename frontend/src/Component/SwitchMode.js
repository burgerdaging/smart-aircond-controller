import React, { useState } from 'react';
import { RadioButton } from '@progress/kendo-react-inputs';
import { Label } from '@progress/kendo-react-labels';
import { updateUnit } from './api';

const W3idgetModes = ({ Mode, setMode, unitId, onUpdate }) => {
    const [isUpdating, setIsUpdating] = useState(false);

    const handleModeChange = async (event) => {
        const newMode = event.value;
        console.log('Mode changing from', Mode, 'to', newMode);
        
        if (!unitId) {
            console.warn('No unitId provided for mode update');
            return;
        }
        
        setIsUpdating(true);
        try {
            // Update local state immediately for better UX
            setMode(newMode);
            
            // Update backend
            const updatedUnit = await updateUnit(unitId, {
                mode: newMode
            });
            
            // Call parent callback to update local state
            if (onUpdate) {
                onUpdate(updatedUnit);
            }
        } catch (error) {
            console.error('Failed to update mode:', error);
            // Revert local state on error
            setMode(Mode);
            // You might want to show an error message to the user here
        } finally {
            setIsUpdating(false);
        }
    };

    const modeColors = {
        cool: '#3a86ff',
        fan: '#4cc9f0',
        dry: '#f8961e'
    };

    const currentColor = modeColors[Mode] || '#3a86ff';

    return (
        <div className="k-d-flex k-justify-content-center k-align-items-center k-p-4">
            <div className="mode-selector">
                <Label className="k-mb-3">
                    <strong>Air Conditioner Mode</strong>
                </Label>
                
                {/* Current mode indicator */}
                <div className="k-mb-3" style={{color: currentColor}}>
                    <small>
                        Selected: <strong>{Mode}</strong>
                        {isUpdating && <span style={{color: '#666'}}> (updating...)</span>}
                    </small>
                </div>
                
                <div className="k-mb-2">
                    <RadioButton
                        name="mode"
                        value="cool"
                        checked={Mode === 'cool'}
                        label={<span style={{ color: Mode === 'cool' ? currentColor : 'inherit' }}>❄️ Cool mode</span>}
                        onChange={handleModeChange}
                        className="mode-radio"
                        disabled={isUpdating}
                        style={{ 
                            '--kendo-radio-checked-bg': modeColors.cool,
                            '--kendo-radio-checked-border': modeColors.cool
                        }}
                    />
                </div>
                
                <div className="k-mb-2">
                    <RadioButton
                        name="mode"
                        value="fan"
                        checked={Mode === 'fan'}
                        label={<span style={{ color: Mode === 'fan' ? currentColor : 'inherit' }}>🌀 Fan mode</span>}
                        onChange={handleModeChange}
                        className="mode-radio"
                        disabled={isUpdating}
                        style={{ 
                            '--kendo-radio-checked-bg': modeColors.fan,
                            '--kendo-radio-checked-border': modeColors.fan
                        }}
                    />
                </div>
                
                <div className="k-mb-2">
                    <RadioButton
                        name="mode"
                        value="dry"
                        checked={Mode === 'dry'}
                        label={<span style={{ color: Mode === 'dry' ? currentColor : 'inherit' }}>💨 Dry mode</span>}
                        onChange={handleModeChange}
                        className="mode-radio"
                        disabled={isUpdating}
                        style={{ 
                            '--kendo-radio-checked-bg': modeColors.dry,
                            '--kendo-radio-checked-border': modeColors.dry
                        }}
                    />
                </div>
            </div>
        </div>
    );
};

export default W3idgetModes;