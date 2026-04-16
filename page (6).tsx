"use client"

import { useState } from "react"
import { Header } from "@/components/hotel/header"
import { Footer } from "@/components/hotel/footer"
import { Clock, Star, Users, Wine, UtensilsCrossed, Coffee, GlassWater } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const restaurants = [
  {
    id: 1,
    name: "La Maison d'Or",
    cuisine: "French Fine Dining",
    description: "An exquisite culinary journey through the finest French cuisine, featuring locally sourced ingredients and an extensive wine collection. Our Michelin-starred chef creates seasonal tasting menus that celebrate the art of French gastronomy.",
    hours: "6:00 PM - 11:00 PM",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?w=1200&q=80",
    dress: "Smart Elegant",
    capacity: "60 seats",
    signature: "Truffle-infused Beef Wellington",
    price: "$$$$",
  },
  {
    id: 2,
    name: "Sakura Gardens",
    cuisine: "Japanese Omakase",
    description: "Experience the art of Japanese cuisine with our master chefs, offering an intimate omakase experience with the freshest seasonal ingredients flown in daily from Tokyo's Tsukiji Market.",
    hours: "5:30 PM - 10:30 PM",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1579027989536-b7b1f875659b?w=1200&q=80",
    dress: "Smart Casual",
    capacity: "24 seats",
    signature: "12-Course Omakase Experience",
    price: "$$$$",
  },
  {
    id: 3,
    name: "The Terrace",
    cuisine: "Mediterranean Grill",
    description: "Al fresco dining with breathtaking waterfront views, featuring fresh seafood and premium cuts prepared on our signature charcoal grill. Perfect for romantic dinners under the stars.",
    hours: "12:00 PM - 10:00 PM",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&q=80",
    dress: "Casual Elegant",
    capacity: "120 seats",
    signature: "Grilled Mediterranean Sea Bass",
    price: "$$$",
  },
  {
    id: 4,
    name: "Azure Lounge",
    cuisine: "Cocktails & Small Plates",
    description: "An elegant lounge bar featuring innovative cocktails crafted by world-renowned mixologists, paired with refined small plates. Live jazz performances every evening.",
    hours: "4:00 PM - 2:00 AM",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=1200&q=80",
    dress: "Smart Casual",
    capacity: "80 seats",
    signature: "Golden Soar Signature Martini",
    price: "$$$",
  },
  {
    id: 5,
    name: "The Patisserie",
    cuisine: "French Pastry & Cafe",
    description: "Indulge in handcrafted pastries, artisan breads, and premium coffees in our charming Parisian-style cafe. Perfect for afternoon tea or a leisurely breakfast.",
    hours: "7:00 AM - 7:00 PM",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1200&q=80",
    dress: "Casual",
    capacity: "40 seats",
    signature: "Classic French Croissant",
    price: "$$",
  },
  {
    id: 6,
    name: "Poolside Cabana",
    cuisine: "Light Bites & Refreshments",
    description: "Enjoy refreshing drinks and light gourmet bites while lounging by our stunning infinity pool. Fresh smoothies, salads, and healthy options available all day.",
    hours: "10:00 AM - 6:00 PM",
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=1200&q=80",
    dress: "Resort Casual",
    capacity: "50 seats",
    signature: "Tropical Fruit Platter",
    price: "$$",
  },
]

const features = [
  { icon: Wine, label: "Sommelier Service", description: "Expert wine pairings" },
  { icon: UtensilsCrossed, label: "Private Dining", description: "Exclusive experiences" },
  { icon: Coffee, label: "24/7 Room Service", description: "Always available" },
  { icon: GlassWater, label: "Dietary Options", description: "All preferences catered" },
]

export default function DiningPage() {
  const [selectedRestaurant, setSelectedRestaurant] = useState<number | null>(null)

  return (
    <main className="min-h-screen">
      <Header />
      
      {/* Page Hero */}
      <section className="relative pt-40 pb-24 px-4">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url(https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&q=80)",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/80 to-background" />
        <div className="relative container mx-auto max-w-7xl text-center">
          <p
            className="text-primary/80 text-xl mb-2"
            style={{ fontFamily: "var(--font-cursive)" }}
          >
            ~ Culinary Excellence ~
          </p>
          <h1
            className="text-5xl md:text-6xl gold-gradient mb-4"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Dining Experiences
          </h1>
          <p className="text-foreground/60 max-w-2xl mx-auto text-lg">
            Embark on a gastronomic journey at our award-winning restaurants,
            where world-class chefs create unforgettable culinary masterpieces.
          </p>
        </div>
      </section>

      {/* Features Bar */}
      <section className="py-12 px-4 border-b border-primary/10">
        <div className="container mx-auto max-w-7xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {features.map((feature) => (
              <div key={feature.label} className="flex items-center gap-4 justify-center">
                <div className="w-12 h-12 rounded-full border border-primary/30 flex items-center justify-center">
                  <feature.icon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-foreground font-medium">{feature.label}</p>
                  <p className="text-foreground/60 text-sm">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Restaurants */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-7xl">
          <div className="space-y-16">
            {restaurants.map((restaurant, index) => (
              <div
                key={restaurant.id}
                className={`grid lg:grid-cols-2 gap-8 items-center ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                {/* Image */}
                <div className={`relative group ${index % 2 === 1 ? "lg:order-2" : ""}`}>
                  <div className="relative aspect-[16/10] overflow-hidden rounded-lg">
                    <div
                      className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                      style={{ backgroundImage: `url(${restaurant.image})` }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
                    <div className="absolute top-4 right-4 flex items-center gap-1 bg-background/80 backdrop-blur-sm px-3 py-1 rounded-full">
                      <Star className="w-4 h-4 fill-primary text-primary" />
                      <span className="text-sm text-foreground">{restaurant.rating}</span>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                  <p className="text-primary/70 text-sm tracking-wider uppercase mb-2">
                    {restaurant.cuisine}
                  </p>
                  <h2
                    className="text-3xl md:text-4xl gold-gradient mb-4"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {restaurant.name}
                  </h2>
                  <p className="text-foreground/70 leading-relaxed mb-6">
                    {restaurant.description}
                  </p>

                  {/* Details */}
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="flex items-center gap-2 text-foreground/60">
                      <Clock className="w-4 h-4 text-primary" />
                      <span className="text-sm">{restaurant.hours}</span>
                    </div>
                    <div className="flex items-center gap-2 text-foreground/60">
                      <Users className="w-4 h-4 text-primary" />
                      <span className="text-sm">{restaurant.capacity}</span>
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    <span className="px-3 py-1 bg-secondary/50 border border-primary/20 rounded-full text-sm text-foreground/70">
                      {restaurant.dress}
                    </span>
                    <span className="px-3 py-1 bg-secondary/50 border border-primary/20 rounded-full text-sm text-foreground/70">
                      {restaurant.price}
                    </span>
                    <span className="px-3 py-1 bg-primary/10 border border-primary/30 rounded-full text-sm text-primary">
                      Signature: {restaurant.signature}
                    </span>
                  </div>

                  <Button className="bg-primary text-primary-foreground hover:bg-primary/90 tracking-widest uppercase" asChild>
                    <Link href="/contact">Reserve a Table</Link>
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Private Dining CTA */}
      <section className="py-20 px-4 bg-secondary/30">
        <div className="container mx-auto max-w-4xl text-center">
          <p
            className="text-primary/80 text-xl mb-2"
            style={{ fontFamily: "var(--font-cursive)" }}
          >
            ~ Exclusive Events ~
          </p>
          <h2
            className="text-3xl md:text-4xl gold-gradient mb-4"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Private Dining Experiences
          </h2>
          <p className="text-foreground/60 mb-8 max-w-2xl mx-auto">
            Host your special occasions in our private dining rooms, featuring 
            customized menus, dedicated service, and an intimate ambiance 
            perfect for celebrations, business dinners, or romantic evenings.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90 tracking-widest uppercase px-8" asChild>
              <Link href="/contact">Plan Your Event</Link>
            </Button>
            <Button variant="outline" className="border-primary/50 text-primary hover:bg-primary/10 tracking-widest uppercase px-8">
              View Menus
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
