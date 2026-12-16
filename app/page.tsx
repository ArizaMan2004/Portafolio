import { Navbar } from '@/src/components/layout/Navbar'
import { Footer } from '@/src/components/layout/Footer'
import { HeroSection } from '@/src/components/sections/HeroSection'
import { SelectedWork } from '@/src/components/sections/SelectedWork'
import { ServicesSection } from '@/src/components/sections/ServicesSection'
import { AppRescueSection } from '@/src/components/sections/AppRescueSection'
import { ExperienceSection } from '@/src/components/sections/ExperienceSection'
import { TechStack } from '@/src/components/sections/TechStack'
import { IdeaCtaSection } from '@/src/components/sections/IdeaCtaSection'

// Order follows the client's questions: who is this, what have they built, what can they do for me, can I trust them, how do I start.
export default function Page() { return <><div className="fondo-portada" aria-hidden="true" /><div className="relative z-10"><Navbar /><main><HeroSection /><SelectedWork /><ServicesSection /><AppRescueSection /><ExperienceSection /><TechStack /><IdeaCtaSection /></main><Footer /></div></> }
