import React, { useState } from "react";

const HotelBookingForm = () => {

  const [allBooking, setAllBooking] = useState([]);

  const [booking, setBooking] = useState({
    bookingId: "",
    customerName: "",
    hotelName: "",
    roomType: "",
    checkIn: "",
    checkOut: "",
    mobile: "",
    amount: ""
  });

  const handleChange = (e) => {
    const { name, value, type } = e.target;

    setBooking({
      ...booking,
      [name]: type === "number" ? Number(value) : value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setAllBooking([...allBooking, booking]);

    alert("Hotel Booked Successfully");

    handleClear();
  };

  const handleClear = () => {
    setBooking({
      bookingId: "",
      customerName: "",
      hotelName: "",
      roomType: "",
      checkIn: "",
      checkOut: "",
      mobile: "",
      amount: ""
    });
  };

  return (
    <div style={{ width: "900px", margin: "20px auto", border: "2px solid black", padding: "20px", borderRadius: "10px" }}>

      <h2 align="center">Hotel Booking Form</h2>

      <form onSubmit={handleSubmit}>

        Booking ID :
        <input type="text" name="bookingId" value={booking.bookingId} onChange={handleChange} required />

        &nbsp;&nbsp;&nbsp;

        Customer Name :
        <input type="text" name="customerName" value={booking.customerName} onChange={handleChange} required />

        <br /><br />

        Hotel Name :
        <input type="text" name="hotelName" value={booking.hotelName} onChange={handleChange} required />

        &nbsp;&nbsp;&nbsp;

        Room Type :
        <input type="text" name="roomType" value={booking.roomType} onChange={handleChange} required />

        <br /><br />

        Check In :
        <input type="date" name="checkIn" value={booking.checkIn} onChange={handleChange} required />

        &nbsp;&nbsp;&nbsp;

        Check Out :
        <input type="date" name="checkOut" value={booking.checkOut} onChange={handleChange} required />

        <br /><br />

        Mobile :
        <input type="number" name="mobile" value={booking.mobile} onChange={handleChange} required />

        &nbsp;&nbsp;&nbsp;

        Amount :
        <input type="number" name="amount" value={booking.amount} onChange={handleChange} required />

        <br /><br />

        <button type="submit">Book Hotel</button>

        &nbsp;&nbsp;

        <button type="button" onClick={handleClear}>Clear</button>

      </form>

      <hr />

      <h2 align="center">Hotel Booking Records</h2>

      <table border="2" cellPadding="8" style={{ width: "100%", textAlign: "center" }}>

        <thead>
          <tr>
            <th>Booking ID</th>
            <th>Customer Name</th>
            <th>Hotel Name</th>
            <th>Room Type</th>
            <th>Check In</th>
            <th>Check Out</th>
            <th>Mobile</th>
            <th>Amount</th>
          </tr>
        </thead>

        <tbody>

          {allBooking.map((b, index) => (
            <tr key={index}>
              <td>{b.bookingId}</td>
              <td>{b.customerName}</td>
              <td>{b.hotelName}</td>
              <td>{b.roomType}</td>
              <td>{b.checkIn}</td>
              <td>{b.checkOut}</td>
              <td>{b.mobile}</td>
              <td>₹ {b.amount}</td>
            </tr>
          ))}

        </tbody>

      </table>

    </div>
  );
};

export default HotelBookingForm;