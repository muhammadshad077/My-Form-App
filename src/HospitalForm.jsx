import React, { useState } from "react";

const HospitalForm = () => {

  const [allPatient, setAllPatient] = useState([]);

  const [patient, setPatient] = useState({
    patientId: "",
    patientName: "",
    age: "",
    gender: "",
    disease: "",
    doctor: "",
    roomNo: "",
    mobile: ""
  });

  const handleChange = (e) => {
    const { name, value, type } = e.target;

    setPatient({
      ...patient,
      [name]: type === "number" ? Number(value) : value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setAllPatient([...allPatient, patient]);

    alert("Patient Added Successfully");

    handleClear();
  };

  const handleClear = () => {
    setPatient({
      patientId: "",
      patientName: "",
      age: "",
      gender: "",
      disease: "",
      doctor: "",
      roomNo: "",
      mobile: ""
    });
  };

  return (
    <div style={{ width: "850px", margin: "20px auto", border: "2px solid black", padding: "20px", borderRadius: "10px" }}>

      <h2 align="center">Hospital Form</h2>

      <form onSubmit={handleSubmit}>

        Patient ID :
        <input type="text" name="patientId" value={patient.patientId} onChange={handleChange} required />

        &nbsp;&nbsp;&nbsp;

        Patient Name :
        <input type="text" name="patientName" value={patient.patientName} onChange={handleChange} required />

        <br /><br />

        Age :
        <input type="number" name="age" value={patient.age} onChange={handleChange} required />

        &nbsp;&nbsp;&nbsp;

        Gender :
        <input type="text" name="gender" value={patient.gender} onChange={handleChange} required />

        <br /><br />

        Disease :
        <input type="text" name="disease" value={patient.disease} onChange={handleChange} required />

        &nbsp;&nbsp;&nbsp;

        Doctor :
        <input type="text" name="doctor" value={patient.doctor} onChange={handleChange} required />

        <br /><br />

        Room No :
        <input type="text" name="roomNo" value={patient.roomNo} onChange={handleChange} required />

        &nbsp;&nbsp;&nbsp;

        Mobile :
        <input type="number" name="mobile" value={patient.mobile} onChange={handleChange} required />

        <br /><br />

        <button type="submit">Add Patient</button>

        &nbsp;&nbsp;

        <button type="button" onClick={handleClear}>Clear</button>

      </form>

      <hr />

      <h2 align="center">Patient Records</h2>

      <table border="2" cellPadding="8" style={{ width: "100%", textAlign: "center" }}>

        <thead>
          <tr>
            <th>Patient ID</th>
            <th>Patient Name</th>
            <th>Age</th>
            <th>Gender</th>
            <th>Disease</th>
            <th>Doctor</th>
            <th>Room No</th>
            <th>Mobile</th>
          </tr>
        </thead>

        <tbody>

          {allPatient.map((p, index) => (
            <tr key={index}>
              <td>{p.patientId}</td>
              <td>{p.patientName}</td>
              <td>{p.age}</td>
              <td>{p.gender}</td>
              <td>{p.disease}</td>
              <td>{p.doctor}</td>
              <td>{p.roomNo}</td>
              <td>{p.mobile}</td>
            </tr>
          ))}

        </tbody>

      </table>

    </div>
  );
};

export default HospitalForm;