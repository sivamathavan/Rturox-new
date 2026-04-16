"use client"

import { motion } from 'framer-motion'
import { useState } from 'react'

const projects = [
    {
        tag: 'Web App · Restaurant',
        title: 'Restaurant Management System',
        desc: 'Full-stack order management, menu, and analytics dashboard. 40% efficiency gain reported.',
        tech: ['React', 'Node.js', 'PostgreSQL'],
        bg: 'bg-gradient-to-br from-amber-500/20 to-amber-700/20',
    },
    {
        tag: 'Web App · Events',
        title: 'Event Management Platform',
        desc: 'End-to-end event booking, ticketing, and attendee management portal.',
        tech: ['Next.js', 'Supabase', 'Stripe'],
        bg: 'bg-gradient-to-br from-purple-500/20 to-purple-700/20',
    },
    {
        tag: 'Website · Education',
        title: 'Coaching Institute Website',
        desc: 'Modern responsive website with course listings, inquiry forms, and SEO optimization.',
        tech: ['Next.js', 'Tailwind', 'Vercel'],
        bg: 'bg-gradient-to-br from-teal-500/20 to-teal-700/20',
    },
    {
        tag: 'Mobile App · Retail',
        title: 'Crackers E-Commerce App',
        desc: 'Festival season mobile app with product catalog, cart, and WhatsApp order integration.',
        tech: ['React Native', 'Firebase', 'Razorpay'],
        bg: 'bg-gradient-to-br from-red-500/20 to-orange-700/20',
    },
    {
        tag: 'Web App · Fitness',
        title: 'Gym Member Portal',
        desc: 'Membership management, attendance tracking, and trainer scheduling system.',
        tech: ['React', 'Express', 'MongoDB'],
        bg: 'bg-gradient-to-br from-green-500/20 to-emerald-700/20',
    },
    {
        tag: 'Mobile App · Logistics',
        title: 'Cargo Tracking App',
        desc: 'Real-time shipment tracking, driver assignment, and delivery confirmation app.',
        tech: ['Flutter', 'Node.js', 'Google Maps API'],
        bg: 'bg-gradient-to-br from-blue-500/20 to-blue-700/20',
    },
    {
        tag: 'Website · Construction',
        title: 'Construction Company Website',
        desc: 'Portfolio-driven website with project gallery, client testimonials, and lead capture.',
        tech: ['Next.js', 'Tailwind', 'Sanity CMS'],
        bg: 'bg-gradient-to-br from-yellow-500/20 to-yellow-700/20',
    },
    {
        tag: 'Mobile App · Healthcare',
        title: 'Clinic Appointment App',
        desc: 'Patient booking, doctor availability, and prescription management mobile app.',
        tech: ['React Native', 'Supabase', 'Twilio'],
        bg: 'bg-gradient-to-br from-pink-500/20 to-rose-700/20',
    },
    {
        tag: 'Web App · Real Estate',
        title: 'Property Listing Platform',
        desc: 'Advanced property search, virtual tours, and agent CRM dashboard.',
        tech: ['Next.js', 'PostgreSQL', 'AWS S3'],
        bg: 'bg-gradient-to-br from-indigo-500/20 to-indigo-700/20',
    },
    {
        tag: 'Website · Travel',
        title: 'Travel Agency Website',
        desc: 'Tour package listings, itinerary builder, and online booking with payment gateway.',
        tech: ['Next.js', 'Stripe', 'Vercel'],
        bg: 'bg-gradient-to-br from-cyan-500/20 to-cyan-700/20',
    },
]

export default function Portfolio() {
    const [showAll, setShowAll] = useState(false)
    const visible = showAll ? projects : projects.slice(0, 6)

    return (
        <section id="work" className="py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-[#6C63FF] text-sm uppercase tracking-wider mb-4">[ SELECTED WORK ]</h2>
                    <h3 className="text-4xl md:text-5xl font-bold text-white mb-6" style={{ fontFamily: 'var(--font-fraunces)' }}>
                        20+ projects shipped. Here&apos;s a few.
                    </h3>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
                    {visible.map((project, index) => (
                        <motion.div
                            key={index}
                            className={`rounded-lg p-8 ${project.bg} border border-[#1E1E1E] hover:border-[#6C63FF] transition-all duration-300 hover:scale-105 min-h-[360px] flex flex-col justify-between`}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.9, delay: (index % 3) * 0.15, ease: [0.22, 1, 0.36, 1] }}
                            viewport={{ once: true, margin: '-80px' }}
                        >
                            <div>
                                <p className="text-sm text-gray-400 mb-4">{project.tag}</p>
                                <h4 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: 'var(--font-fraunces)' }}>
                                    {project.title}
                                </h4>
                                <p className="text-gray-300 mb-6">{project.desc}</p>
                                <div className="flex flex-wrap gap-2 mb-6">
                                    {project.tech.map((tech, i) => (
                                        <span key={i} className="bg-white/10 text-white px-3 py-1 rounded text-sm">
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>
                            <a href="#contact" className="text-[#6C63FF] font-semibold hover:text-white transition-colors">
                                View Case Study →
                            </a>
                        </motion.div>
                    ))}
                </div>
                <div className="text-center">
                    <button
                        onClick={() => setShowAll(!showAll)}
                        className="border border-[#6C63FF] text-[#6C63FF] px-8 py-3 rounded-lg hover:bg-[#6C63FF] hover:text-white transition-colors"
                    >
                        {showAll ? 'Show Less ↑' : `See All ${projects.length} Projects →`}
                    </button>
                </div>
            </div>
        </section>
    )
}
