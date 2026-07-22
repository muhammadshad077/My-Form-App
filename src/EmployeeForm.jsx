import React, { useState } from "react";

const EmployeeForm = () => {

  const [allEmp, setAllEmp] = useState([]);

  const [emp, setEmp] = useState({
    id: "",
    name: "",
    department: "",
    salary: ""
  });

  const handleChange = (e) => {
    const { name, value, type } = e.target;

    setEmp({
      ...emp,
      [name]: type === "number" ? Number(value) : value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setAllEmp([...allEmp, emp]);

    alert("Employee Added Successfully");

    handleClear();
  };

  const handleClear = () => {
    setEmp({
      id: "",
      name: "",
      department: "",
      salary: ""
    });
  };

  return (
    <div style={{ width: "700px", margin: "20px auto", border: "2px solid black", padding: "20px", borderRadius: "10px" }}>

      <h2 align="center">Employee Form</h2>

      <form onSubmit={handleSubmit}>

        Employee ID :
        <input
          type="text"
          name="id"
          value={emp.id}
          onChange={handleChange}
          required
        />
        <br /><br />

        Employee Name :
        <input
          type="text"
          name="name"
          value={emp.name}
          onChange={handleChange}
          required
        />
        <br /><br />

        Department :
        <input
          type="text"
          name="department"
          value={emp.department}
          onChange={handleChange}
          required
        />
        <br /><br />

        Salary :
        <input
          type="number"
          name="salary"
          value={emp.salary}
          onChange={handleChange}
          required
        />
        <br /><br />

        <button type="submit">Add Employee</button>

        &nbsp;&nbsp;

        <button type="button" onClick={handleClear}>
          Clear
        </button>

      </form>

      <hr />

      <h2 align="center">All Employees</h2>

      <table border="2" cellPadding="8" style={{ width: "100%", textAlign: "center" }}>

        <thead>
          <tr>
            <th>Employee ID</th>
            <th>Employee Name</th>
            <th>Department</th>
            <th>Salary</th>
          </tr>
        </thead>

        <tbody>

          {allEmp.map((e, index) => (
            <tr key={index}>
              <td>{e.id}</td>
              <td>{e.name}</td>
              <td>{e.department}</td>
              <td>{e.salary}</td>
            </tr>
          ))}

        </tbody>

      </table>

    </div>
  );
};

export default EmployeeForm;