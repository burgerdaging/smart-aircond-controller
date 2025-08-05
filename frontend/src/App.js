import "@progress/kendo-theme-material/dist/all.css";
import { TileLayout } from "@progress/kendo-react-layout";
import React, { useState, useMemo, useCallback } from "react";
import "./App.css";
import W4idgetRefresh from "./Component/Refresh";
import W1idgetOnOff from "./Component/BukakTutup";
import W2idgetTemp from "./Component/SuhuKipas"; 
import W3idgetModes from "./Component/SwitchMode";
import W5idgetUnitorRoomChange from "./Component/UnitChange";

const initialPositions = [
  {
    widgetId: "1",
    col: 1,
    colSpan: 1,
    rowSpan: 1,
  },
  {
    widgetId: "2",
    col: 1,
    colSpan: 2,
    rowSpan: 2,
    row: 2,
  },
  {
    widgetId: "3",
    col: 2,
    colSpan: 2,
    rowSpan: 1,
  },
  {
    widgetId: "4",
    col: 4,
    colSpan: 1,
    rowSpan: 1,
  },
  {
    widgetId: "5",
    col: 3,
    colSpan: 2,
    rowSpan: 2,
    row: 2,
  },
];

function App() {
  const [positions, setPositions] = useState(initialPositions);
  const [currentRoom, setCurrentRoom] = useState('bedroom');
  
  // Widget visibility state - separate from widget content
  const [widgetVisibility, setWidgetVisibility] = useState({
    "1": true,
    "2": true,
    "3": true,
    "4": true,
    "5": true
  });
  
  // Room to Unit ID mapping - adjust these IDs to match your backend
  const roomToUnitMap = {
    bedroom: 1,
    livingroom: 2,
    diningroom: 3
  };

  const [rooms, setRooms] = useState({
    bedroom: {
        isOn: false,
        temperature: 22,
        fanSpeed: 2,
        mode: 'cool'
    },
    livingroom: {
        isOn: false,
        temperature: 24,
        fanSpeed: 3,
        mode: 'fan'
    },
    diningroom: {
        isOn: false,
        temperature: 23,
        fanSpeed: 1,
        mode: 'dry'
    }
  });

  const updateRoomSettings = useCallback(
    (room, settings) => {
      setRooms(prev => ({
        ...prev,
        [room]: { ...settings } 
      }));
    },
    [] 
  );

  // Handle updates from API responses
  const handleUnitUpdate = useCallback((updatedUnit) => {
    // Find which room corresponds to this unit
    const roomKey = Object.keys(roomToUnitMap).find(
      room => roomToUnitMap[room] === updatedUnit.id
    );
    
    if (roomKey) {
      const newSettings = {
        isOn: updatedUnit.is_on,
        temperature: updatedUnit.temperature,
        fanSpeed: updatedUnit.fan_speed,
        mode: updatedUnit.mode
      };
      updateRoomSettings(roomKey, newSettings);
    }
  }, [roomToUnitMap, updateRoomSettings]);

  const onResetLayout = useCallback(() => {
    setPositions(initialPositions);
    setWidgetVisibility({
      "1": true,
      "2": true,
      "3": true,
      "4": true,
      "5": true
    });
  }, []);

  const togglePower = useCallback(() => {
    // Get the current room's settings
    const roomSettings = rooms[currentRoom];
    if (roomSettings) { 
        updateRoomSettings(currentRoom, { ...roomSettings, isOn: !roomSettings.isOn });
    }
  }, [currentRoom, rooms, updateRoomSettings]);

  const handleTemperatureChange = useCallback((newTemp) => {
    const roomSettings = rooms[currentRoom];
    if (roomSettings) {
        updateRoomSettings(currentRoom, { ...roomSettings, temperature: newTemp });
    }
  }, [currentRoom, rooms, updateRoomSettings]);
  
  const handleFanSpeedChange = useCallback((newSpeed) => {
    const roomSettings = rooms[currentRoom];
    if (roomSettings) {
        updateRoomSettings(currentRoom, { ...roomSettings, fanSpeed: newSpeed });
    }
  }, [currentRoom, rooms, updateRoomSettings]);

   const handleModeChange = useCallback((newMode) => {
    const roomSettings = rooms[currentRoom];
    if (roomSettings) {
        updateRoomSettings(currentRoom, { ...roomSettings, mode: newMode });
    }
  }, [currentRoom, rooms, updateRoomSettings]);

  const widgetsConfig = useMemo(() => {
    const currentRoomSettings = rooms[currentRoom] || {}; 
    const currentUnitId = roomToUnitMap[currentRoom];

    return [
      {
        id: "1",
        header: "Power Button",
        body: (
          <W1idgetOnOff 
            isOn={currentRoomSettings.isOn} 
            togglePower={togglePower}
            unitId={currentUnitId}
            onUpdate={handleUnitUpdate}
          />
        )
      },
      {
        id: "2",
        header: "Temperature & Fan Speed Control",
        body: (
          <W2idgetTemp
            temperature={currentRoomSettings.temperature}
            setTemperature={handleTemperatureChange}
            fanSpeed={currentRoomSettings.fanSpeed}
            setFanSpeed={handleFanSpeedChange}
            unitId={currentUnitId}
            onUpdate={handleUnitUpdate}
          />
        )
      },
      {
        id: "3",
        header: "Mode Selection",
        body: (
          <W3idgetModes 
            Mode={currentRoomSettings.mode}  
            setMode={handleModeChange} 
            unitId={currentUnitId}  
            onUpdate={handleUnitUpdate}
          />
        )
      },
      {
        id: "4",
        header: "Widget Refresh",
        body: <W4idgetRefresh onResetLayout={onResetLayout} />
      },
      {
        id: "5",
        header: "Widget UnitChange",
        body: (
          <W5idgetUnitorRoomChange
            currentRoom={currentRoom}
            setCurrentRoom={setCurrentRoom}
            rooms={rooms}
            updateRoomSettings={updateRoomSettings}
          />
        )
      }
    ];
  }, [
    currentRoom, 
    rooms,       
    togglePower,
    handleTemperatureChange,
    handleFanSpeedChange,
    handleModeChange,
    onResetLayout,
    setCurrentRoom, 
    updateRoomSettings,
    handleUnitUpdate,
    roomToUnitMap
  ]);

  // Create widgets with visibility state
  const widgets = useMemo(() => {
    return widgetsConfig.map(widget => ({
      ...widget,
      active: widgetVisibility[widget.id]
    }));
  }, [widgetsConfig, widgetVisibility]);

  const activeWidgets = useMemo(() => {
    return widgets.filter(widget => widget.active);
  }, [widgets]);

  const filteredPositions = useMemo(() => {
    return positions.filter(position => {
      return activeWidgets.some(widget => widget.id === position.widgetId);
    });
  }, [activeWidgets, positions]);

  const onToggleWidget = useCallback((widgetId) => {
    setWidgetVisibility(prev => ({
      ...prev,
      [widgetId]: !prev[widgetId]
    }));
  }, []);

  const handleReposition = useCallback((e) => {
    setPositions(e.value);
  }, []);

  const currentRoomDisplaySettings = rooms[currentRoom] || {};

  return (
    <div className="App">
      <h1>Smart Aircond Controller</h1>
      <div className="current-settings mb-3">
        <p>
          <strong>Current Room:</strong> {currentRoomDisplaySettings.name || currentRoom}
          <br />
          <strong>Current settings:</strong>
          Temperature: {currentRoomDisplaySettings.temperature}°C | Fan Speed: {currentRoomDisplaySettings.fanSpeed} | Mode: {currentRoomDisplaySettings.mode} | Power: {currentRoomDisplaySettings.isOn ? "On" : "Off"}
        </p>
      </div>
      <div className="widget-controls">
        {widgetsConfig.map(widget => (
          <label key={widget.id} style={{ marginRight: '15px', cursor: 'pointer' }}>
            <input
              type="checkbox"
              checked={widgetVisibility[widget.id]}
              onChange={() => onToggleWidget(widget.id)}
              style={{ marginRight: '5px' }}
            />
            {widget.header}
          </label>
        ))}
      </div>
      <TileLayout
        className="tileLayout"
        columns={4}
        rowHeight={255}
        gap={{ rows: 30, columns: 30 }}
        positions={filteredPositions}
        items={activeWidgets}
        onReposition={handleReposition}
      />
    </div>
  );
}

export default App;