"use client"

import * as React from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"
import { ModeToggle } from "@/components/mode-toggle"

import { cn } from "@/lib/utils"

export function Navbar() {
    const [isOpen, setIsOpen] = React.useState(false)

    return (
        <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container mx-auto flex h-16 max-w-screen-xl items-center justify-between px-4">
                {/* Logo */}
                <div className="mr-4 flex">
                    <Link className="flex items-center space-x-2 text-xl font-bold tracking-tight" href="/">
                        <span className="text-primary">KAPIT</span>.IO
                    </Link>
                </div>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center space-x-6 text-sm font-medium">
                    <Link href="#services" className="transition-colors hover:text-foreground/80 text-foreground/60">Services</Link>
                    <Link href="#work" className="transition-colors hover:text-foreground/80 text-foreground/60">Work</Link>
                    <Link href="#about" className="transition-colors hover:text-foreground/80 text-foreground/60">About</Link>
                </div>

                {/* CTA & Mobile Toggle */}
                <div className="flex items-center space-x-4">
                    <ModeToggle />
                    <Link
                        href="#contact"
                        className={cn(
                            "hidden md:inline-flex h-9 items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50"
                        )}
                    >
                        Start Project
                    </Link>
                    <button
                        className="md:hidden inline-flex items-center justify-center rounded-md p-2 text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                        onClick={() => setIsOpen(!isOpen)}
                    >
                        <span className="sr-only">Toggle menu</span>
                        {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                    </button>
                </div>
            </div>

            {/* Mobile Nav */}
            {isOpen && (
                <div className="md:hidden border-t p-4">
                    <nav className="flex flex-col space-y-4">
                        <Link href="#services" onClick={() => setIsOpen(false)} className="text-sm font-medium transition-colors hover:text-primary">Services</Link>
                        <Link href="#work" onClick={() => setIsOpen(false)} className="text-sm font-medium transition-colors hover:text-primary">Work</Link>
                        <Link href="#about" onClick={() => setIsOpen(false)} className="text-sm font-medium transition-colors hover:text-primary">About</Link>
                        <Link href="#contact" onClick={() => setIsOpen(false)} className="text-sm font-medium transition-colors hover:text-primary">Start Project</Link>
                    </nav>
                </div>
            )}
        </header>
    )
}
