import React, { useState } from "react";

const GymMembershipForm = () => {

  const [allMembers, setAllMembers] = useState([]);

  const [member, setMember] = useState({
    memberId: "",
    memberName: "",
    age: "",
    gender: "",
    mobile: "",
    plan: "",
    joiningDate: "",
    fees: ""
  });

  const handleChange = (e) => {
    const { name, value, type } = e.target;

    setMember({
      ...member,
      [name]: type === "number" ? Number(value) : value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setAllMembers([...allMembers, member]);

    alert("Member Added Successfully");

    handleClear();
  };

  const handleClear = () => {
    setMember({
      memberId: "",
      memberName: "",
      age: "",
      gender: "",
      mobile: "",
      plan: "",
      joiningDate: "",
      fees: ""
    });
  };

  return (
    <div style={{ width: "900px", margin: "20px auto", border: "2px solid black", padding: "20px", borderRadius: "10px" }}>

      <h2 align="center">Gym Membership Form</h2>

      <form onSubmit={handleSubmit}>

        Member ID :
        <input type="text" name="memberId" value={member.memberId} onChange={handleChange} required />

        &nbsp;&nbsp;&nbsp;

        Member Name :
        <input type="text" name="memberName" value={member.memberName} onChange={handleChange} required />

        <br /><br />

        Age :
        <input type="number" name="age" value={member.age} onChange={handleChange} required />

        &nbsp;&nbsp;&nbsp;

        Gender :
        <input type="text" name="gender" value={member.gender} onChange={handleChange} required />

        <br /><br />

        Mobile :
        <input type="number" name="mobile" value={member.mobile} onChange={handleChange} required />

        &nbsp;&nbsp;&nbsp;

        Membership Plan :
        <input type="text" name="plan" value={member.plan} onChange={handleChange} required />

        <br /><br />

        Joining Date :
        <input type="date" name="joiningDate" value={member.joiningDate} onChange={handleChange} required />

        &nbsp;&nbsp;&nbsp;

        Fees :
        <input type="number" name="fees" value={member.fees} onChange={handleChange} required />

        <br /><br />

        <button type="submit">Add Member</button>

        &nbsp;&nbsp;

        <button type="button" onClick={handleClear}>Clear</button>

      </form>

      <hr />

      <h2 align="center">Gym Member Records</h2>

      <table border="2" cellPadding="8" style={{ width: "100%", textAlign: "center" }}>

        <thead>
          <tr>
            <th>Member ID</th>
            <th>Member Name</th>
            <th>Age</th>
            <th>Gender</th>
            <th>Mobile</th>
            <th>Membership Plan</th>
            <th>Joining Date</th>
            <th>Fees</th>
          </tr>
        </thead>

        <tbody>

          {allMembers.map((m, index) => (
            <tr key={index}>
              <td>{m.memberId}</td>
              <td>{m.memberName}</td>
              <td>{m.age}</td>
              <td>{m.gender}</td>
              <td>{m.mobile}</td>
              <td>{m.plan}</td>
              <td>{m.joiningDate}</td>
              <td>₹ {m.fees}</td>
            </tr>
          ))}

        </tbody>

      </table>

    </div>
  );
};

export default GymMembershipForm;