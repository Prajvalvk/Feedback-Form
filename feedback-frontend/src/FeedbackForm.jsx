import React, { useState } from "react";
import axios from "axios";
import './FeedbackForm.css'; // External CSS

export default function FeedbackForm() {
    const [form, setForm] = useState({ name: "", email: "", message: "" });
    const [status, setStatus] = useState("");

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post("http://localhost:5000/feedback", form);
            setStatus("✅ Feedback submitted successfully!");
            setTimeout(() => {
                window.location.reload(); // Refresh page after 1 sec
            }, 1000);
        } catch (err) {
            setStatus("❌ Failed to submit feedback.");
        }
    };

    return (
        <div className="feedback-container">
            <h2 className="feedback-title">Feedback Form</h2>
            <form onSubmit={handleSubmit} className="feedback-form">
                <input
                    name="name"
                    placeholder="Your Name"
                    value={form.name}
                    onChange={handleChange}
                    required
                />
                <input
                    type="email"
                    name="email"
                    placeholder="Your Email"
                    value={form.email}
                    onChange={handleChange}
                    required
                />
                <textarea
                    name="message"
                    placeholder="Your Feedback"
                    value={form.message}
                    onChange={handleChange}
                    required
                />
                <button type="submit">Submit</button>
            </form>
            <p className="status-message">{status}</p>
        </div>
    );
}
