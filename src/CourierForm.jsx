import React, { useState } from "react";

const CourierForm = () => {

  const [allCourier, setAllCourier] = useState([]);

  const [courier, setCourier] = useState({
    courierId: "",
    senderName: "",
    receiverName: "",
    source: "",
    destination: "",
    weight: "",
    deliveryDate: "",
    charges: ""
  });

  const handleChange = (e) => {
    const { name, value, type } = e.target;

    setCourier({
      ...courier,
      [name]: type === "number" ? Number(value) : value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setAllCourier([...allCourier, courier]);

    alert("Courier Added Successfully");

    handleClear();
  };

  const handleClear = () => {
    setCourier({
      courierId: "",
      senderName: "",
      receiverName: "",
      source: "",
      destination: "",
      weight: "",
      deliveryDate: "",
      charges: ""
    });
  };

  return (
    <div style={{ width: "900px", margin: "20px auto", border: "2px solid black", padding: "20px", borderRadius: "10px" }}>

      <h2 align="center">Courier Form</h2>

      <form onSubmit={handleSubmit}>

        Courier ID :
        <input type="text" name="courierId" value={courier.courierId} onChange={handleChange} required />

        &nbsp;&nbsp;&nbsp;

        Sender Name :
        <input type="text" name="senderName" value={courier.senderName} onChange={handleChange} required />

        <br /><br />

        Receiver Name :
        <input type="text" name="receiverName" value={courier.receiverName} onChange={handleChange} required />

        &nbsp;&nbsp;&nbsp;

        Source :
        <input type="text" name="source" value={courier.source} onChange={handleChange} required />

        <br /><br />

        Destination :
        <input type="text" name="destination" value={courier.destination} onChange={handleChange} required />

        &nbsp;&nbsp;&nbsp;

        Weight (kg) :
        <input type="number" name="weight" value={courier.weight} onChange={handleChange} required />

        <br /><br />

        Delivery Date :
        <input type="date" name="deliveryDate" value={courier.deliveryDate} onChange={handleChange} required />

        &nbsp;&nbsp;&nbsp;

        Charges :
        <input type="number" name="charges" value={courier.charges} onChange={handleChange} required />

        <br /><br />

        <button type="submit">Add Courier</button>

        &nbsp;&nbsp;

        <button type="button" onClick={handleClear}>Clear</button>

      </form>

      <hr />

      <h2 align="center">Courier Records</h2>

      <table border="2" cellPadding="8" style={{ width: "100%", textAlign: "center" }}>

        <thead>
          <tr>
            <th>Courier ID</th>
            <th>Sender Name</th>
            <th>Receiver Name</th>
            <th>Source</th>
            <th>Destination</th>
            <th>Weight (kg)</th>
            <th>Delivery Date</th>
            <th>Charges (₹)</th>
          </tr>
        </thead>

        <tbody>

          {allCourier.map((c, index) => (
            <tr key={index}>
              <td>{c.courierId}</td>
              <td>{c.senderName}</td>
              <td>{c.receiverName}</td>
              <td>{c.source}</td>
              <td>{c.destination}</td>
              <td>{c.weight}</td>
              <td>{c.deliveryDate}</td>
              <td>₹ {c.charges}</td>
            </tr>
          ))}

        </tbody>

      </table>

    </div>
  );
};

export default CourierForm;