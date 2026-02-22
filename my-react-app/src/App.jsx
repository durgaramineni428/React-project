import React, { useState } from "react";
import "./App.css";

function App() {
  const [color, setColor] = useState("white");

  return (
    <div className="container" style={{ backgroundColor: color }}>
      <div className="card">
        <h2>Color Changer 🎨</h2>

        <div className="button-group">
          <button onClick={() => setColor("lightblue")}>Blue</button>
          <button onClick={() => setColor("lightgreen")}>Green</button>
          <button onClick={() => setColor("lightcoral")}>Red</button>
          <button onClick={() => setColor("white")}>Reset</button>
        </div>

        <p>Current Color: {color}</p>
      </div>
    </div>
  );
}

export default App;