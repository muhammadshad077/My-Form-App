import React, { useState } from "react";

const RegistrationForm = () => {

  const [allUser, setAllUser] = useState([]);

  const [user, setUser] = useState({
    id: "",
    name: "",
    email: "",
    mobile: "",
    gender: "",
    password: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setUser({
      ...user,
      [name]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setAllUser([...allUser, user]);

    alert("Registration Successful");

    handleClear();
  };

  const handleClear = () => {
    setUser({
      id: "",
      name: "",
      email: "",
      mobile: "",
      gender: "",
      password: ""
    });
  };

  return (
    <div style={{ width: "750px", margin: "20px auto", border: "2px solid black", padding: "20px", borderRadius: "10px" }}>

      <h2 align="center">Registration Form</h2>

      <form onSubmit={handleSubmit}>

        User ID :
        <input
          type="text"
          name="id"
          value={user.id}
          onChange={handleChange}
          required
        />
        <br /><br />

        Name :
        <input
          type="text"
          name="name"
          value={user.name}
          onChange={handleChange}
          required
        />
        <br /><br />

        Email :
        <input
          type="email"
          name="email"
          value={user.email}
          onChange={handleChange}
          required
        />
        <br /><br />

        Mobile :
        <input
          type="number"
          name="mobile"
          value={user.mobile}
          onChange={handleChange}
          required
        />
        <br /><br />

        Gender :
        <input
          type="text"
          name="gender"
          value={user.gender}
          onChange={handleChange}
          required
        />
        <br /><br />

        Password :
        <input
          type="password"
          name="password"
          value={user.password}
          onChange={handleChange}
          required
        />
        <br /><br />

        <button type="submit">Register</button>
        &nbsp;&nbsp;
        <button type="button" onClick={handleClear}>Clear</button>

      </form>

      <hr />

      <h2 align="center">Registered Users</h2>

      <table border="2" cellPadding="8" style={{ width: "100%", textAlign: "center" }}>

        <thead>
          <tr>
            <th>User ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Mobile</th>
            <th>Gender</th>
            <th>Password</th>
          </tr>
        </thead>

        <tbody>

          {allUser.map((u, index) => (
            <tr key={index}>
              <td>{u.id}</td>
              <td>{u.name}</td>
              <td>{u.email}</td>
              <td>{u.mobile}</td>
              <td>{u.gender}</td>
              <td>{u.password}</td>
            </tr>
          ))}

        </tbody>

      </table>

    </div>
  );
};

export default RegistrationForm;