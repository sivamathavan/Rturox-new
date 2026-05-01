"use client"

import { motion } from 'framer-motion'
import ParticleBackground from './ParticleBackground'

const words = ['We', 'Build', 'Digital', 'Products', 'That', 'Work.']

export default function Hero() {
    const scrollToContact = () => {
        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
    }

    return (
        <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24">
            <ParticleBackground />
            <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
                <h1
                    className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-tight"
                    style={{ fontFamily: 'var(--font-fraunces)' }}
                >
                    {words.map((word, i) => (
                        <motion.span
                            key={i}
                            className="inline-block mr-[0.25em]"
                            initial={{ opacity: 0, y: 60, rotateX: -90 }}
                            animate={{ opacity: 1, y: 0, rotateX: 0 }}
                            transition={{
                                duration: 0.9,
                                delay: i * 0.18,
                                ease: [0.22, 1, 0.36, 1],
                            }}
                        >
                            {word}
                        </motion.span>
                    ))}
                </h1>
                <motion.p
                    className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-12"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.9, delay: words.length * 0.18 + 0.1, ease: [0.22, 1, 0.36, 1] }}
                >
                    Rturox is a Coimbatore-based tech studio. We design, build, and launch websites, apps, and digital experiences for businesses that want to grow.
                </motion.p>
                <motion.button
                    onClick={scrollToContact}
                    className="bg-[#6C63FF] text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-[#5a52e6] transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-[#6C63FF]/50 mb-8"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.9, delay: words.length * 0.18 + 0.3, ease: [0.22, 1, 0.36, 1] }}
                >
                    Start a Project →
                </motion.button>
                <motion.p
                    className="text-gray-500 text-sm"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.9, delay: words.length * 0.18 + 0.5 }}
                >
                    or scroll to see our work ↓
                </motion.p>
            </div>
        </section>
    )
}
