import React, { useState } from "react";

const ContactForm = () => {

  const [allContact, setAllContact] = useState([]);

  const [contact, setContact] = useState({
    id: "",
    name: "",
    email: "",
    mobile: "",
    subject: "",
    message: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setContact({
      ...contact,
      [name]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setAllContact([...allContact, contact]);

    alert("Contact Submitted Successfully");

    handleClear();
  };

  const handleClear = () => {
    setContact({
      id: "",
      name: "",
      email: "",
      mobile: "",
      subject: "",
      message: ""
    });
  };

  return (
    <div style={{ width: "800px", margin: "20px auto", border: "2px solid black", padding: "20px", borderRadius: "10px" }}>

      <h2 align="center">Contact Form</h2>

      <form onSubmit={handleSubmit}>

        Contact ID :
        <input
          type="text"
          name="id"
          value={contact.id}
          onChange={handleChange}
          required
        />
        <br /><br />

        Name :
        <input
          type="text"
          name="name"
          value={contact.name}
          onChange={handleChange}
          required
        />
        <br /><br />

        Email :
        <input
          type="email"
          name="email"
          value={contact.email}
          onChange={handleChange}
          required
        />
        <br /><br />

        Mobile :
        <input
          type="number"
          name="mobile"
          value={contact.mobile}
          onChange={handleChange}
          required
        />
        <br /><br />

        Subject :
        <input
          type="text"
          name="subject"
          value={contact.subject}
          onChange={handleChange}
          required
        />
        <br /><br />

        Message :
        <textarea
          name="message"
          value={contact.message}
          onChange={handleChange}
          required
        ></textarea>
        <br /><br />

        <button type="submit">Submit</button>
        &nbsp;&nbsp;
        <button type="button" onClick={handleClear}>Clear</button>

      </form>

      <hr />

      <h2 align="center">Contact Details</h2>

      <table border="2" cellPadding="8" style={{ width: "100%", textAlign: "center" }}>

        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Mobile</th>
            <th>Subject</th>
            <th>Message</th>
          </tr>
        </thead>

        <tbody>

          {allContact.map((c, index) => (
            <tr key={index}>
              <td>{c.id}</td>
              <td>{c.name}</td>
              <td>{c.email}</td>
              <td>{c.mobile}</td>
              <td>{c.subject}</td>
              <td>{c.message}</td>
            </tr>
          ))}

        </tbody>

      </table>

    </div>
  );
};

export default ContactForm;