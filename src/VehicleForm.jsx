import React, { useState } from "react";

const VehicleForm = () => {

  const [allVehicle, setAllVehicle] = useState([]);

  const [vehicle, setVehicle] = useState({
    vehicleNo: "",
    ownerName: "",
    vehicleType: "",
    company: "",
    model: "",
    color: "",
    fuelType: "",
    price: ""
  });

  const handleChange = (e) => {
    const { name, value, type } = e.target;

    setVehicle({
      ...vehicle,
      [name]: type === "number" ? Number(value) : value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setAllVehicle([...allVehicle, vehicle]);

    alert("Vehicle Added Successfully");

    handleClear();
  };

  const handleClear = () => {
    setVehicle({
      vehicleNo: "",
      ownerName: "",
      vehicleType: "",
      company: "",
      model: "",
      color: "",
      fuelType: "",
      price: ""
    });
  };

  return (
    <div style={{ width: "900px", margin: "20px auto", border: "2px solid black", padding: "20px", borderRadius: "10px" }}>

      <h2 align="center">Vehicle Form</h2>

      <form onSubmit={handleSubmit}>

        Vehicle No :
        <input type="text" name="vehicleNo" value={vehicle.vehicleNo} onChange={handleChange} required />

        &nbsp;&nbsp;&nbsp;

        Owner Name :
        <input type="text" name="ownerName" value={vehicle.ownerName} onChange={handleChange} required />

        <br /><br />

        Vehicle Type :
        <input type="text" name="vehicleType" value={vehicle.vehicleType} onChange={handleChange} required />

        &nbsp;&nbsp;&nbsp;

        Company :
        <input type="text" name="company" value={vehicle.company} onChange={handleChange} required />

        <br /><br />

        Model :
        <input type="text" name="model" value={vehicle.model} onChange={handleChange} required />

        &nbsp;&nbsp;&nbsp;

        Color :
        <input type="text" name="color" value={vehicle.color} onChange={handleChange} required />

        <br /><br />

        Fuel Type :
        <input type="text" name="fuelType" value={vehicle.fuelType} onChange={handleChange} required />

        &nbsp;&nbsp;&nbsp;

        Price :
        <input type="number" name="price" value={vehicle.price} onChange={handleChange} required />

        <br /><br />

        <button type="submit">Add Vehicle</button>

        &nbsp;&nbsp;

        <button type="button" onClick={handleClear}>Clear</button>

      </form>

      <hr />

      <h2 align="center">Vehicle Records</h2>

      <table border="2" cellPadding="8" style={{ width: "100%", textAlign: "center" }}>

        <thead>
          <tr>
            <th>Vehicle No</th>
            <th>Owner Name</th>
            <th>Vehicle Type</th>
            <th>Company</th>
            <th>Model</th>
            <th>Color</th>
            <th>Fuel Type</th>
            <th>Price</th>
          </tr>
        </thead>

        <tbody>

          {allVehicle.map((v, index) => (
            <tr key={index}>
              <td>{v.vehicleNo}</td>
              <td>{v.ownerName}</td>
              <td>{v.vehicleType}</td>
              <td>{v.company}</td>
              <td>{v.model}</td>
              <td>{v.color}</td>
              <td>{v.fuelType}</td>
              <td>₹ {v.price}</td>
            </tr>
          ))}

        </tbody>

      </table>

    </div>
  );
};

export default VehicleForm;