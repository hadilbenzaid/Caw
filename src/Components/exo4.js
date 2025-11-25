import React, { useState } from "react";

function Exo4() {
  const [height, setHeight] = useState("");
  const [width, setWidth] = useState("");
  const [bgColor, setBgColor] = useState("");

  const [boxes, setBoxes] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const newBox = {
      height: parseInt(height),
      width: parseInt(width),
      backgroundColor: bgColor
    };

    setBoxes([...boxes, newBox]);

 
    setHeight("");
    setWidth("");
    setBgColor("");
  };

  return (
    <div style={{ margin: 20, padding: 20, border: "2px solid black" }}>
      <h1>Exercise 4</h1>

      <form onSubmit={handleSubmit}>
        <div>
          <label>Height (px): </label>
          <input
            type="number"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
          />
        </div>

        <div>
          <label>Width (px): </label>
          <input
            type="number"
            value={width}
            onChange={(e) => setWidth(e.target.value)}
          />
        </div>

        <div>
          <label>Background Color: </label>
          <input
            type="text"
            placeholder="e.g. red, blue, #ff0000"
            value={bgColor}
            onChange={(e) => setBgColor(e.target.value)}
          />
        </div>

        <button type="submit" style={{ marginTop: 10 }}>
          Add Div
        </button>
      </form>

      <hr />

      <h2>Generated Divs</h2>

      {boxes.map((box, index) => (
        <div
          key={index}
          style={{
            height: box.height,
            width: box.width,
            backgroundColor: box.backgroundColor,
            marginBottom: 10
          }}
        ></div>
      ))}
    </div>
  );
}

export default Exo4;
