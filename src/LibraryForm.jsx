import React, { useState } from "react";

const LibraryForm = () => {

  const [allBooks, setAllBooks] = useState([]);

  const [book, setBook] = useState({
    bookId: "",
    bookName: "",
    author: "",
    category: "",
    quantity: "",
    price: ""
  });

  const handleChange = (e) => {
    const { name, value, type } = e.target;

    setBook({
      ...book,
      [name]: type === "number" ? Number(value) : value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setAllBooks([...allBooks, book]);

    alert("Book Added Successfully");

    handleClear();
  };

  const handleClear = () => {
    setBook({
      bookId: "",
      bookName: "",
      author: "",
      category: "",
      quantity: "",
      price: ""
    });
  };

  return (
    <div style={{ width: "850px", margin: "20px auto", border: "2px solid black", padding: "20px", borderRadius: "10px" }}>

      <h2 align="center">Library Form</h2>

      <form onSubmit={handleSubmit}>

        Book ID :
        <input type="text" name="bookId" value={book.bookId} onChange={handleChange} required />

        &nbsp;&nbsp;&nbsp;

        Book Name :
        <input type="text" name="bookName" value={book.bookName} onChange={handleChange} required />

        <br /><br />

        Author :
        <input type="text" name="author" value={book.author} onChange={handleChange} required />

        &nbsp;&nbsp;&nbsp;

        Category :
        <input type="text" name="category" value={book.category} onChange={handleChange} required />

        <br /><br />

        Quantity :
        <input type="number" name="quantity" value={book.quantity} onChange={handleChange} required />

        &nbsp;&nbsp;&nbsp;

        Price :
        <input type="number" name="price" value={book.price} onChange={handleChange} required />

        <br /><br />

        <button type="submit">Add Book</button>

        &nbsp;&nbsp;

        <button type="button" onClick={handleClear}>Clear</button>

      </form>

      <hr />

      <h2 align="center">Library Records</h2>

      <table border="2" cellPadding="8" style={{ width: "100%", textAlign: "center" }}>

        <thead>
          <tr>
            <th>Book ID</th>
            <th>Book Name</th>
            <th>Author</th>
            <th>Category</th>
            <th>Quantity</th>
            <th>Price</th>
          </tr>
        </thead>

        <tbody>

          {allBooks.map((b, index) => (
            <tr key={index}>
              <td>{b.bookId}</td>
              <td>{b.bookName}</td>
              <td>{b.author}</td>
              <td>{b.category}</td>
              <td>{b.quantity}</td>
              <td>₹ {b.price}</td>
            </tr>
          ))}

        </tbody>

      </table>

    </div>
  );
};

export default LibraryForm;