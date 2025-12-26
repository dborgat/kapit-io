import { Hero } from "@/components/sections/hero"
import { Services } from "@/components/sections/services"
import { Showcase } from "@/components/sections/showcase"
import { About } from "@/components/sections/about"
import { Contact } from "@/components/sections/contact"

export default function Home() {
  return (
    <div className="flex flex-col gap-0">
      <Hero />
      <Services />
      <About />
      <Showcase />
      <Contact />
    </div>
  )
}
