"use client"

import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'

const testimonials = [
    {
        quote: 'Rturox transformed our restaurant operations. The system they built increased our efficiency by 40% — delivered on time, no drama.',
        author: 'Vedha Krishnan', role: 'Owner · VedhasKitchen', avatar: 'V', bg: 'from-purple-500 to-teal-500',
    },
    {
        quote: 'Professional team, clean delivery. The event platform exceeded every expectation we had going in.',
        author: 'Rajesh Kumar', role: 'Manager · PowerHouse Events', avatar: 'R', bg: 'from-blue-500 to-purple-500',
    },
    {
        quote: 'They built us a website that actually gets enquiries. Modern, fast, and exactly what we needed.',
        author: 'Tamil Selvan', role: 'Director · BrightPath Coaching', avatar: 'T', bg: 'from-teal-500 to-green-500',
    },
    {
        quote: 'Our crackers app during Diwali season was a massive hit. Orders poured in through the app — couldn\'t have asked for better.',
        author: 'Murugan P.', role: 'Owner · PH Crackers', avatar: 'M', bg: 'from-red-500 to-orange-500',
    },
    {
        quote: 'The gym portal they built saves us hours every week. Member management has never been this smooth.',
        author: 'Karthik S.', role: 'Founder · FitZone Gym', avatar: 'K', bg: 'from-green-500 to-teal-500',
    },
    {
        quote: 'Real-time tracking for our cargo fleet was a game changer. Rturox delivered exactly what we described.',
        author: 'Anand R.', role: 'CEO · SwiftCargo Logistics', avatar: 'A', bg: 'from-blue-500 to-cyan-500',
    },
    {
        quote: 'Our construction website now ranks on Google and brings in leads every week. Worth every rupee.',
        author: 'Suresh B.', role: 'MD · Skyline Constructions', avatar: 'S', bg: 'from-yellow-500 to-amber-500',
    },
    {
        quote: 'The clinic app made appointment booking effortless for our patients. Complaints dropped to zero.',
        author: 'Dr. Priya N.', role: 'Doctor · MediCare Clinic', avatar: 'P', bg: 'from-pink-500 to-rose-500',
    },
    {
        quote: 'Our property listings platform is slick and fast. The team understood real estate workflows perfectly.',
        author: 'Vikram J.', role: 'Director · UrbanEdge Realty', avatar: 'V', bg: 'from-indigo-500 to-purple-500',
    },
    {
        quote: 'Bookings went up 60% after the new travel website launched. Rturox knows what they\'re doing.',
        author: 'Deepa M.', role: 'Owner · BlueWave Travels', avatar: 'D', bg: 'from-cyan-500 to-blue-500',
    },
]

export default function Testimonials() {
    const [current, setCurrent] = useState(0)

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrent((prev) => (prev + 1) % testimonials.length)
        }, 4000)
        return () => clearInterval(interval)
    }, [])

    return (
        <section className="py-20">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <h2 className="text-4xl md:text-5xl font-bold text-white mb-16" style={{ fontFamily: 'var(--font-fraunces)' }}>
                    What our clients say.
                </h2>
                <motion.div
                    key={current}
                    className="bg-white/5 backdrop-blur-md border border-[#1E1E1E] rounded-lg p-8 md:p-12"
                    initial={{ opacity: 0, x: 60 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -60 }}
                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                >
                    <div className="flex items-center justify-center mb-6">
                        {[...Array(5)].map((_, i) => (
                            <span key={i} className="text-yellow-400 text-xl">★</span>
                        ))}
                    </div>
                    <blockquote className="text-lg md:text-xl text-white mb-8 italic">
                        &quot;{testimonials[current].quote}&quot;
                    </blockquote>
                    <div className="flex items-center justify-center">
                        <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${testimonials[current].bg} flex items-center justify-center text-white font-bold mr-4`}>
                            {testimonials[current].avatar}
                        </div>
                        <div className="text-left">
                            <p className="font-semibold text-white">{testimonials[current].author}</p>
                            <p className="text-gray-400 text-sm">{testimonials[current].role}</p>
                        </div>
                    </div>
                </motion.div>
                <div className="flex justify-center mt-8 gap-2 flex-wrap">
                    {testimonials.map((_, i) => (
                        <button
                            key={i}
                            onClick={() => setCurrent(i)}
                            className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${i === current ? 'bg-[#6C63FF] scale-125' : 'bg-gray-600'}`}
                        />
                    ))}
                </div>
            </div>
        </section>
    )
}
