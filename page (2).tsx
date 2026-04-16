"use client"

import { useState } from "react"
import { Header } from "@/components/hotel/header"
import { Footer } from "@/components/hotel/footer"
import { Dumbbell, Waves, Utensils, Wine, Sparkles, Car, Briefcase, Music, Clock, Users, MapPin, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const amenities = [
  {
    id: 1,
    icon: Waves,
    title: "Infinity Pool",
    category: "Relaxation",
    description: "Our stunning rooftop infinity pool offers panoramic waterfront views, private cabanas, and attentive poolside service. Enjoy refreshing cocktails as you watch the sunset over the lake.",
    image: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=1200&q=80",
    hours: "6:00 AM - 10:00 PM",
    location: "Rooftop Level",
    features: ["Heated Pool", "Private Cabanas", "Poolside Bar", "Towel Service", "Sun Loungers"],
  },
  {
    id: 2,
    icon: Sparkles,
    title: "Serenity Spa",
    category: "Wellness",
    description: "Immerse yourself in tranquility at our world-class spa, featuring treatments inspired by ancient healing traditions from around the globe. Our expert therapists use premium organic products.",
    image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=1200&q=80",
    hours: "9:00 AM - 9:00 PM",
    location: "Level 3",
    features: ["Massage Therapy", "Facial Treatments", "Sauna & Steam", "Couples Suites", "Meditation Room"],
  },
  {
    id: 3,
    icon: Dumbbell,
    title: "Fitness Center",
    category: "Wellness",
    description: "State-of-the-art fitness facility with the latest equipment, personal trainers, and a variety of classes. From yoga to high-intensity training, achieve your wellness goals with us.",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1200&q=80",
    hours: "24 Hours",
    location: "Level 2",
    features: ["Cardio Equipment", "Free Weights", "Personal Training", "Yoga Studio", "Boxing Ring"],
  },
  {
    id: 4,
    icon: Utensils,
    title: "Fine Dining",
    category: "Culinary",
    description: "Experience culinary excellence at our award-winning restaurants, featuring cuisines from around the world prepared by Michelin-starred chefs using the finest local and imported ingredients.",
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&q=80",
    hours: "Various",
    location: "Multiple Venues",
    features: ["5 Restaurants", "24/7 Room Service", "Private Dining", "Chef's Table", "Wine Pairing"],
  },
  {
    id: 5,
    icon: Wine,
    title: "Wine Cellar",
    category: "Culinary",
    description: "Discover our exclusive collection of over 5,000 rare vintages in our temperature-controlled cellar. Join our sommelier for private tastings and curated pairing experiences.",
    image: "https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?w=1200&q=80",
    hours: "By Appointment",
    location: "Basement Level",
    features: ["5000+ Bottles", "Private Tastings", "Sommelier Service", "Wine Club", "Cellar Tours"],
  },
  {
    id: 6,
    icon: Car,
    title: "Luxury Transportation",
    category: "Services",
    description: "Travel in style with our fleet of luxury vehicles. From airport transfers to city tours, our professional chauffeurs ensure a seamless and elegant travel experience.",
    image: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=1200&q=80",
    hours: "24 Hours",
    location: "Main Entrance",
    features: ["Airport Transfers", "Limousine Service", "Helicopter Pad", "Yacht Charters", "Valet Parking"],
  },
  {
    id: 7,
    icon: Briefcase,
    title: "Business Center",
    category: "Business",
    description: "Fully equipped meeting rooms and conference facilities with cutting-edge technology, dedicated concierge support, and catering services for successful business events.",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=80",
    hours: "24 Hours",
    location: "Level 1",
    features: ["Meeting Rooms", "Conference Hall", "Video Conferencing", "Secretarial Services", "Catering"],
  },
  {
    id: 8,
    icon: Music,
    title: "Entertainment",
    category: "Leisure",
    description: "Enjoy nightly live performances featuring world-class musicians, DJs, and artists at our elegant lounges and bars. From jazz to classical, every evening is memorable.",
    image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=1200&q=80",
    hours: "6:00 PM - 2:00 AM",
    location: "Azure Lounge",
    features: ["Live Music", "DJ Sets", "Private Events", "Cocktail Bar", "VIP Areas"],
  },
]

const categories = ["All", "Wellness", "Culinary", "Services", "Business", "Leisure", "Relaxation"]

export default function AmenitiesPage() {
  const [activeCategory, setActiveCategory] = useState("All")
  const [expandedAmenity, setExpandedAmenity] = useState<number | null>(null)

  const filteredAmenities = activeCategory === "All" 
    ? amenities 
    : amenities.filter(a => a.category === activeCategory)

  return (
    <main className="min-h-screen">
      <Header />
      
      {/* Page Hero */}
      <section className="relative pt-40 pb-24 px-4">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url(https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=1920&q=80)",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/80 to-background" />
        <div className="relative container mx-auto max-w-7xl text-center">
          <p
            className="text-primary/80 text-xl mb-2"
            style={{ fontFamily: "var(--font-cursive)" }}
          >
            ~ World-Class Facilities ~
          </p>
          <h1
            className="text-5xl md:text-6xl gold-gradient mb-4"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Hotel Amenities
          </h1>
          <p className="text-foreground/60 max-w-2xl mx-auto text-lg">
            Discover an array of exceptional amenities designed to elevate every
            moment of your stay with us.
          </p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 px-4 border-b border-primary/10 sticky top-[140px] bg-background/95 backdrop-blur-md z-40">
        <div className="container mx-auto max-w-7xl">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-full text-sm tracking-wider uppercase transition-all ${
                  activeCategory === category
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary/50 border border-primary/20 text-foreground/70 hover:border-primary/50"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Amenities Grid */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-7xl">
          <div className="grid md:grid-cols-2 gap-8">
            {filteredAmenities.map((amenity) => (
              <div
                key={amenity.id}
                className="group bg-card/50 border border-primary/20 rounded-lg overflow-hidden hover:border-primary/50 transition-all"
              >
                {/* Image */}
                <div className="relative aspect-[16/9] overflow-hidden">
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                    style={{ backgroundImage: `url(${amenity.image})` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-primary/90 text-primary-foreground text-xs tracking-wider uppercase rounded-full">
                      {amenity.category}
                    </span>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-10 h-10 rounded-full bg-background/80 backdrop-blur-sm flex items-center justify-center">
                          <amenity.icon className="w-5 h-5 text-primary" />
                        </div>
                        <h3
                          className="text-2xl gold-gradient"
                          style={{ fontFamily: "var(--font-display)" }}
                        >
                          {amenity.title}
                        </h3>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <p className="text-foreground/70 leading-relaxed mb-4">
                    {amenity.description}
                  </p>

                  {/* Info */}
                  <div className="flex flex-wrap gap-4 mb-4 text-sm">
                    <div className="flex items-center gap-2 text-foreground/60">
                      <Clock className="w-4 h-4 text-primary" />
                      {amenity.hours}
                    </div>
                    <div className="flex items-center gap-2 text-foreground/60">
                      <MapPin className="w-4 h-4 text-primary" />
                      {amenity.location}
                    </div>
                  </div>

                  {/* Features */}
                  <div className="flex flex-wrap gap-2">
                    {amenity.features.map((feature) => (
                      <span
                        key={feature}
                        className="px-2 py-1 bg-secondary/50 border border-primary/20 rounded text-xs text-foreground/70"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-secondary/30">
        <div className="container mx-auto max-w-4xl text-center">
          <p
            className="text-primary/80 text-xl mb-2"
            style={{ fontFamily: "var(--font-cursive)" }}
          >
            ~ Experience It All ~
          </p>
          <h2
            className="text-3xl md:text-4xl gold-gradient mb-4"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Ready to Indulge?
          </h2>
          <p className="text-foreground/60 mb-8">
            Book your stay today and enjoy complimentary access to all our world-class amenities.
            Our concierge team is ready to customize your experience.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90 tracking-widest uppercase px-8" asChild>
              <Link href="/booking">Book Your Stay</Link>
            </Button>
            <Button variant="outline" className="border-primary/50 text-primary hover:bg-primary/10 tracking-widest uppercase px-8" asChild>
              <Link href="/contact">Contact Concierge</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
