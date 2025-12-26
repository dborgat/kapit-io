"use client"

import Image from "next/image"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const projects = [
    {
        title: "E-Commerce Platform",
        category: "Web Development",
        image: "https://images.unsplash.com/photo-1523474253046-8cd2748b5fd2?q=80&w=1600&auto=format&fit=crop",
        // Placeholder image, in real usage would use local assets or valid URLs
    },
    {
        title: "Fintech Dashboard",
        category: "UI/UX Design",
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1600&auto=format&fit=crop",
    },
    {
        title: "Health & Fitness App",
        category: "Mobile Application",
        image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=1600&auto=format&fit=crop",
    },
]

export function Showcase() {
    return (
        <section id="work" className="py-20 md:py-32">
            <div className="container mx-auto px-4 max-w-screen-xl">
                <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6">
                    <div className="text-left">
                        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl mb-4">
                            Selected Work
                        </h2>
                        <p className="text-muted-foreground max-w-xl">
                            A glimpse into the diverse projects we've delivered for our clients.
                        </p>
                    </div>
                    <Button variant="outline" asChild>
                        <Link href="#contact">View All Projects</Link>
                    </Button>
                </div>

                <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                    {projects.map((project, index) => (
                        <div key={index} className="group relative aspect-video overflow-hidden rounded-xl bg-muted">
                            <Image
                                src={project.image}
                                alt={project.title}
                                fill
                                className="object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex flex-col justify-end p-6">
                                <span className="text-primary-foreground/80 text-sm font-medium mb-1">{project.category}</span>
                                <h3 className="text-white text-xl font-bold">{project.title}</h3>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
