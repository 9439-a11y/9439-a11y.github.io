"use client"

import { useState } from "react"
import { Header } from "@/components/hotel/header"
import { Footer } from "@/components/hotel/footer"
import { Bed, Bath, Users, Maximize, Wifi, Wind, Tv, Coffee, UtensilsCrossed, Waves, Car, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"

const rooms = [
  {
    id: 1,
    name: "Deluxe Room",
    description: "Elegant comfort with stunning city views, perfect for couples seeking refined relaxation. Features premium bedding, a marble bathroom with rain shower, and a private balcony overlooking the city lights.",
    price: 350,
    size: "45 sqm",
    guests: 2,
    beds: "1 King Bed",
    image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80",
    features: ["City View", "Marble Bathroom", "Mini Bar", "Balcony", "Rain Shower"],
    badge: null,
  },
  {
    id: 2,
    name: "Executive Suite",
    description: "Spacious luxury featuring a separate living area and panoramic waterfront views. The Executive Suite offers an expansive workspace, premium entertainment system, and butler service on request.",
    price: 550,
    size: "75 sqm",
    guests: 3,
    beds: "1 King Bed",
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80",
    features: ["Lake View", "Living Room", "Butler Service", "Workspace", "Soaking Tub"],
    badge: "Popular",
  },
  {
    id: 3,
    name: "Penthouse Suite",
    description: "The pinnacle of luxury with wraparound terrace and private jacuzzi overlooking the lake. Includes a fully equipped kitchen, dining area for six, and exclusive access to the Penthouse Lounge.",
    price: 950,
    size: "120 sqm",
    guests: 4,
    beds: "2 King Beds",
    image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80",
    features: ["Private Terrace", "Jacuzzi", "Dining Area", "Kitchen", "Lounge Access"],
    badge: "Exclusive",
  },
  {
    id: 4,
    name: "Presidential Suite",
    description: "Ultimate grandeur with a private cinema, chef kitchen, and personal butler around the clock. This two-story masterpiece features a grand spiral staircase, art collection, and helicopter transfer option.",
    price: 2500,
    size: "250 sqm",
    guests: 6,
    beds: "3 King Beds",
    image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800&q=80",
    features: ["Private Cinema", "Chef Kitchen", "24/7 Butler", "Art Collection", "Helipad Access"],
    badge: "Ultra Luxury",
  },
  {
    id: 5,
    name: "Family Suite",
    description: "Perfect for families, featuring interconnecting rooms, a dedicated kids area with games, and a spacious living room. Includes complimentary access to kids club and family-friendly amenities.",
    price: 650,
    size: "95 sqm",
    guests: 5,
    beds: "1 King + 2 Twin",
    image: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=800&q=80",
    features: ["Kids Area", "Connecting Rooms", "Kids Club", "Game Console", "Baby Amenities"],
    badge: "Family Favorite",
  },
  {
    id: 6,
    name: "Garden Villa",
    description: "A private oasis with direct garden access, outdoor shower, and secluded plunge pool. This standalone villa offers complete privacy with lush tropical surroundings and personalized service.",
    price: 1200,
    size: "150 sqm",
    guests: 4,
    beds: "2 King Beds",
    image: "https://images.unsplash.com/photo-1602002418082-a4443e081dd1?w=800&q=80",
    features: ["Private Pool", "Garden Access", "Outdoor Shower", "BBQ Area", "Privacy"],
    badge: "Secluded",
  },
]

const amenities = [
  { icon: Wifi, label: "High-Speed WiFi" },
  { icon: Wind, label: "Climate Control" },
  { icon: Tv, label: "Smart TV" },
  { icon: Coffee, label: "Coffee Machine" },
  { icon: UtensilsCrossed, label: "Room Service" },
  { icon: Waves, label: "Pool Access" },
  { icon: Car, label: "Valet Parking" },
  { icon: Sparkles, label: "Daily Housekeeping" },
]

export default function RoomsPage() {
  const [selectedRoom, setSelectedRoom] = useState<number | null>(null)

  return (
    <main className="min-h-screen">
      <Header />
      
      {/* Page Hero */}
      <section className="relative pt-40 pb-24 px-4">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url(https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1920&q=80)",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/80 to-background" />
        <div className="relative container mx-auto max-w-7xl text-center">
          <p
            className="text-primary/80 text-xl mb-2"
            style={{ fontFamily: "var(--font-cursive)" }}
          >
            ~ Accommodations ~
          </p>
          <h1
            className="text-5xl md:text-6xl gold-gradient mb-4"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Rooms & Suites
          </h1>
          <p className="text-foreground/60 max-w-2xl mx-auto text-lg">
            Each of our meticulously designed spaces offers a sanctuary of comfort,
            adorned with the finest furnishings and amenities.
          </p>
        </div>
      </section>

      {/* Standard Amenities */}
      <section className="py-12 px-4 border-b border-primary/10">
        <div className="container mx-auto max-w-7xl">
          <p className="text-center text-foreground/60 mb-6">All rooms include:</p>
          <div className="flex flex-wrap justify-center gap-6 md:gap-10">
            {amenities.map((amenity) => (
              <div key={amenity.label} className="flex items-center gap-2 text-foreground/70">
                <amenity.icon className="w-5 h-5 text-primary" />
                <span className="text-sm">{amenity.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Rooms Grid */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-7xl">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {rooms.map((room) => (
              <div
                key={room.id}
                className={`group bg-card/50 border rounded-lg overflow-hidden transition-all duration-300 hover:border-primary/50 cursor-pointer ${
                  selectedRoom === room.id ? "border-primary ring-2 ring-primary/20" : "border-primary/20"
                }`}
                onClick={() => setSelectedRoom(selectedRoom === room.id ? null : room.id)}
              >
                {/* Image */}
                <div className="relative aspect-[4/3] overflow-hidden">
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                    style={{ backgroundImage: `url(${room.image})` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
                  {room.badge && (
                    <Badge className="absolute top-4 right-4 bg-primary text-primary-foreground">
                      {room.badge}
                    </Badge>
                  )}
                  <div className="absolute bottom-4 left-4">
                    <p className="text-2xl gold-gradient" style={{ fontFamily: "var(--font-display)" }}>
                      ${room.price}
                      <span className="text-foreground/50 text-sm">/night</span>
                    </p>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3
                    className="text-2xl gold-gradient mb-2"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {room.name}
                  </h3>
                  
                  {/* Specs */}
                  <div className="flex flex-wrap gap-4 mb-4 text-sm text-foreground/60">
                    <div className="flex items-center gap-1">
                      <Maximize className="w-4 h-4 text-primary" />
                      {room.size}
                    </div>
                    <div className="flex items-center gap-1">
                      <Users className="w-4 h-4 text-primary" />
                      Up to {room.guests}
                    </div>
                    <div className="flex items-center gap-1">
                      <Bed className="w-4 h-4 text-primary" />
                      {room.beds}
                    </div>
                  </div>

                  <p className="text-foreground/70 text-sm leading-relaxed mb-4 line-clamp-2">
                    {room.description}
                  </p>

                  {/* Features */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {room.features.slice(0, 3).map((feature) => (
                      <span
                        key={feature}
                        className="px-2 py-1 bg-secondary/50 border border-primary/20 rounded text-xs text-foreground/70"
                      >
                        {feature}
                      </span>
                    ))}
                    {room.features.length > 3 && (
                      <span className="px-2 py-1 text-xs text-primary">
                        +{room.features.length - 3} more
                      </span>
                    )}
                  </div>

                  <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90 tracking-widest uppercase" asChild>
                    <Link href={`/booking?room=${room.id}`}>Book This Room</Link>
                  </Button>
                </div>

                {/* Expanded Details */}
                {selectedRoom === room.id && (
                  <div className="px-6 pb-6 pt-0 border-t border-primary/10 mt-0">
                    <p className="text-foreground/70 text-sm leading-relaxed mb-4">
                      {room.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {room.features.map((feature) => (
                        <span
                          key={feature}
                          className="px-3 py-1 bg-primary/10 border border-primary/30 rounded-full text-xs text-primary"
                        >
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 border-t border-primary/10">
        <div className="container mx-auto max-w-4xl text-center">
          <p
            className="text-primary/80 text-xl mb-2"
            style={{ fontFamily: "var(--font-cursive)" }}
          >
            ~ Special Requests ~
          </p>
          <h2
            className="text-3xl md:text-4xl gold-gradient mb-4"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Need Something Special?
          </h2>
          <p className="text-foreground/60 mb-8">
            Our concierge team is available 24/7 to accommodate special requests,
            from room customizations to surprise arrangements for loved ones.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90 tracking-widest uppercase px-8" asChild>
              <Link href="/contact">Contact Concierge</Link>
            </Button>
            <Button variant="outline" className="border-primary/50 text-primary hover:bg-primary/10 tracking-widest uppercase px-8" asChild>
              <Link href="/booking">Make a Reservation</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
