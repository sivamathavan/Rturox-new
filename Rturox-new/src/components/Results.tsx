"use client"

import { motion, useInView } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'

const stats = [
    { number: 30, suffix: '+', label: 'Projects Delivered' },
    { number: 25, suffix: '+', label: 'Happy Clients' },
    { number: 25, suffix: '+', label: 'On-Time Delivery' },
    { number: 2025, suffix: '', label: 'since Coimbatore, India' },
]

function Counter({ target, suffix }: { target: number; suffix: string }) {
    const [count, setCount] = useState(0)
    const ref = useRef(null)
    const inView = useInView(ref, { once: true, margin: '-80px' })

    useEffect(() => {
        if (!inView) return
        let start = 0
        const step = Math.ceil(target / 60)
        const interval = setInterval(() => {
            start += step
            if (start >= target) { setCount(target); clearInterval(interval) }
            else setCount(start)
        }, 30)
        return () => clearInterval(interval)
    }, [inView, target])

    return (
        <span ref={ref} className="text-5xl md:text-6xl font-bold text-[#6C63FF]" style={{ fontFamily: 'var(--font-fraunces)' }}>
            {count}{suffix}
        </span>
    )
}

export default function Results() {
    return (
        <section className="py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                    {stats.map((stat, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.9, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}
                            viewport={{ once: true, margin: '-80px' }}
                        >
                            <Counter target={stat.number} suffix={stat.suffix} />
                            <p className="text-gray-400 mt-2">{stat.label}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
