import React, { useState } from "react";

const FeedbackForm = () => {

  const [allFeedback, setAllFeedback] = useState([]);

  const [feedback, setFeedback] = useState({
    id: "",
    name: "",
    email: "",
    rating: "",
    feedback: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFeedback({
      ...feedback,
      [name]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setAllFeedback([...allFeedback, feedback]);

    alert("Feedback Submitted Successfully");

    handleClear();
  };

  const handleClear = () => {
    setFeedback({
      id: "",
      name: "",
      email: "",
      rating: "",
      feedback: ""
    });
  };

  return (
    <div style={{ width: "750px", margin: "20px auto", border: "2px solid black", padding: "20px", borderRadius: "10px" }}>

      <h2 align="center">Feedback Form</h2>

      <form onSubmit={handleSubmit}>

        Feedback ID :
        <input type="text" name="id" value={feedback.id} onChange={handleChange} required />

        &nbsp;&nbsp;&nbsp;

        Name :
        <input type="text" name="name" value={feedback.name} onChange={handleChange} required />

        <br /><br />

        Email :
        <input type="email" name="email" value={feedback.email} onChange={handleChange} required />

        &nbsp;&nbsp;&nbsp;

        Rating :
        <input type="number" name="rating" value={feedback.rating} onChange={handleChange} min="1" max="5" required />

        <br /><br />

        Feedback :
        <textarea name="feedback" value={feedback.feedback} onChange={handleChange} rows="3" cols="40" required></textarea>

        <br /><br />

        <button type="submit">Submit Feedback</button>

        &nbsp;&nbsp;

        <button type="button" onClick={handleClear}>Clear</button>

      </form>

      <hr />

      <h2 align="center">All Feedback</h2>

      <table border="2" cellPadding="8" style={{ width: "100%", textAlign: "center" }}>

        <thead>
          <tr>
            <th>Feedback ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Rating</th>
            <th>Feedback</th>
          </tr>
        </thead>

        <tbody>

          {allFeedback.map((f, index) => (
            <tr key={index}>
              <td>{f.id}</td>
              <td>{f.name}</td>
              <td>{f.email}</td>
              <td>{f.rating}</td>
              <td>{f.feedback}</td>
            </tr>
          ))}

        </tbody>

      </table>

    </div>
  );
};

export default FeedbackForm;