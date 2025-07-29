// import logo from './logo.svg';
import './App.css';
import "@progress/kendo-theme-default/dist/all .css";
import { useState } from 'react';
import { TileLayout } from "@progress/kendo-react-layout";


const W1idgetOnOff = () => <div>Widget One</div>
const W2idgetTemp = () => <div>Widget Two</div>
const W3idgetModes = () => <div>Widget Three</div>
const W4idgetRefresh = () => <div>Widget Four</div>

const initialPositions = [
  {
    col: 1,
    colSpan: 2,
    rowSpan: 2,
  },
  {
    col: 3,
    colSpan: 1,
    rowSpan: 1,
  },
];


function App() {
  const [positions, setPositions] = useState(initialPositions);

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
      body: <W4idgetRefresh />,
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
      gap={{rows: 10, columns: 10}}
      positions={positions} 
      items={widgets}
      onReposition= {handleReposition}/>
    </div>
  );
}

export default App;
{/* <header className="App-header">
  <img src={logo} className="App-logo" alt="logo" />
  <p>
    Edit <code>src/App.js</code> and save to reload.
  </p>
  <a
    className="App-link"
    href="https://reactjs.org"
    target="_blank"
    rel="noopener noreferrer"
  >
    Learn React
  </a>
</header> */}
