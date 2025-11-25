import React, { useState } from "react";

function Exo1() {
  const [clicked, setClicked] = useState(false);

  const [toggle, setToggle] = useState(false);

  const [buttonClicked, setButtonClicked] = useState(null);

  
  const [count, setCount] = useState(0);

  return (
    <div style={{ margin: 20, padding: 20 }}>
      <h1>Exercise 1</h1>

      <h2>1. Simple Click</h2>
      <button onClick={() => setClicked(true)}>ClickMe</button>
      {clicked && <p>Clicked</p>}

      <hr />

      <h2>2. Toggle Button</h2>
      <button onClick={() => setToggle(!toggle)}>Toggle Button</button>
      <p>{toggle ? "Clicked" : "Not Clicked"}</p>

      <hr />

      <h2>3. Button Click Message</h2>
      <button onClick={() => setButtonClicked(1)}>Button1</button>
      <button onClick={() => setButtonClicked(2)}>Button2</button>
      <button onClick={() => setButtonClicked(3)}>Button3</button>

      {buttonClicked && <p>Button #{buttonClicked} was clicked</p>}

      <hr />

      <h2>4. Counter</h2>
      <h1>{count}</h1>
      <button onClick={() => setCount(count + 1)}>Inc</button>
      <button onClick={() => setCount(count - 1)}>Dec</button>
    </div>
  );
}

export default Exo1;
