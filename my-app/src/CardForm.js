import { useState } from "react";
import "./CardForm.css";

function CardForm({ onConfirm }) {
  const [formData, setFormData] = useState({
    name: "",
    number: "",
    expMonth: "",
    expYear: "",
    cvc: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    let newValue = value;

    // NAME: only letters and spaces, maximum 20 characters
    if (name === "name") {
      newValue = value
        .replace(/[^a-zA-Z\s]/g, "")
        .slice(0, 20);
    }

    // CARD NUMBER: only numbers, maximum 16 digits
    if (name === "number") {
      newValue = value
        .replace(/\D/g, "")
        .slice(0, 16);
    }

    // EXPIRY MONTH: only numbers, maximum 2 digits
    if (name === "expMonth") {
      newValue = value
        .replace(/\D/g, "")
        .slice(0, 2);
    }

    // EXPIRY YEAR: only numbers, maximum 2 digits
    if (name === "expYear") {
      newValue = value
        .replace(/\D/g, "")
        .slice(0, 2);
    }

    // CVC: only numbers, maximum 3 digits
    if (name === "cvc") {
      newValue = value
        .replace(/\D/g, "")
        .slice(0, 3);
    }

    setFormData({
      ...formData,
      [name]: newValue,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    onConfirm(formData);
  };

  return (
    <div className="form-container">
      <h2>Payment Details</h2>

      <form onSubmit={handleSubmit}>

        {/* CARDHOLDER NAME */}
        <label>Cardholder Name</label>

        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          maxLength={20}
          placeholder="Your Name"
          required
        />

        <small>
          {formData.name.length}/20 characters
        </small>


        {/* CARD NUMBER */}
        <label>Card Number</label>

        <input
          type="text"
          name="number"
          value={formData.number}
          onChange={handleChange}
          maxLength={16}
          placeholder="1234567890123456"
          inputMode="numeric"
          required
        />


        {/* EXPIRY AND CVC */}
        <div className="expiry-row">

          {/* MONTH */}
          <div>
            <label>Expiry Month</label>

            <input
              type="text"
              name="expMonth"
              value={formData.expMonth}
              onChange={handleChange}
              maxLength={2}
              placeholder="MM"
              inputMode="numeric"
              required
            />
          </div>


          {/* YEAR */}
          <div>
            <label>Expiry Year</label>

            <input
              type="text"
              name="expYear"
              value={formData.expYear}
              onChange={handleChange}
              maxLength={2}
              placeholder="YY"
              inputMode="numeric"
              required
            />
          </div>


          {/* CVC */}
          <div>
            <label>CVC</label>

            <input
              type="text"
              name="cvc"
              value={formData.cvc}
              onChange={handleChange}
              maxLength={3}
              placeholder="123"
              inputMode="numeric"
              required
            />
          </div>

        </div>


        {/* CONFIRM BUTTON */}
        <button type="submit">
          Confirm Payment
        </button>

      </form>
    </div>
  );
}

export default CardForm;