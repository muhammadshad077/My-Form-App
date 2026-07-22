import React, { useState } from "react";

const MovieBookingForm = () => {

  const [allBooking, setAllBooking] = useState([]);

  const [booking, setBooking] = useState({
    bookingId: "",
    customerName: "",
    movieName: "",
    theatre: "",
    showTime: "",
    seatNo: "",
    tickets: "",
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

    alert("Movie Ticket Booked Successfully");

    handleClear();
  };

  const handleClear = () => {
    setBooking({
      bookingId: "",
      customerName: "",
      movieName: "",
      theatre: "",
      showTime: "",
      seatNo: "",
      tickets: "",
      amount: ""
    });
  };

  return (
    <div style={{ width: "900px", margin: "20px auto", border: "2px solid black", padding: "20px", borderRadius: "10px" }}>

      <h2 align="center">Movie Booking Form</h2>

      <form onSubmit={handleSubmit}>

        Booking ID :
        <input type="text" name="bookingId" value={booking.bookingId} onChange={handleChange} required />

        &nbsp;&nbsp;&nbsp;

        Customer Name :
        <input type="text" name="customerName" value={booking.customerName} onChange={handleChange} required />

        <br /><br />

        Movie Name :
        <input type="text" name="movieName" value={booking.movieName} onChange={handleChange} required />

        &nbsp;&nbsp;&nbsp;

        Theatre :
        <input type="text" name="theatre" value={booking.theatre} onChange={handleChange} required />

        <br /><br />

        Show Time :
        <input type="time" name="showTime" value={booking.showTime} onChange={handleChange} required />

        &nbsp;&nbsp;&nbsp;

        Seat No :
        <input type="text" name="seatNo" value={booking.seatNo} onChange={handleChange} required />

        <br /><br />

        No. of Tickets :
        <input type="number" name="tickets" value={booking.tickets} onChange={handleChange} required />

        &nbsp;&nbsp;&nbsp;

        Amount :
        <input type="number" name="amount" value={booking.amount} onChange={handleChange} required />

        <br /><br />

        <button type="submit">Book Ticket</button>

        &nbsp;&nbsp;

        <button type="button" onClick={handleClear}>Clear</button>

      </form>

      <hr />

      <h2 align="center">Movie Booking Records</h2>

      <table border="2" cellPadding="8" style={{ width: "100%", textAlign: "center" }}>

        <thead>
          <tr>
            <th>Booking ID</th>
            <th>Customer Name</th>
            <th>Movie Name</th>
            <th>Theatre</th>
            <th>Show Time</th>
            <th>Seat No</th>
            <th>Tickets</th>
            <th>Amount</th>
          </tr>
        </thead>

        <tbody>

          {allBooking.map((b, index) => (
            <tr key={index}>
              <td>{b.bookingId}</td>
              <td>{b.customerName}</td>
              <td>{b.movieName}</td>
              <td>{b.theatre}</td>
              <td>{b.showTime}</td>
              <td>{b.seatNo}</td>
              <td>{b.tickets}</td>
              <td>₹ {b.amount}</td>
            </tr>
          ))}

        </tbody>

      </table>

    </div>
  );
};

export default MovieBookingForm;