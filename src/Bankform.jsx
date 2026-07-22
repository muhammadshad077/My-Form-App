import React, { useState } from "react";

const BankForm = () => {

  const [allBank, setAllBank] = useState([]);

  const [bank, setBank] = useState({
    accountNo: "",
    holderName: "",
    ifsc: "",
    balance: ""
  });

  const handleChange = (e) => {
    const { name, value, type } = e.target;

    setBank({
      ...bank,
      [name]: type === "number" ? Number(value) : value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setAllBank([...allBank, bank]);

    alert("Bank Account Added Successfully");

    handleClear();
  };

  const handleClear = () => {
    setBank({
      accountNo: "",
      holderName: "",
      ifsc: "",
      balance: ""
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

      <h2 align="center">Bank Form</h2>

      <form onSubmit={handleSubmit}>

        Account No :
        <input
          type="text"
          name="accountNo"
          value={bank.accountNo}
          onChange={handleChange}
          required
        />
        <br /><br />

        Account Holder :
        <input
          type="text"
          name="holderName"
          value={bank.holderName}
          onChange={handleChange}
          required
        />
        <br /><br />

        IFSC Code :
        <input
          type="text"
          name="ifsc"
          value={bank.ifsc}
          onChange={handleChange}
          required
        />
        <br /><br />

        Balance :
        <input
          type="number"
          name="balance"
          value={bank.balance}
          onChange={handleChange}
          required
        />
        <br /><br />

        <button type="submit">Add Account</button>
        &nbsp;&nbsp;
        <button type="button" onClick={handleClear}>
          Clear
        </button>

      </form>

      <hr />

      <h2 align="center">All Bank Accounts</h2>

      <table
        border="2"
        cellPadding="8"
        style={{ width: "100%", textAlign: "center" }}
      >

        <thead>
          <tr>
            <th>Account No</th>
            <th>Account Holder</th>
            <th>IFSC Code</th>
            <th>Balance</th>
          </tr>
        </thead>

        <tbody>

          {allBank.map((b, index) => (
            <tr key={index}>
              <td>{b.accountNo}</td>
              <td>{b.holderName}</td>
              <td>{b.ifsc}</td>
              <td>₹ {b.balance}</td>
            </tr>
          ))}

        </tbody>

      </table>

    </div>
  );
};

export default BankForm;