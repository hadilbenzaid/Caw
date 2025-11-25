import React, { useState } from "react";


function DisplayTab1() {
  const tab = ["hello", "world", "from", "react"];

  return (
    <div style={{ margin: 20, padding: 20, border: "2px solid black" }}>
      <h2>1. Display with &lt;ul&gt;</h2>
      <ul>
        {tab.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
}


function DisplayTab2() {
  const tab = ["hello", "world", "from", "react"];

  return (
    <div style={{ margin: 20, padding: 20, border: "2px solid black" }}>
      <h2>2. Display numbered</h2>

      {tab.map((item, index) => (
        <p key={index}>
          Element {index + 1} is: {item}
        </p>
      ))}
    </div>
  );
}


function DisplayTab3() {
  const [tab, setTab] = useState(["hello", "world", "from", "react"]);

  const removeItem = (indexToRemove) => {
    setTab(tab.filter((_, index) => index !== indexToRemove));
  };

  return (
    <div style={{ margin: 20, padding: 20, border: "2px solid black" }}>
      <h2>3. Click to remove an element</h2>

      {tab.map((item, index) => (
        <p
          key={index}
          onClick={() => removeItem(index)}
          style={{ cursor: "pointer" }}
        >
          Element {index + 1} is: {item}
        </p>
      ))}
    </div>
  );
}


function DisplayTab({ tab }) {
  const [list, setList] = useState(tab);

  const removeItem = (i) => {
    setList(list.filter((_, index) => index !== i));
  };

  return (
    <div style={{ margin: 20, padding: 20, border: "2px solid black" }}>
      <h2>4. Parameterized component</h2>

      {list.map((item, index) => (
        <p
          key={index}
          onClick={() => removeItem(index)}
          style={{ cursor: "pointer" }}
        >
          Element {index + 1} is: {item}
        </p>
      ))}
    </div>
  );
}


export default function App() {
  return (
    <div>
      <DisplayTab1 />
      <DisplayTab2 />
      <DisplayTab3 />

      <h1 style={{ marginLeft: 20 }}>5. Two DisplayTab components</h1>

      <DisplayTab tab={["apple", "banana", "kiwi"]} />
      <DisplayTab tab={["react", "is", "awesome"]} />
    </div>
  );
}
