import type { Metadata } from 'next'
import { Fraunces, Inter } from 'next/font/google'
import './globals.css'

const fraunces = Fraunces({ subsets: ['latin'], variable: '--font-fraunces' })
const inter = Inter({ subsets: ['latin'], variable: '--font-body' })

export const metadata: Metadata = {
    title: 'Rturox — Tech Studio · Coimbatore',
    description: 'Rturox is a Coimbatore-based tech studio. We design, build, and launch websites, apps, and digital experiences for businesses that want to grow.',
    icons: { icon: '/logo.png' },
}

export default function RootLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <html lang="en" className={`${fraunces.variable} ${inter.variable}`}>
            <body className="font-body">
                {children}
                {/* Grain filter SVG */}
                <svg className="hidden">
                    <defs>
                        <filter id="grain">
                            <feTurbulence baseFrequency="0.9" numOctaves="4" />
                            <feColorMatrix values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 1 0" />
                        </filter>
                    </defs>
                </svg>
            </body>
        </html>
    )
}