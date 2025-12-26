"use client"

import { Code, Layout, Smartphone, Database, BarChart, Globe } from "lucide-react"

const services = [
    {
        title: "Web Development",
        description: "High-performance websites and web applications using modern frameworks like Next.js and React.",
        icon: Globe,
    },
    {
        title: "UI/UX Design",
        description: "Intuitive and visually stunning designs that prioritize user experience and conversion.",
        icon: Layout,
    },
    {
        title: "Mobile Apps",
        description: "Native and cross-platform mobile applications for iOS and Android using React Native.",
        icon: Smartphone,
    },
    {
        title: "Custom Software",
        description: "Tailored software solutions to automate processes and solve complex business problems.",
        icon: Code,
    },
    {
        title: "Backend Systems",
        description: "Scalable and secure backend architecture, APIs, and database management.",
        icon: Database,
    },
    {
        title: "SEO & Analytics",
        description: "Data-driven strategies to improve visibility and track performance growth.",
        icon: BarChart,
    },
]

export function Services() {
    return (
        <section id="services" className="py-20 md:py-32 bg-secondary/20">
            <div className="container mx-auto px-4 max-w-screen-xl">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl mb-4">
                        Our Expertise
                    </h2>
                    <p className="text-muted-foreground max-w-2xl mx-auto">
                        We provide comprehensive digital solutions to help your business thrive in the modern landscape.
                    </p>
                </div>

                <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                    {services.map((service, index) => (
                        <div
                            key={index}
                            className="group relative overflow-hidden rounded-2xl border border-border/50 bg-background/50 p-8 hover:border-primary/50 transition-all hover:shadow-lg hover:shadow-primary/5"
                        >
                            <div className="mb-4 inline-flex items-center justify-center rounded-lg bg-primary/10 p-3 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                                <service.icon className="h-6 w-6" />
                            </div>
                            <h3 className="mb-2 text-xl font-bold">{service.title}</h3>
                            <p className="text-muted-foreground">{service.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
