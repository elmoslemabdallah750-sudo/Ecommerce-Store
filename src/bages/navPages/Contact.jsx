import React, { useState } from "react";
import { MdEmail, MdPhone, MdLocationOn } from "react-icons/md";
import toast from "react-hot-toast";
import "./navpages.css";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      toast.error("Please fill in all fields");
      return;
    }
    toast.success("Message sent successfully!");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <div className="nav-page-container">
      <div className="nav-page-header">
        <h2>Contact Us</h2>
        <p>Have a question? Send us a message and we will reply soon.</p>
      </div>

      <div className="contact-layout">
        <div className="contact-info-box">
          <h3>Get in Touch</h3>
          <div className="contact-info-list">
            <div className="contact-info-item">
              <MdLocationOn className="contact-info-icon" />
              <span>Cairo, Egypt</span>
            </div>
            <div className="contact-info-item">
              <MdPhone className="contact-info-icon" />
              <span>+20 100 000 0000</span>
            </div>
            <div className="contact-info-item">
              <MdEmail className="contact-info-icon" />
              <span>support@store.com</span>
            </div>
          </div>
        </div>

        <div className="contact-form-box">
          <h3>Send a Message</h3>
          <form className="nav-form" onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Your Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
            <input
              type="email"
              placeholder="Your Email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
            <textarea
              rows="4"
              placeholder="Your Message"
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
            />
            <button type="submit">Send Message</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
