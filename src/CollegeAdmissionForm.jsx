import React, { useState } from "react";

const CollegeAdmissionForm = () => {

  const [allStudent, setAllStudent] = useState([]);

  const [student, setStudent] = useState({
    admissionNo: "",
    studentName: "",
    course: "",
    branch: "",
    year: "",
    mobile: "",
    email: "",
    fees: ""
  });

  const handleChange = (e) => {
    const { name, value, type } = e.target;

    setStudent({
      ...student,
      [name]: type === "number" ? Number(value) : value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setAllStudent([...allStudent, student]);

    alert("Admission Added Successfully");

    handleClear();
  };

  const handleClear = () => {
    setStudent({
      admissionNo: "",
      studentName: "",
      course: "",
      branch: "",
      year: "",
      mobile: "",
      email: "",
      fees: ""
    });
  };

  return (
    <div style={{ width: "900px", margin: "20px auto", border: "2px solid black", padding: "20px", borderRadius: "10px" }}>

      <h2 align="center">College Admission Form</h2>

      <form onSubmit={handleSubmit}>

        Admission No :
        <input type="text" name="admissionNo" value={student.admissionNo} onChange={handleChange} required />

        &nbsp;&nbsp;&nbsp;

        Student Name :
        <input type="text" name="studentName" value={student.studentName} onChange={handleChange} required />

        <br /><br />

        Course :
        <input type="text" name="course" value={student.course} onChange={handleChange} required />

        &nbsp;&nbsp;&nbsp;

        Branch :
        <input type="text" name="branch" value={student.branch} onChange={handleChange} required />

        <br /><br />

        Year :
        <input type="number" name="year" value={student.year} onChange={handleChange} required />

        &nbsp;&nbsp;&nbsp;

        Mobile :
        <input type="number" name="mobile" value={student.mobile} onChange={handleChange} required />

        <br /><br />

        Email :
        <input type="email" name="email" value={student.email} onChange={handleChange} required />

        &nbsp;&nbsp;&nbsp;

        Fees :
        <input type="number" name="fees" value={student.fees} onChange={handleChange} required />

        <br /><br />

        <button type="submit">Add Student</button>

        &nbsp;&nbsp;

        <button type="button" onClick={handleClear}>Clear</button>

      </form>

      <hr />

      <h2 align="center">Admission Records</h2>

      <table border="2" cellPadding="8" style={{ width: "100%", textAlign: "center" }}>

        <thead>
          <tr>
            <th>Admission No</th>
            <th>Student Name</th>
            <th>Course</th>
            <th>Branch</th>
            <th>Year</th>
            <th>Mobile</th>
            <th>Email</th>
            <th>Fees</th>
          </tr>
        </thead>

        <tbody>

          {allStudent.map((s, index) => (
            <tr key={index}>
              <td>{s.admissionNo}</td>
              <td>{s.studentName}</td>
              <td>{s.course}</td>
              <td>{s.branch}</td>
              <td>{s.year}</td>
              <td>{s.mobile}</td>
              <td>{s.email}</td>
              <td>₹ {s.fees}</td>
            </tr>
          ))}

        </tbody>

      </table>

    </div>
  );
};

export default CollegeAdmissionForm;