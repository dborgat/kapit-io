"use client"

import { CheckCircle } from "lucide-react"

export function About() {
    return (
        <section id="about" className="py-20 md:py-32 bg-secondary/20">
            <div className="container mx-auto px-4 max-w-screen-xl">
                <div className="grid gap-12 lg:grid-cols-2 items-center">
                    <div>
                        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl mb-6">
                            Why Choose KAPIT.IO?
                        </h2>
                        <p className="text-lg text-muted-foreground mb-8">
                            We don't just write code; we build digital assets that generate revenue. Our team combines technical expertise with marketing insights to deliver products that perform.
                        </p>
                        <ul className="space-y-4">
                            {[
                                "Lightning Fast Performance",
                                "SEO Optimized from Day One",
                                "Scalable Architecture",
                                "Premium Design Aesthetics",
                                "Conversion-Focused Layouts"
                            ].map((item, index) => (
                                <li key={index} className="flex items-center gap-3">
                                    <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/20">
                                        <CheckCircle className="h-4 w-4 text-primary" />
                                    </div>
                                    <span className="font-medium">{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="relative h-[400px] w-full rounded-2xl overflow-hidden bg-gradient-to-br from-primary/20 to-secondary border border-border/50 flex items-center justify-center">
                        <div className="absolute inset-0 bg-grid-white/10 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))]"></div>
                        {/* Abstract visual or Image placeholder */}
                        <div className="text-center p-8">
                            <span className="text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">100+</span>
                            <p className="text-xl font-medium mt-2">Projects Delivered</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
