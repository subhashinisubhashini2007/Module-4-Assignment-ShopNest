
import { useState } from 'react';

function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Demo form submitted. No message was sent to a server.');

    setForm({
      name: '',
      email: '',
      message: ''
    });
  };

  return (
    <main className="info-page">
      <p className="eyebrow">GET IN TOUCH</p>
      <h1>Contact Us</h1>
      <p>Have a question? Send us a message.</p>

      <form className="contact-form" onSubmit={handleSubmit}>
        <label htmlFor="contact-name">Your Name</label>
        <input
          id="contact-name"
          value={form.name}
          onChange={(e) =>
            setForm({ ...form, name: e.target.value })
          }
          required
        />

        <label htmlFor="contact-email">Email Address</label>
        <input
          id="contact-email"
          type="email"
          value={form.email}
          onChange={(e) =>
            setForm({ ...form, email: e.target.value })
          }
          required
        />

        <label htmlFor="contact-message">Message</label>
        <textarea
          id="contact-message"
          rows="5"
          value={form.message}
          onChange={(e) =>
            setForm({ ...form, message: e.target.value })
          }
          required
        />

        <button type="submit" className="buy-btn">
          Send Message
        </button>
      </form>
    </main>
  );
}

export default Contact;
