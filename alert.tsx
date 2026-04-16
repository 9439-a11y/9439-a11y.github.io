"use client"

import { useEffect, useRef, useState } from "react"
import { Clock, Star, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"

const restaurants = [
  {
    name: "La Maison d'Or",
    cuisine: "French Fine Dining",
    description: "An exquisite culinary journey through the finest French cuisine, featuring locally sourced ingredients and an extensive wine collection.",
    hours: "6:00 PM - 11:00 PM",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?w=800&q=80",
    dress: "Smart Elegant",
  },
  {
    name: "Sakura Gardens",
    cuisine: "Japanese Omakase",
    description: "Experience the art of Japanese cuisine with our master chefs, offering an intimate omakase experience with the freshest seasonal ingredients.",
    hours: "5:30 PM - 10:30 PM",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1579027989536-b7b1f875659b?w=800&q=80",
    dress: "Smart Casual",
  },
  {
    name: "The Terrace",
    cuisine: "Mediterranean Grill",
    description: "Al fresco dining with breathtaking waterfront views, featuring fresh seafood and premium cuts prepared on our signature charcoal grill.",
    hours: "12:00 PM - 10:00 PM",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80",
    dress: "Casual Elegant",
  },
]

export function DiningSection() {
  const [isVisible, setIsVisible] = useState(false)
  const [activeRestaurant, setActiveRestaurant] = useState(0)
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
    <section id="dining" ref={sectionRef} className="py-24 px-4">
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
            ~ Culinary Excellence ~
          </p>
          <h2
            className="text-4xl md:text-5xl gold-gradient mb-4"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Dining Experiences
          </h2>
          <p className="text-foreground/60 max-w-2xl mx-auto">
            Embark on a gastronomic journey at our award-winning restaurants,
            where world-class chefs create unforgettable culinary masterpieces.
          </p>
        </div>

        {/* Restaurant Showcase */}
        <div
          className={`grid lg:grid-cols-5 gap-8 transition-all duration-700 delay-200 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {/* Restaurant List */}
          <div className="lg:col-span-2 space-y-4">
            {restaurants.map((restaurant, index) => (
              <button
                key={restaurant.name}
                onClick={() => setActiveRestaurant(index)}
                className={`w-full text-left p-4 rounded-lg border transition-all duration-300 ${
                  index === activeRestaurant
                    ? "bg-primary/10 border-primary"
                    : "bg-card/50 border-primary/20 hover:border-primary/40"
                }`}
              >
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3
                      className={`text-xl ${
                        index === activeRestaurant ? "gold-gradient" : "text-foreground"
                      }`}
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {restaurant.name}
                    </h3>
                    <p className="text-primary/70 text-sm">{restaurant.cuisine}</p>
                  </div>
                  <div className="flex items-center gap-1 text-primary">
                    <Star className="w-4 h-4 fill-primary" />
                    <span className="text-sm">{restaurant.rating}</span>
                  </div>
                </div>
                <div className="flex items-center gap-4 text-foreground/50 text-sm">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {restaurant.hours}
                  </span>
                </div>
              </button>
            ))}
          </div>

          {/* Restaurant Details */}
          <div className="lg:col-span-3">
            <div className="relative rounded-lg overflow-hidden">
              <div
                className="aspect-[16/10] bg-cover bg-center"
                style={{ backgroundImage: `url(${restaurants[activeRestaurant].image})` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
              
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3
                  className="text-3xl gold-gradient mb-2"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {restaurants[activeRestaurant].name}
                </h3>
                <p className="text-foreground/70 mb-4">
                  {restaurants[activeRestaurant].description}
                </p>
                <div className="flex flex-wrap items-center gap-4 mb-4">
                  <span className="px-3 py-1 bg-secondary/50 border border-primary/20 rounded-full text-sm text-foreground/70">
                    {restaurants[activeRestaurant].cuisine}
                  </span>
                  <span className="px-3 py-1 bg-secondary/50 border border-primary/20 rounded-full text-sm text-foreground/70">
                    Dress Code: {restaurants[activeRestaurant].dress}
                  </span>
                </div>
                <Button className="bg-primary text-primary-foreground hover:bg-primary/90 tracking-widest uppercase">
                  Reserve a Table
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
