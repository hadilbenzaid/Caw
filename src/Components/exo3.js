import React, { useState } from "react";

function Exo3() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [users, setUsers] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();

   
    const newUser = { username, password };
    setUsers([...users, newUser]);

    
    setUsername("");
    setPassword("");
  };

  const deleteUser = (indexToRemove) => {
    setUsers(users.filter((_, index) => index !== indexToRemove));
  };

  return (
    <div style={{ margin: 20, padding: 20, border: "2px solid black" }}>
      <h1>Exercise 3</h1>

      <h2>1. Authentication Form</h2>

      <form onSubmit={handleSubmit}>
        <div>
          <label>Username : </label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>

        <div>
          <label>Password : </label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button type="submit">Add User</button>
      </form>

      <hr />

      <h2>2. Display list of users</h2>

      {users.map((user, index) => (
        <div key={index} style={{ marginBottom: 10 }}>
          <span>
            Username: <b>{user.username}</b> | Password: {user.password}
          </span>

         
          <button
            onClick={() => deleteUser(index)}
            style={{ marginLeft: 10 }}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default Exo3;
