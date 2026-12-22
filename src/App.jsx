import { useState } from "react";
import "./App.css";

function App() {
  const [formData, setFormData] = useState({
    fullName: "",
    mobile: "",
    date: "",
    kittiyaVeed: "",
    kittathaVeed: "",
    kayariyaVeed: "",
    rupees: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const message = `
NEW FORM SUBMISSION

Full Name: ${formData.fullName}
Mobile: ${formData.mobile}
Date: ${formData.date}
Kittiya Veed: ${formData.kittiyaVeed}
Kittatha Veed: ${formData.kittathaVeed}
Kayariya Veed: ${formData.kayariyaVeed}
Rupees: ₹${formData.rupees}
`;

    const whatsappURL = `https://wa.me/919847131346?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank");
  };

  return (
    <div className="container">
      <form className="form-box" onSubmit={handleSubmit}>
        <h2>Details Form</h2>

        <label>Full Name</label>
        <input
          type="text"
          name="fullName"
          placeholder="Enter full name"
          value={formData.fullName}
          onChange={handleChange}
          required
        />

        <label>Mobile Number</label>
        <input
          type="tel"
          name="mobile"
          placeholder="Enter mobile number"
          value={formData.mobile}
          onChange={handleChange}
          required
        />

        <label>Date</label>
        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          required
        />

        <label>കിട്ടിയ വീട്</label>
        <input
          type="number"
          name="kittiyaVeed"
          value={formData.kittiyaVeed}
          onChange={handleChange}
        />

        <label>കിട്ടാത്ത വീട്</label>
        <input
          type="number"
          name="kittathaVeed"
          value={formData.kittathaVeed}
          onChange={handleChange}
        />

        <label>കയറിയ വീട്</label>
        <input
          type="number"
          name="kayariyaVeed"
          value={formData.kayariyaVeed}
          onChange={handleChange}
        />

        <label>തുക (₹)</label>
        <input
          type="number"
          name="rupees"
          placeholder="Enter amount"
          value={formData.rupees}
          onChange={handleChange}
        />

        <button type="submit">Send to WhatsApp</button>
      </form>
    </div>
  );
}

export default App;