import React, { useState } from 'react';

export default function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [status, setStatus] = useState('');

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email) {
      setStatus('Please fill required fields.');
      return;
    }
    setStatus('Thank you — we will get back to you.');
    setForm({ name: '', email: '', phone: '', message: '' });
  };

  return (
    <section id="contact" className="py-20 bg-orange-50">
      <div className="max-w-4xl mx-auto px-6 bg-white rounded-lg p-10 shadow-xl">
        <h3 className="text-3xl font-bold mb-4 text-center">Get a Free Quote</h3>
        {status && <div className="mb-4 text-center text-sm text-green-700">{status}</div>}

        <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-6">
          <label className="flex flex-col">
            <span className="text-sm font-medium mb-1">Name *</span>
            <input name="name" value={form.name} onChange={handleChange} className="border p-3 rounded" placeholder="Name" />
          </label>

          <label className="flex flex-col">
            <span className="text-sm font-medium mb-1">Email *</span>
            <input name="email" value={form.email} onChange={handleChange} className="border p-3 rounded" placeholder="Email" />
          </label>

          <label className="flex flex-col md:col-span-2">
            <span className="text-sm font-medium mb-1">Phone</span>
            <input name="phone" value={form.phone} onChange={handleChange} className="border p-3 rounded" placeholder="Phone" />
          </label>

          <label className="flex flex-col md:col-span-2">
            <span className="text-sm font-medium mb-1">Message</span>
            <textarea name="message" value={form.message} onChange={handleChange} className="border p-3 rounded" rows="4" placeholder="Message"></textarea>
          </label>

          <button className="bg-orange-600 text-white py-3 rounded md:col-span-2 hover:bg-orange-700">Submit</button>
        </form>
      </div>
    </section>
  );
}
