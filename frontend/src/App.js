import "@progress/kendo-theme-material/dist/all.css";
import { TileLayout } from "@progress/kendo-react-layout";
import {useState } from "react";
import "./App.css";
import W4idgetRefresh from "./Component/Refresh";

const W1idgetOnOff = () => <div>Widget One</div>
const W2idgetTemp = () => <div>Widget Two</div>
const W3idgetModes = () => <div>Widget Three</div>
const W5idgetUnitorRoomChange = () => <div>Widget Five</div>

const initialPositions = [
  {
    widgetId: "1",
    col: 3,
    colSpan: 2,
    rowSpan: 1,
  },
  {
    widgetId: "2",
    col: 1,
    colSpan: 1,
    rowSpan: 1,
  },
  {
    widgetId: "3",
    col: 2,
    colSpan: 1,
    rowSpan: 1,
  },
  {
    widgetId: "4",
    col: 1,
    colSpan: 2,
    rowSpan: 2,
  },
  {
    widgetId: "5",
    col: 3,
    colSpan: 2,
    rowSpan: 2,
  },
];


function App() {
  const [positions, setPositions] = useState(initialPositions);

  const onResetLayout = () => {
    setPositions(initialPositions); // Reset to initial positions
  };
  const widgets =[
    {
      header: "Widget Power Button",
      body: <W1idgetOnOff />,
    },
    {
      header: "Widget Temperature",
      body: <W2idgetTemp />,
    },
    {
      header: "Widget Modes",
      body: <W3idgetModes />,
    },
    {
      header: "Widget Refresh",
      body: <W4idgetRefresh onResetLayout={onResetLayout} />,
    },
    {
      header: "Widget UnitChange",
      body: <W5idgetUnitorRoomChange />,
    }
  ];

  const handleReposition = e => {
    setPositions(e.value);
  };

  return (
    <div className="App">
      <h1> Smart Aircond Controller </h1>
      <TileLayout classname="tileLayout"
      columns = {4}
      rowHeight={255} 
      gap={{rows: 30, columns: 30}}
      positions={positions} 
      items={widgets}
      onReposition= {handleReposition}/>
    </div>
  );
}

export default App;

