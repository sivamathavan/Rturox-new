"use client"

import { motion } from 'framer-motion'
import { useState } from 'react'
import { MapPin, Mail, Phone } from 'lucide-react'

export default function Contact() {
    const [form, setForm] = useState({ name: '', email: '', phone: '', service: '', message: '' })
    const [submitted, setSubmitted] = useState(false)

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        try {
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(form),
            })
            if (response.ok) {
                setSubmitted(true)
                // Send to WhatsApp
                const whatsappMessage = `Hi, I'm ${form.name}. Service: ${form.service}. Message: ${form.message}. Email: ${form.email}. Phone: ${form.phone}`
                window.open(`https://wa.me/6381169124?text=${encodeURIComponent(whatsappMessage)}`, '_blank')
            } else {
                alert('Failed to send message')
            }
        } catch (error) {
            alert('Error sending message')
        }
    }

    return (
        <section id="contact" className="py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    <div>
                        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6" style={{ fontFamily: 'var(--font-fraunces)' }}>
                            Ready to build something great?
                        </h2>
                        <p className="text-gray-400 mb-8">
                            Drop us a message and we&apos;ll get back within 24 hours.
                        </p>
                        <div className="space-y-4 mb-8">
                            <div className="flex items-center text-gray-300">
                                <MapPin className="w-5 h-5 mr-3 text-[#6C63FF]" />
                                Vadavalli, Coimbatore 641046
                            </div>
                            <div className="flex items-center text-gray-300">
                                <Mail className="w-5 h-5 mr-3 text-[#6C63FF]" />
                                <a href="mailto:rturoxtechnology@gmail.com" className="hover:text-[#6C63FF] transition-colors">
                                    rturoxtechnology@gmail.com
                                </a>
                            </div>
                            <a href="https://wa.me/6381169124" className="flex items-center text-green-400 hover:text-green-300">
                                <Phone className="w-5 h-5 mr-3" />
                                WhatsApp
                            </a>
                        </div>
                    </div>
                    <div>
                        {submitted ? (
                            <motion.div
                                className="bg-green-500/10 border border-green-500 rounded-lg p-6 text-center"
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                            >
                                <div className="text-green-400 text-2xl mb-2">✓</div>
                                <h3 className="text-white font-semibold mb-2">Message received!</h3>
                                <p className="text-gray-400">We&apos;ll reply within 24 hours.</p>
                            </motion.div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <input
                                        type="text"
                                        placeholder="Name"
                                        className="w-full bg-white/5 border border-[#1E1E1E] rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:border-[#6C63FF] focus:outline-none"
                                        value={form.name}
                                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                                        required
                                    />
                                    <input
                                        type="email"
                                        placeholder="Email"
                                        className="w-full bg-white/5 border border-[#1E1E1E] rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:border-[#6C63FF] focus:outline-none"
                                        value={form.email}
                                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                                        required
                                    />
                                </div>
                                <input
                                    type="tel"
                                    placeholder="Phone"
                                    className="w-full bg-white/5 border border-[#1E1E1E] rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:border-[#6C63FF] focus:outline-none"
                                    value={form.phone}
                                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                                    required
                                />
                                <select
                                    className="w-full bg-[#1a1a1a] border border-[#1E1E1E] rounded-lg px-4 py-3 text-white focus:border-[#6C63FF] focus:outline-none"
                                    value={form.service}
                                    onChange={(e) => setForm({ ...form, service: e.target.value })}
                                    required
                                >
                                    <option value="" className="bg-[#1a1a1a] text-gray-400">Select Service</option>
                                    <option value="Web Development" className="bg-[#1a1a1a] text-white">Web Development</option>
                                    <option value="Mobile Apps" className="bg-[#1a1a1a] text-white">Mobile Apps</option>
                                    <option value="UI/UX Design" className="bg-[#1a1a1a] text-white">UI/UX Design</option>
                                    <option value="Digital Marketing" className="bg-[#1a1a1a] text-white">Digital Marketing</option>
                                    <option value="Cloud & DevOps" className="bg-[#1a1a1a] text-white">Cloud & DevOps</option>
                                    <option value="Maintenance & Security" className="bg-[#1a1a1a] text-white">Maintenance & Security</option>
                                </select>
                                <textarea
                                    placeholder="Message"
                                    rows={4}
                                    className="w-full bg-white/5 border border-[#1E1E1E] rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:border-[#6C63FF] focus:outline-none"
                                    value={form.message}
                                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                                    required
                                ></textarea>
                                <button
                                    type="submit"
                                    className="w-full bg-[#6C63FF] text-white py-3 rounded-lg font-semibold hover:bg-[#5a52e6] transition-colors"
                                >
                                    Send Message →
                                </button>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </section>
    )
}