"use client"

import { useEffect, useRef, useState } from "react"
import { Dumbbell, Waves, Utensils, Wine, Sparkles, Car, Briefcase, Music } from "lucide-react"

const amenities = [
  {
    icon: Waves,
    title: "Infinity Pool",
    description: "Stunning rooftop infinity pool overlooking the waterfront with private cabanas.",
    image: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=400&q=80",
  },
  {
    icon: Sparkles,
    title: "Serenity Spa",
    description: "World-class spa treatments inspired by ancient healing traditions.",
    image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=400&q=80",
  },
  {
    icon: Dumbbell,
    title: "Fitness Center",
    description: "State-of-the-art equipment with personal trainers available 24/7.",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&q=80",
  },
  {
    icon: Utensils,
    title: "Fine Dining",
    description: "Award-winning restaurants featuring cuisine from around the world.",
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&q=80",
  },
  {
    icon: Wine,
    title: "Wine Cellar",
    description: "Exclusive collection of rare vintages in our temperature-controlled cellar.",
    image: "https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?w=400&q=80",
  },
  {
    icon: Car,
    title: "Valet Service",
    description: "Complimentary luxury vehicle service and airport transfers.",
    image: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=400&q=80",
  },
  {
    icon: Briefcase,
    title: "Business Center",
    description: "Fully equipped meeting rooms with concierge support.",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&q=80",
  },
  {
    icon: Music,
    title: "Live Entertainment",
    description: "Nightly performances featuring world-class musicians and artists.",
    image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=400&q=80",
  },
]

export function AmenitiesSection() {
  const [isVisible, setIsVisible] = useState(false)
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section id="amenities" ref={sectionRef} className="py-24 px-4 bg-secondary/30">
      <div className="container mx-auto max-w-7xl">
        {/* Section Header */}
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <p
            className="text-primary/80 text-xl mb-2"
            style={{ fontFamily: "var(--font-cursive)" }}
          >
            ~ World-Class Facilities ~
          </p>
          <h2
            className="text-4xl md:text-5xl gold-gradient mb-4"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Hotel Amenities
          </h2>
          <p className="text-foreground/60 max-w-2xl mx-auto">
            Discover an array of exceptional amenities designed to elevate every
            moment of your stay with us.
          </p>
        </div>

        {/* Amenities Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {amenities.map((amenity, index) => (
            <div
              key={amenity.title}
              className={`group relative overflow-hidden rounded-lg bg-card border border-primary/20 transition-all duration-500 cursor-pointer ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {/* Background Image */}
              <div
                className="absolute inset-0 bg-cover bg-center transition-all duration-500"
                style={{
                  backgroundImage: `url(${amenity.image})`,
                  opacity: hoveredIndex === index ? 0.3 : 0,
                  transform: hoveredIndex === index ? "scale(1.1)" : "scale(1)",
                }}
              />

              {/* Content */}
              <div className="relative p-6 h-full flex flex-col items-center text-center z-10">
                <div
                  className={`w-16 h-16 rounded-full border-2 border-primary/30 flex items-center justify-center mb-4 transition-all duration-300 ${
                    hoveredIndex === index
                      ? "bg-primary border-primary scale-110"
                      : "bg-secondary/50"
                  }`}
                >
                  <amenity.icon
                    className={`w-7 h-7 transition-colors ${
                      hoveredIndex === index ? "text-primary-foreground" : "text-primary"
                    }`}
                  />
                </div>
                <h3
                  className="text-xl mb-2 gold-gradient"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {amenity.title}
                </h3>
                <p className="text-foreground/60 text-sm leading-relaxed">
                  {amenity.description}
                </p>
              </div>

              {/* Hover border effect */}
              <div
                className={`absolute inset-0 border-2 border-primary rounded-lg transition-opacity duration-300 ${
                  hoveredIndex === index ? "opacity-100" : "opacity-0"
                }`}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
