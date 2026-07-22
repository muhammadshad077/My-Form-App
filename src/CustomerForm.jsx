import React, { useState } from "react";

const CustomerForm = () => {

  const [allCustomer, setAllCustomer] = useState([]);

  const [customer, setCustomer] = useState({
    id: "",
    name: "",
    mobile: "",
    city: ""
  });

  const handleChange = (e) => {
    const { name, value, type } = e.target;

    setCustomer({
      ...customer,
      [name]: type === "number" ? Number(value) : value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setAllCustomer([...allCustomer, customer]);

    alert("Customer Added Successfully");

    handleClear();
  };

  const handleClear = () => {
    setCustomer({
      id: "",
      name: "",
      mobile: "",
      city: ""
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

      <h2 align="center">Customer Form</h2>

      <form onSubmit={handleSubmit}>

        Customer ID :
        <input
          type="text"
          name="id"
          value={customer.id}
          onChange={handleChange}
          required
        />
        <br /><br />

        Customer Name :
        <input
          type="text"
          name="name"
          value={customer.name}
          onChange={handleChange}
          required
        />
        <br /><br />

        Mobile :
        <input
          type="number"
          name="mobile"
          value={customer.mobile}
          onChange={handleChange}
          required
        />
        <br /><br />

        City :
        <input
          type="text"
          name="city"
          value={customer.city}
          onChange={handleChange}
          required
        />
        <br /><br />

        <button type="submit">Add Customer</button>
        &nbsp;&nbsp;
        <button type="button" onClick={handleClear}>
          Clear
        </button>

      </form>

      <hr />

      <h2 align="center">All Customers</h2>

      <table
        border="2"
        cellPadding="8"
        style={{ width: "100%", textAlign: "center" }}
      >

        <thead>
          <tr>
            <th>Customer ID</th>
            <th>Customer Name</th>
            <th>Mobile</th>
            <th>City</th>
          </tr>
        </thead>

        <tbody>

          {allCustomer.map((c, index) => (
            <tr key={index}>
              <td>{c.id}</td>
              <td>{c.name}</td>
              <td>{c.mobile}</td>
              <td>{c.city}</td>
            </tr>
          ))}

        </tbody>

      </table>

    </div>
  );
};

export default CustomerForm;