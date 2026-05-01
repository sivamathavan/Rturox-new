"use client"

import { motion } from 'framer-motion'
import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

const faqs = [
    {
        q: 'How long does a typical project take?',
        a: 'A basic website takes 1–2 weeks. Complex web apps take 3–6 weeks depending on features. We\'ll give you an exact timeline after the discovery call.',
    },
    {
        q: 'Do you handle hosting and deployment?',
        a: 'Yes. We deploy on AWS, Vercel, or your preferred platform — fully configured, secured, and monitored.',
    },
    {
        q: 'Can you redesign my existing website?',
        a: 'Absolutely. We audit your current site, propose improvements, and migrate with zero downtime.',
    },
    {
        q: 'Do you work with clients outside Coimbatore?',
        a: 'Yes. We work with clients across India and internationally — 100% remote-friendly with async updates.',
    },
    {
        q: 'What happens after launch?',
        a: 'We offer 1-month free bug support post-launch, and flexible maintenance retainers after that.',
    },
]

export default function FAQ() {
    const [open, setOpen] = useState<number | null>(null)

    return (
        <section className="py-20">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-4xl md:text-5xl font-bold text-white mb-16 text-center" style={{ fontFamily: 'var(--font-fraunces)' }}>
                    Questions we get asked.
                </h2>
                <div className="space-y-4">
                    {faqs.map((faq, index) => (
                        <motion.div
                            key={index}
                            className="bg-white/3 backdrop-blur-md border border-[#1E1E1E] rounded-lg"
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.9, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
                            viewport={{ once: true, margin: '-80px' }}
                        >
                            <button
                                className="w-full text-left p-6 flex justify-between items-center"
                                onClick={() => setOpen(open === index ? null : index)}
                            >
                                <h3 className="text-lg font-semibold text-white">{faq.q}</h3>
                                <ChevronDown className={`w-5 h-5 text-[#6C63FF] transition-transform ${open === index ? 'rotate-180' : ''}`} />
                            </button>
                            {open === index && (
                                <motion.div
                                    className="px-6 pb-6"
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: 'auto' }}
                                    exit={{ opacity: 0, height: 0 }}
                                >
                                    <p className="text-gray-400">{faq.a}</p>
                                </motion.div>
                            )}
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}