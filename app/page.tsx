import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { HeroSection } from "@/components/home/hero-section"
import { FeaturedLaboratories } from "@/components/home/featured-laboratories"
import { HowItWorks } from "@/components/home/how-it-works"

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <FeaturedLaboratories />
        <HowItWorks />
      </main>
      <Footer />
    </div>
  )
}
