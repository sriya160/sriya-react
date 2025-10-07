import React, { useState } from 'react';

function FormExample() {
  // Step 1: Create state variables
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  // Step 2: Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  // Step 3: Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault(); // Prevent page reload
    console.log('Form submitted:', formData);
    alert(`Thank you, ${formData.name}! Your message has been sent.`);
  };

  return (
    <div style={{ margin: '30px', maxWidth: '400px' }}>
      <h2>Contact Form</h2>
      <form onSubmit={handleSubmit}>
        {/* Name Field */}
        <label>Name:</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
        />
        <br /><br />

        {/* Email Field */}
        <label>Email:</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
        />
        <br /><br />

        {/* Message Field */}
        <label>Message:</label>
        <textarea
          name="message"
          value={formData.message}
          onChange={handleChange}
          required
        />
        <br /><br />

        {/* Submit Button */}
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default FormExample;
