import React, { useState } from "react";

const LoginForm = () => {

  const [allLogin, setAllLogin] = useState([]);

  const [login, setLogin] = useState({
    username: "",
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setLogin({
      ...login,
      [name]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setAllLogin([...allLogin, login]);

    alert("Login Data Added Successfully");

    handleClear();
  };

  const handleClear = () => {
    setLogin({
      username: "",
      email: "",
      password: ""
    });
  };

  return (
    <div style={{ width: "700px", margin: "20px auto", border: "2px solid black", padding: "20px", borderRadius: "10px" }}>

      <h2 align="center">Login Form</h2>

      <form onSubmit={handleSubmit}>

        Username :
        <input
          type="text"
          name="username"
          value={login.username}
          onChange={handleChange}
          required
        />
        <br /><br />

        Email :
        <input
          type="email"
          name="email"
          value={login.email}
          onChange={handleChange}
          required
        />
        <br /><br />

        Password :
        <input
          type="password"
          name="password"
          value={login.password}
          onChange={handleChange}
          required
        />
        <br /><br />

        <button type="submit">Login</button>
        &nbsp;&nbsp;
        <button type="button" onClick={handleClear}>
          Clear
        </button>

      </form>

      <hr />

      <h2 align="center">Login Records</h2>

      <table
        border="2"
        cellPadding="8"
        style={{ width: "100%", textAlign: "center" }}
      >

        <thead>
          <tr>
            <th>Username</th>
            <th>Email</th>
            <th>Password</th>
          </tr>
        </thead>

        <tbody>

          {allLogin.map((l, index) => (
            <tr key={index}>
              <td>{l.username}</td>
              <td>{l.email}</td>
              <td>{l.password}</td>
            </tr>
          ))}

        </tbody>

      </table>

    </div>
  );
};

export default LoginForm;