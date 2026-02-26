'use client'

import { useState } from 'react'
import contact from '@/content/contact.json'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    const mailtoLink = `mailto:contato@imo-investimentos.com?subject=Contacto de ${formData.name}&body=${encodeURIComponent(
      `Nome: ${formData.name}\nEmail: ${formData.email}\nTelefone: ${formData.phone}\n\nMensagem:\n${formData.message}`
    )}`
    window.location.href = mailtoLink
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  return (
    <section id="contact" className="bg-brand-light section-padding">
      <div className="container-custom">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-brand-dark mb-4">
              {contact.title}
            </h2>
            <p className="text-xl text-brand-dark font-medium mb-2">
              {contact.subtitle}
            </p>
            <p className="text-lg text-brand-medium">
              {contact.description}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-sm">
            <div className="mb-4">
              <label className="block text-brand-dark font-medium mb-2">
                {contact.form.name.label}
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder={contact.form.name.placeholder}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-brand-dark"
                required
              />
            </div>

            <div className="mb-4">
              <label className="block text-brand-dark font-medium mb-2">
                {contact.form.email.label}
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder={contact.form.email.placeholder}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-brand-dark"
                required
              />
            </div>

            <div className="mb-4">
              <label className="block text-brand-dark font-medium mb-2">
                {contact.form.phone.label}
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder={contact.form.phone.placeholder}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-brand-dark"
              />
            </div>

            <div className="mb-6">
              <label className="block text-brand-dark font-medium mb-2">
                {contact.form.message.label}
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder={contact.form.message.placeholder}
                rows={4}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-brand-dark resize-none"
                required
              />
            </div>

            <button type="submit" className="btn-primary w-full">
              {contact.form.submit}
            </button>
          </form>

          <p className="text-center mt-8 text-lg text-brand-dark font-medium">
            {contact.cta}
          </p>
        </div>
      </div>
    </section>
  )
}
