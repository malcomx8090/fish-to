import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { ShopSection } from "@/components/shop-section"
import { TripsSection } from "@/components/trips-section"
import { FishingSpotsSection } from "@/components/fishing-spots-section"
import { BoatRentalSection } from "@/components/boat-rental-section"
import { CommunitySection } from "@/components/community-section"
import { BlogSection } from "@/components/blog-section"
import { NewsletterSection } from "@/components/newsletter-section"
import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import { CartSidebar } from "@/components/cart-sidebar"

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        
        <HeroSection />
        <AboutSection />
        <ShopSection />
        <TripsSection />
        <FishingSpotsSection />
        <BoatRentalSection />
        <CommunitySection />
        <BlogSection />
        <NewsletterSection />
      </main>
      <Footer />
      <CartSidebar />
    </div>
  )
}
