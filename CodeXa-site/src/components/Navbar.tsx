"use client"

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import Image from 'next/image'

const navLinks = ['Home', 'Services', 'Work', 'Pricing', 'Contact']

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false)
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50)
        }
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    return (
        <motion.nav
            className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-[#0A0A0A]/90 backdrop-blur-md' : 'bg-transparent'
                }`}
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5 }}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    <div className="flex items-center">
                        <a href="#" className="flex items-center">
                            <Image src="/logo.png" alt="Rturox" width={55} height={55} className="object-contain -mr-3" />
                            <span className="text-2xl font-black text-white leading-none translate-y-[2px]">TUROX</span>
                        </a>
                    </div>
                    <div className="hidden md:flex items-center space-x-8">
                        {navLinks.map((link) => (
                            <a
                                key={link}
                                href={`#${link.toLowerCase()}`}
                                className="text-gray-300 hover:text-[#6C63FF] transition-colors"
                            >
                                {link}
                            </a>
                        ))}
                        <a href="#contact" className="bg-[#6C63FF] text-white px-6 py-2 rounded-lg hover:bg-[#5a52e6] transition-colors">
                            Start a Project →
                        </a>
                    </div>
                    <div className="md:hidden">
                        <button
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className="text-white"
                        >
                            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
                {isMobileMenuOpen && (
                    <motion.div
                        className="md:hidden bg-[#0A0A0A]/95 backdrop-blur-md"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                    >
                        <div className="px-2 pt-2 pb-3 space-y-1">
                            {navLinks.map((link) => (
                                <a
                                    key={link}
                                    href={`#${link.toLowerCase()}`}
                                    className="block px-3 py-2 text-gray-300 hover:text-[#6C63FF]"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    {link}
                                </a>
                            ))}
                            <a href="#contact" onClick={() => setIsMobileMenuOpen(false)} className="block w-full bg-[#6C63FF] text-white px-6 py-2 rounded-lg mt-4 text-center">
                                Start a Project →
                            </a>
                        </div>
                    </motion.div>
                )}
            </div>
        </motion.nav>
    )
}