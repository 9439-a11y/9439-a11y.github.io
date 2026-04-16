import { Header } from "@/components/hotel/header"
import { HeroSection } from "@/components/hotel/hero-section"
import { BookingSection } from "@/components/hotel/booking-section"
import { AboutSection } from "@/components/hotel/about-section"
import { Footer } from "@/components/hotel/footer"

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection />
      <BookingSection />
      <AboutSection />
      <Footer />
    </main>
  )
}
