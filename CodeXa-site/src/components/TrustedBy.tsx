"use client"

import { motion } from 'framer-motion'

const clients = [
    { name: 'VedhasKitchen', color: '#FF6B6B' },
    { name: 'PowerHouse Events', color: '#6C63FF' },
    { name: 'PH Crackers', color: '#FFD93D' },
    { name: 'FitZone Gym', color: '#00D4AA' },
    { name: 'Skyline Constructions', color: '#FF9F43' },
    { name: 'BrightPath Coaching', color: '#A29BFE' },
    { name: 'SpiceRoute Restaurant', color: '#FD79A8' },
    { name: 'TechNest Solutions', color: '#74B9FF' },
    { name: 'GreenLeaf Organics', color: '#55EFC4' },
    { name: 'Nova Interiors', color: '#FDCB6E' },
    { name: 'SwiftCargo Logistics', color: '#81ECEC' },
    { name: 'MediCare Clinic', color: '#FF7675' },
    { name: 'StarCraft Jewellers', color: '#F9CA24' },
    { name: 'UrbanEdge Realty', color: '#6C63FF' },
    { name: 'BlueWave Travels', color: '#00CEC9' },
]

export default function TrustedBy() {
    return (
        <section className="py-16 bg-[#111111] overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
                <h2 className="text-center text-gray-400">Trusted by growing businesses</h2>
            </div>
            <div className="relative flex overflow-hidden">
                <motion.div
                    className="flex shrink-0 gap-12 pr-12"
                    animate={{ x: ['0%', '-50%'] }}
                    transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
                >
                    {[...clients, ...clients].map((client, index) => (
                        <span key={index} className="text-lg whitespace-nowrap font-semibold" style={{ color: client.color }}>
                            {client.name} <span className="text-gray-600 mx-2">·</span>
                        </span>
                    ))}
                </motion.div>
            </div>
        </section>
    )
}
