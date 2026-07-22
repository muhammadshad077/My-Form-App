import React, { useState } from "react";

const StudentForm = () => {

  const [allStudent, setAllStudent] = useState([]);

  const [student, setStudent] = useState({ prn: "",  name: "", email: "", m1: "",  m2: "",  m3: "",   total: "",  percentage: "" }); 
   
  const handleChange = (e) => {
    const { name, value, type } = e.target;

    setStudent({ ...student,  [name]: type === "number" ? Number(value) : value });   

  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const total = student.m1 + student.m2 + student.m3;

    const percentage = ((total / 300) * 100).toFixed(2);

    const newStudent = { ...student, total, percentage };

    setAllStudent([...allStudent, newStudent]);

    alert("Student Added Successfully");

    handleClear();
  };

  const handleClear = () => {
    setStudent({
      prn: "",  name: "", email: "", m1: "",  m2: "",  m3: "",   total: "",  percentage: ""
    });
  };

  return (
    <div
      style={{
        width: "700px",
        margin: "20px auto",
        border: "2px solid black",
        padding: "20px",
        borderRadius: "10px"
      }}
    >
      <h2 align="center">Student Form</h2>

      <form onSubmit={handleSubmit}>

        PRN : <input  type="text"  name="prn"  value={student.prn} onChange={handleChange} required /> <br /><br />
        Name : <input type="text"  name="name"  value={student.name}  onChange={handleChange} required /> <br /><br />
        Email : <input type="email"  name="email"  value={student.email}  onChange={handleChange} required /> <br /><br />
        M1 : <input type="number" name="m1"  value={student.m1}  onChange={handleChange} required /> <br /><br />
        M2 : <input type="number"  name="m2"  value={student.m2}  onChange={handleChange} required /> <br /><br />
        M3 : <input type="number"  name="m3"  value={student.m3}  onChange={handleChange} required /> <br /><br />
        
        <button type="submit">Add Student</button>

        <button type="button" onClick={handleClear}>
          Clear
        </button>

      </form>

      <hr />

      <h2 align="center">All Students</h2>

      <table border="2" cellPadding="8" style={{ width: "100%", textAlign: "center" }}>

        <thead>
          <tr>
            <th>PRN</th>
            <th>Name</th>
            <th>Email</th>
            <th>M1</th>
            <th>M2</th>
            <th>M3</th>
            <th>Total</th>
            <th>Percentage</th>
          </tr>
        </thead>

        <tbody>

          {
            allStudent.map((s, index) => (

              <tr key={index}>

                <td>{s.prn}</td>
                <td>{s.name}</td>
                <td>{s.email}</td>
                <td>{s.m1}</td>
                <td>{s.m2}</td>
                <td>{s.m3}</td>
                <td>{s.total}</td>
                <td>{s.percentage}%</td>

              </tr>

            ))
          }

        </tbody>

      </table>

    </div>
  );
};

export default StudentForm;