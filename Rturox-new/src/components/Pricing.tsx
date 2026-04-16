"use client"

import { motion } from 'framer-motion'

const plans = [
    {
        name: 'Starter',
        price: '₹15,000',
        desc: 'Best for: Landing pages, portfolios, small business sites',
        features: [
            '✓ Up to 5 pages',
            '✓ Mobile responsive',
            '✓ Contact form',
            '✓ Basic SEO',
            '✓ 1 revision round',
            '✓ Delivered in 1–2 weeks',
        ],
        cta: 'Get Started →',
        popular: false,
    },
    {
        name: 'Growth',
        price: '₹45,000',
        desc: 'Best for: Web apps, e-commerce, booking systems',
        features: [
            'Everything in Starter +',
            '✓ Custom web app',
            '✓ Database integration',
            '✓ Admin panel',
            '✓ 3 revision rounds',
            '✓ 1 month support',
            '✓ Delivered in 3–5 weeks',
        ],
        cta: 'Start a Project →',
        popular: true,
    },
    {
        name: 'Enterprise',
        price: 'Custom',
        desc: 'Best for: SaaS, mobile apps, full digital transformation',
        features: [
            'Everything in Growth +',
            '✓ Mobile app',
            '✓ Cloud infrastructure',
            '✓ Dedicated project manager',
            '✓ Ongoing retainer available',
            '✓ Custom timeline',
        ],
        cta: 'Let&apos;s Talk →',
        popular: false,
    },
]

export default function Pricing() {
    return (
        <section id="pricing" className="py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-[#6C63FF] text-sm uppercase tracking-wider mb-4">[ PRICING ]</h2>
                    <h3 className="text-4xl md:text-5xl font-bold text-white mb-6" style={{ fontFamily: 'var(--font-fraunces)' }}>
                        Simple, transparent pricing.
                    </h3>
                    <p className="text-gray-400 max-w-2xl mx-auto">
                        No surprises. Pick a starting point and we&apos;ll tailor it to your needs.
                    </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {plans.map((plan, index) => (
                        <motion.div
                            key={index}
                            className={`bg-white/3 backdrop-blur-md border rounded-lg p-8 ${plan.popular ? 'border-[#6C63FF] shadow-lg shadow-[#6C63FF]/20' : 'border-[#1E1E1E]'} hover:scale-105 transition-all duration-300 relative`}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.9, delay: index * 0.2, ease: [0.22, 1, 0.36, 1] }}
                            viewport={{ once: true, margin: '-80px' }}
                        >
                            {plan.popular && (
                                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-[#6C63FF] text-white px-4 py-1 rounded-full text-sm font-semibold">
                                    Most Popular
                                </div>
                            )}
                            <h4 className="text-2xl font-bold text-white mb-2">{plan.name}</h4>
                            <div className="text-4xl font-bold text-[#6C63FF] mb-4" style={{ fontFamily: 'var(--font-fraunces)' }}>
                                {plan.price}
                            </div>
                            <p className="text-gray-400 mb-6">{plan.desc}</p>
                            <ul className="text-gray-300 mb-8 space-y-2">
                                {plan.features.map((feature, i) => (
                                    <li key={i}>{feature}</li>
                                ))}
                            </ul>
                            <button className={`w-full py-3 rounded-lg font-semibold transition-colors ${plan.popular ? 'bg-[#6C63FF] text-white hover:bg-[#5a52e6]' : 'border border-[#6C63FF] text-[#6C63FF] hover:bg-[#6C63FF] hover:text-white'}`}>
                                {plan.cta}
                            </button>
                        </motion.div>
                    ))}
                </div>
                <p className="text-center text-gray-500 text-sm mt-8">
                    All prices are starting points. Final quote after free consultation. GST applicable.
                </p>
            </div>
        </section>
    )
}