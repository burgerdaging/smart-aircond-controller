import * as React from 'react';
import { useState, useCallback, useRef } from 'react';
import { FansIcon, TemperatureIcon } from "./Icon";
import { Slider, SliderLabel } from '@progress/kendo-react-inputs';
import { updateUnit } from './api';

const W2idgetTemp = ({ temperature, setTemperature, fanSpeed, setFanSpeed, unitId, onUpdate }) => {
    const [isUpdating, setIsUpdating] = useState(false);
    const debounceRef = useRef({});

    // Improved debounce function
    const debounce = useCallback((key, func, wait) => {
        return (...args) => {
            clearTimeout(debounceRef.current[key]);
            debounceRef.current[key] = setTimeout(() => func(...args), wait);
        };
    }, []);

    const updateBackend = useCallback(async (updateData) => {
        if (!unitId) {
            console.warn('No unitId provided for update');
            return;
        }

        setIsUpdating(true);
        try {
            const updatedUnit = await updateUnit(unitId, updateData);
            if (onUpdate) {
                onUpdate(updatedUnit);
            }
        } catch (error) {
            console.error('Failed to update unit:', error);
            // You might want to show an error message to the user here
        } finally {
            setIsUpdating(false);
        }
    }, [unitId, onUpdate]);

    // Debounced update functions
    const debouncedTempUpdate = useCallback(
        debounce('temperature', (temp) => updateBackend({ temperature: temp }), 500),
        [updateBackend, debounce]
    );

    const debouncedFanUpdate = useCallback(
        debounce('fanSpeed', (speed) => updateBackend({ fan_speed: speed }), 500),
        [updateBackend, debounce]
    );

    const handleTemperatureChange = (event) => {
        const newTemp = event.value;
        setTemperature(newTemp);
        
        // Update backend with debounce
        debouncedTempUpdate(newTemp);
    };

    const handleFanSpeedChange = (event) => {
        const newFanSpeed = event.value;
        setFanSpeed(newFanSpeed);
        
        // Update backend with debounce
        debouncedFanUpdate(newFanSpeed);
    };

    return (
        <div className="d-flex flex-column justify-content-center align-items-center p-3">
            {/* Temperature Control */}
            <div className="mb-4 w-100">
                <div className="d-flex align-items-center mb-2">
                    <TemperatureIcon />
                    <h5 className="mb-0 ms-2">
                        Temperature: {temperature}°C 
                        {isUpdating && <small style={{color: '#666'}}> (updating...)</small>}
                    </h5>
                </div>
                <Slider
                    buttons={true}
                    step={1}
                    min={16}
                    max={30}
                    value={temperature}
                    onChange={handleTemperatureChange}
                    className="w-100"
                    disabled={isUpdating}
                >
                    <SliderLabel position={16}>16°C</SliderLabel>
                    <SliderLabel position={20}>20°C</SliderLabel>
                    <SliderLabel position={24}>24°C</SliderLabel>
                    <SliderLabel position={28}>28°C</SliderLabel>
                    <SliderLabel position={30}>30°C</SliderLabel>
                </Slider>
            </div>

            {/* Fan Speed Control */}
            <div className="w-100">
                <div className="d-flex align-items-center mb-2">
                    <FansIcon />
                    <h5 className="mb-0 ms-2">
                        Fan Speed: {fanSpeed}
                        {isUpdating && <small style={{color: '#666'}}> (updating...)</small>}
                    </h5>
                </div>
                <Slider
                    buttons={true}
                    step={1}
                    min={1}
                    max={5}
                    value={fanSpeed}
                    onChange={handleFanSpeedChange}
                    className="w-100"
                    disabled={isUpdating}
                >
                    <SliderLabel position={1}>1</SliderLabel>
                    <SliderLabel position={2}>2</SliderLabel>
                    <SliderLabel position={3}>3</SliderLabel>
                    <SliderLabel position={4}>4</SliderLabel>
                    <SliderLabel position={5}>5</SliderLabel>
                </Slider>
            </div>
        </div>
    );
};

export default W2idgetTemp;