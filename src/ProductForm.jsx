import React, { useState } from "react";

const ProductForm = () => {

  const [allProduct, setAllProduct] = useState([]);

  const [product, setProduct] = useState({
    id: "",
    name: "",
    category: "",
    price: ""
  });

  const handleChange = (e) => {
    const { name, value, type } = e.target;

    setProduct({
      ...product,
      [name]: type === "number" ? Number(value) : value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setAllProduct([...allProduct, product]);

    alert("Product Added Successfully");

    handleClear();
  };

  const handleClear = () => {
    setProduct({
      id: "",
      name: "",
      category: "",
      price: ""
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

      <h2 align="center">Product Form</h2>

      <form onSubmit={handleSubmit}>

        Product ID :
        <input
          type="text"
          name="id"
          value={product.id}
          onChange={handleChange}
          required
        />
        <br /><br />

        Product Name :
        <input
          type="text"
          name="name"
          value={product.name}
          onChange={handleChange}
          required
        />
        <br /><br />

        Category :
        <input
          type="text"
          name="category"
          value={product.category}
          onChange={handleChange}
          required
        />
        <br /><br />

        Price :
        <input
          type="number"
          name="price"
          value={product.price}
          onChange={handleChange}
          required
        />
        <br /><br />

        <button type="submit">Add Product</button>
        &nbsp;&nbsp;
        <button type="button" onClick={handleClear}>Clear</button>

      </form>

      <hr />

      <h2 align="center">All Products</h2>

      <table
        border="2"
        cellPadding="8"
        style={{ width: "100%", textAlign: "center" }}
      >

        <thead>
          <tr>
            <th>Product ID</th>
            <th>Product Name</th>
            <th>Category</th>
            <th>Price</th>
          </tr>
        </thead>

        <tbody>

          {allProduct.map((p, index) => (
            <tr key={index}>
              <td>{p.id}</td>
              <td>{p.name}</td>
              <td>{p.category}</td>
              <td>₹ {p.price}</td>
            </tr>
          ))}

        </tbody>

      </table>

    </div>
  );
};

export default ProductForm;