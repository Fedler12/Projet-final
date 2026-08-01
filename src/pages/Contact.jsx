import React, { useState } from 'react';

const Contact = () => {
  const [form, setForm] = useState({ nom: '', email: '', message: '' });
  const [msg, setMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form)
    });

    if (res.ok) {
      setMsg('Message envoyé avec succès !');
      setForm({ nom: '', email: '', message: '' });
    } else {
      setMsg('Erreur lors de l\'envoi.');
    }
  };

  return (
    <main className="page-container small-container">
      <h1>Contactez-nous</h1>
      {msg && <p className="status-msg">{msg}</p>}

      <form onSubmit={handleSubmit} className="contact-form">
        <input
          type="text"
          placeholder="Nom complet"
          value={form.nom}
          onChange={(e) => setForm({ ...form, nom: e.target.value })}
          required
        />
        <input
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          required
        />
        <textarea
          placeholder="Votre message"
          rows="4"
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          required
        />
        <button type="submit" className="submit-btn">Envoyer</button>
      </form>
    </main>
  );
};

export default Contact;