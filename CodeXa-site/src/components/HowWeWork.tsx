"use client"

import { motion } from 'framer-motion'

const steps = [
    { number: '01', name: 'Discover', desc: 'We learn your goals, audience, and constraints.' },
    { number: '02', name: 'Design', desc: 'We prototype and present the vision before a line of code is written.' },
    { number: '03', name: 'Build', desc: 'We develop, test, and iterate in tight 1-week sprints.' },
    { number: '04', name: 'Launch', desc: 'We deploy, monitor, and hand over with full documentation.' },
]

export default function HowWeWork() {
    return (
        <section className="py-20 bg-[#111111]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-[#6C63FF] text-sm uppercase tracking-wider mb-4">[ HOW WE WORK ]</h2>
                    <h3 className="text-4xl md:text-5xl font-bold text-white mb-6" style={{ fontFamily: 'var(--font-fraunces)' }}>
                        From brief to launch — our process.
                    </h3>
                </div>
                <div className="flex flex-col md:flex-row items-center justify-between">
                    {steps.map((step, index) => (
                        <motion.div
                            key={index}
                            className="flex flex-col items-center text-center mb-8 md:mb-0"
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.9, delay: index * 0.2, ease: [0.22, 1, 0.36, 1] }}
                            viewport={{ once: true, margin: '-80px' }}
                        >
                            <div className="text-6xl font-bold text-[#6C63FF] opacity-10 mb-4" style={{ fontFamily: 'var(--font-fraunces)' }}>
                                {step.number}
                            </div>
                            <h4 className="text-xl font-semibold text-white mb-2">{step.name}</h4>
                            <p className="text-gray-400 max-w-xs">{step.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}