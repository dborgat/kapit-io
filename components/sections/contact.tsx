"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

export function Contact() {
    return (
        <section id="contact" className="py-20 md:py-32">
            <div className="container mx-auto px-4 max-w-xl text-center mb-12">
                <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl mb-4">
                    Ready to Start?
                </h2>
                <p className="text-muted-foreground">
                    Tell us about your project and we'll get back to you within 24 hours.
                </p>
            </div>

            <div className="container px-4 max-w-md mx-auto">
                <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                    <div className="grid gap-2">
                        <label htmlFor="name" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">Name</label>
                        <Input id="name" placeholder="John Doe" />
                    </div>
                    <div className="grid gap-2">
                        <label htmlFor="email" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">Email</label>
                        <Input id="email" type="email" placeholder="john@example.com" />
                    </div>
                    <div className="grid gap-2">
                        <label htmlFor="message" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">Project Details</label>
                        <Textarea id="message" placeholder="I need a landing page for..." className="min-h-[120px]" />
                    </div>

                    <Button type="submit" className="w-full" size="lg">Send Message</Button>
                </form>
            </div>
        </section>
    )
}
