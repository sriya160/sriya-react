import React, { useState } from "react";

const Form = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    gender: "",
    skills: [],
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (type === "checkbox") {
      setFormData((prev) => {
        if (checked) {
          return { ...prev, skills: [...prev.skills, value] };
        } else {
          return { ...prev, skills: prev.skills.filter((skill) => skill !== value) };
        }
      });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.includes("@")) newErrors.email = "Enter a valid email";
    if (formData.password.length < 6) newErrors.password = "Min 6 characters required";
    if (!formData.gender) newErrors.gender = "Select gender";
    if (formData.skills.length === 0) newErrors.skills = "Select at least one skill";
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
    } else {
      setErrors({});
      alert(`Form Submitted Successfully 🎉\n\n${JSON.stringify(formData, null, 2)}`);
      setFormData({ name: "", email: "", password: "", gender: "", skills: [] });
    }
  };

  return (
    <center>
    <form onSubmit={handleSubmit} className="form-container">
      <div className="form-group">
        <label>Name:</label>
        <input type="text" name="name" value={formData.name} onChange={handleChange} />
        {errors.name && <small className="error">{errors.name}</small>}
      </div>

      <div className="form-group">
        <label>Email:</label>
        <input type="email" name="email" value={formData.email} onChange={handleChange} />
        {errors.email && <small className="error">{errors.email}</small>}
      </div>

      <div className="form-group">
        <label>Password:</label>
        <input type="password" name="password" value={formData.password} onChange={handleChange} />
        {errors.password && <small className="error">{errors.password}</small>}
      </div>

      <div className="form-group">
        <label>Gender:</label>
        <label><input type="radio" name="gender" value="Male" onChange={handleChange} checked={formData.gender === "Male"} /> Male</label>
        <label><input type="radio" name="gender" value="Female" onChange={handleChange} checked={formData.gender === "Female"} /> Female</label>
        {errors.gender && <small className="error">{errors.gender}</small>}
      </div>

      <div className="form-group">
        <label>Skills:</label>
        <label><input type="checkbox" name="skills" value="React" onChange={handleChange} checked={formData.skills.includes("React")} /> React</label>
        <label><input type="checkbox" name="skills" value="Java" onChange={handleChange} checked={formData.skills.includes("Java")} /> Java</label>
        <label><input type="checkbox" name="skills" value="Python" onChange={handleChange} checked={formData.skills.includes("Python")} /> Python</label>
        {errors.skills && <small className="error">{errors.skills}</small>}
      </div>

      <button type="submit" className="btn">Submit</button>
    </form>
    </center>
  );
};

export default Form;
