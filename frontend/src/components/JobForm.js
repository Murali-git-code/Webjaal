import React, { useState } from "react";
import axios from "axios";

function JobForm() {
  const [form, setForm] = useState({ name: "", gmail: "", phone: "" });
  const [resume, setResume] = useState(null);
  const [message, setMessage] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleFile = (e) => setResume(e.target.files[0]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();
    data.append("name", form.name);
    data.append("gmail", form.gmail);
    data.append("phone", form.phone);
    if (resume) data.append("resume", resume);

    try {
      const res = await axios.post("http://localhost:5000/apply", data, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setMessage(res.data.message);

      // ✅ Clear fields only on success
      setForm({ name: "", gmail: "", phone: "" });
      setResume(null);
      e.target.reset(); // reset the file input
    } catch (err) {
      console.error("Error:", err.response || err);
      setMessage("Error submitting application.");
    }
  };

  return (
    <div style={{ margin: "50px", display:"flex", flexDirection:"column", alignItems:"center" }}>
      <h2 style={{color:"red"}}>Job Application Form</h2>
      <form
        onSubmit={handleSubmit}
        style={{ display: "flex", flexDirection: "column", width: "300px", }}
      >
        <input
          type="text"
          name="name"
          placeholder="Enter Name"
          value={form.name}
          onChange={handleChange}
          style={{marginBottom:"10px"}}
          required
        />
        <input
          type="email"
          name="gmail"
          placeholder="Enter Gmail"
          value={form.gmail}
          onChange={handleChange}
           style={{marginBottom:"10px"}}
          required
        />
        <input
          type="text"
          name="phone"
          placeholder="Enter Phone"
          value={form.phone}
          onChange={handleChange}
           style={{marginBottom:"10px"}}
          required
        />
        <input
          type="file"
          name="resume"
          accept=".pdf,.doc,.docx"
          onChange={handleFile}
          style={{marginBottom:"10px", height:"40px",}}
          required
        />
        <button type="submit" style={{ marginTop: "10px", color:"white", backgroundColor:"#D2691E", height:"30px", borderRadius:"7px", width:"100px",alignSelf:"center" }}>
          Apply
        </button>
      </form>
      {message && <p>{message}</p>}
    </div>
  );
}

export default JobForm;
