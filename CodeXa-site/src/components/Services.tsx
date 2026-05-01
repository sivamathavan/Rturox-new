"use client"

import { motion } from 'framer-motion'
import { Globe, Smartphone, Palette, TrendingUp, Cloud, Shield } from 'lucide-react'

const services = [
    {
        icon: Globe,
        title: 'Web Development',
        desc: 'Fast, responsive websites and web apps built with React, Next.js, and modern tech.',
    },
    {
        icon: Smartphone,
        title: 'Mobile Apps',
        desc: 'iOS and Android apps that users love — built with React Native or Flutter.',
    },
    {
        icon: Palette,
        title: 'UI/UX Design',
        desc: 'Interfaces designed for clarity and conversion. Figma-first, pixel-perfect.',
    },
    {
        icon: TrendingUp,
        title: 'Digital Marketing',
        desc: 'SEO, social media, and performance campaigns that drive real results.',
    },
    {
        icon: Cloud,
        title: 'Cloud & DevOps',
        desc: 'AWS deployments, CI/CD pipelines, and infrastructure that scales.',
    },
    {
        icon: Shield,
        title: 'Maintenance & Security',
        desc: 'Ongoing support, updates, and security monitoring post-launch.',
    },
]

export default function Services() {
    return (
        <section id="services" className="py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-[#6C63FF] text-sm uppercase tracking-wider mb-4">[ OUR SERVICES ]</h2>
                    <h3 className="text-4xl md:text-5xl font-bold text-white mb-6" style={{ fontFamily: 'var(--font-fraunces)' }}>
                        Everything you need to go digital.
                    </h3>
                    <p className="text-gray-400 max-w-2xl mx-auto">
                        From a landing page to a full SaaS platform — we handle every layer of your digital presence.
                    </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            className="bg-white/3 backdrop-blur-md border border-[#1E1E1E] rounded-lg p-6 hover:border-[#6C63FF] hover:shadow-lg hover:shadow-[#6C63FF]/20 transition-all duration-300 hover:scale-105"
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.9, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}
                            viewport={{ once: true, margin: '-80px' }}
                        >
                            <service.icon className="w-8 h-8 text-[#6C63FF] mb-4" />
                            <h4 className="text-xl font-semibold text-white mb-3">{service.title}</h4>
                            <p className="text-gray-400 mb-4">{service.desc}</p>
                            <div className="text-[#6C63FF] font-semibold">→</div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}