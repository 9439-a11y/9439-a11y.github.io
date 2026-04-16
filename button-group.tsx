"use client"

import { useState, useEffect, useRef } from "react"
import { Bed, Bath, Users, Maximize, Wifi, Wind, Tv, Coffee, ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

const rooms = [
  {
    id: 1,
    name: "Deluxe Room",
    description: "Elegant comfort with stunning city views, perfect for couples seeking refined relaxation.",
    price: 350,
    size: "45 sqm",
    guests: 2,
    beds: "1 King Bed",
    image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80",
    features: ["City View", "Marble Bathroom", "Mini Bar"],
    badge: null,
  },
  {
    id: 2,
    name: "Executive Suite",
    description: "Spacious luxury featuring a separate living area and panoramic waterfront views.",
    price: 550,
    size: "75 sqm",
    guests: 3,
    beds: "1 King Bed",
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80",
    features: ["Lake View", "Living Room", "Butler Service"],
    badge: "Popular",
  },
  {
    id: 3,
    name: "Penthouse Suite",
    description: "The pinnacle of luxury with wraparound terrace and private jacuzzi overlooking the lake.",
    price: 950,
    size: "120 sqm",
    guests: 4,
    beds: "2 King Beds",
    image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80",
    features: ["Private Terrace", "Jacuzzi", "Dining Area"],
    badge: "Exclusive",
  },
  {
    id: 4,
    name: "Presidential Suite",
    description: "Ultimate grandeur with a private cinema, chef kitchen, and personal butler around the clock.",
    price: 2500,
    size: "250 sqm",
    guests: 6,
    beds: "3 King Beds",
    image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800&q=80",
    features: ["Private Cinema", "Chef Kitchen", "24/7 Butler"],
    badge: "Ultra Luxury",
  },
]

const amenities = [
  { icon: Wifi, label: "High-Speed WiFi" },
  { icon: Wind, label: "Climate Control" },
  { icon: Tv, label: "Smart TV" },
  { icon: Coffee, label: "Coffee Machine" },
]

export function RoomsSection() {
  const [activeRoom, setActiveRoom] = useState(0)
  const [isVisible, setIsVisible] = useState(false)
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

  const nextRoom = () => setActiveRoom((prev) => (prev + 1) % rooms.length)
  const prevRoom = () => setActiveRoom((prev) => (prev - 1 + rooms.length) % rooms.length)

  return (
    <section id="rooms" ref={sectionRef} className="py-24 px-4">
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
            ~ Accommodations ~
          </p>
          <h2
            className="text-4xl md:text-5xl gold-gradient mb-4"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Exquisite Rooms & Suites
          </h2>
          <p className="text-foreground/60 max-w-2xl mx-auto">
            Each of our meticulously designed spaces offers a sanctuary of comfort,
            adorned with the finest furnishings and amenities.
          </p>
        </div>

        {/* Room Showcase */}
        <div
          className={`grid lg:grid-cols-2 gap-8 mb-12 transition-all duration-700 delay-200 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {/* Image */}
          <div className="relative group overflow-hidden rounded-lg">
            <div
              className="aspect-[4/3] bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
              style={{ backgroundImage: `url(${rooms[activeRoom].image})` }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
            
            {/* Navigation Arrows */}
            <button
              onClick={prevRoom}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-background/80 backdrop-blur-sm border border-primary/30 rounded-full flex items-center justify-center text-primary hover:bg-primary hover:text-primary-foreground transition-all"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={nextRoom}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-background/80 backdrop-blur-sm border border-primary/30 rounded-full flex items-center justify-center text-primary hover:bg-primary hover:text-primary-foreground transition-all"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            {/* Badge */}
            {rooms[activeRoom].badge && (
              <Badge className="absolute top-4 right-4 bg-primary text-primary-foreground">
                {rooms[activeRoom].badge}
              </Badge>
            )}
          </div>

          {/* Room Details */}
          <div className="flex flex-col justify-center">
            <div className="mb-6">
              <h3
                className="text-3xl md:text-4xl gold-gradient mb-2"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {rooms[activeRoom].name}
              </h3>
              <p className="text-foreground/70 leading-relaxed">
                {rooms[activeRoom].description}
              </p>
            </div>

            {/* Room Specs */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              <div className="flex items-center gap-2 text-foreground/60">
                <Maximize className="w-4 h-4 text-primary" />
                <span className="text-sm">{rooms[activeRoom].size}</span>
              </div>
              <div className="flex items-center gap-2 text-foreground/60">
                <Users className="w-4 h-4 text-primary" />
                <span className="text-sm">Up to {rooms[activeRoom].guests}</span>
              </div>
              <div className="flex items-center gap-2 text-foreground/60">
                <Bed className="w-4 h-4 text-primary" />
                <span className="text-sm">{rooms[activeRoom].beds}</span>
              </div>
              <div className="flex items-center gap-2 text-foreground/60">
                <Bath className="w-4 h-4 text-primary" />
                <span className="text-sm">Ensuite</span>
              </div>
            </div>

            {/* Features */}
            <div className="flex flex-wrap gap-2 mb-6">
              {rooms[activeRoom].features.map((feature) => (
                <span
                  key={feature}
                  className="px-3 py-1 bg-secondary/50 border border-primary/20 rounded-full text-sm text-foreground/70"
                >
                  {feature}
                </span>
              ))}
            </div>

            {/* Included Amenities */}
            <div className="flex flex-wrap gap-4 mb-8">
              {amenities.map((amenity) => (
                <div key={amenity.label} className="flex items-center gap-2 text-foreground/50 text-sm">
                  <amenity.icon className="w-4 h-4 text-primary" />
                  <span>{amenity.label}</span>
                </div>
              ))}
            </div>

            {/* Price and CTA */}
            <div className="flex items-center justify-between">
              <div>
                <p className="text-foreground/50 text-sm">Starting from</p>
                <p className="text-3xl gold-gradient" style={{ fontFamily: "var(--font-display)" }}>
                  ${rooms[activeRoom].price}
                  <span className="text-foreground/50 text-base">/night</span>
                </p>
              </div>
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90 tracking-widest uppercase px-8">
                Book This Room
              </Button>
            </div>
          </div>
        </div>

        {/* Room Thumbnails */}
        <div
          className={`flex justify-center gap-4 transition-all duration-700 delay-300 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {rooms.map((room, index) => (
            <button
              key={room.id}
              onClick={() => setActiveRoom(index)}
              className={`w-20 h-20 md:w-24 md:h-24 rounded-lg overflow-hidden border-2 transition-all ${
                index === activeRoom
                  ? "border-primary scale-105"
                  : "border-transparent opacity-60 hover:opacity-100"
              }`}
            >
              <div
                className="w-full h-full bg-cover bg-center"
                style={{ backgroundImage: `url(${room.image})` }}
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
