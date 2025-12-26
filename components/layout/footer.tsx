import Link from "next/link"

export function Footer() {
    return (
        <footer className="w-full border-t border-border/40 bg-background py-6 md:py-0">
            <div className="container mx-auto flex flex-col items-center justify-between gap-4 md:h-24 md:flex-row max-w-screen-xl px-4">
                <p className="text-balance text-center text-sm leading-loose text-muted-foreground md:text-left">
                    © 2025 KAPIT.IO. All rights reserved.
                </p>
                <div className="flex gap-4">
                    <Link href="#" className="text-sm text-muted-foreground hover:text-foreground">Twitter</Link>
                    <Link href="#" className="text-sm text-muted-foreground hover:text-foreground">LinkedIn</Link>
                    <Link href="#" className="text-sm text-muted-foreground hover:text-foreground">Instagram</Link>
                </div>
            </div>
        </footer>
    )
}
