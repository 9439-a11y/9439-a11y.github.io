"use client"

import { useState } from "react"
import { Header } from "@/components/hotel/header"
import { Footer } from "@/components/hotel/footer"
import { X, ChevronLeft, ChevronRight, Download, Share2, ZoomIn } from "lucide-react"
import { Button } from "@/components/ui/button"

const galleryImages = [
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-52q1YpWmDcffij9wblub0XJIKd1Xw0.png",
    alt: "Hotel Exterior at Night",
    category: "Exterior",
    description: "The magnificent Golden Soar illuminated at twilight, reflecting on the serene lake waters.",
  },
  {
    src: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=1200&q=80",
    alt: "Luxury Suite",
    category: "Rooms",
    description: "Our Presidential Suite featuring elegant decor and panoramic views.",
  },
  {
    src: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=1200&q=80",
    alt: "Infinity Pool",
    category: "Amenities",
    description: "The rooftop infinity pool overlooking the stunning waterfront.",
  },
  {
    src: "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?w=1200&q=80",
    alt: "Fine Dining",
    category: "Dining",
    description: "La Maison d'Or, our award-winning French restaurant.",
  },
  {
    src: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1200&q=80",
    alt: "Executive Suite",
    category: "Rooms",
    description: "Spacious Executive Suite with contemporary luxury appointments.",
  },
  {
    src: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=1200&q=80",
    alt: "Spa Treatment",
    category: "Spa",
    description: "Rejuvenating treatments at the Serenity Spa.",
  },
  {
    src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&q=80",
    alt: "Restaurant Interior",
    category: "Dining",
    description: "The Terrace restaurant with stunning Mediterranean ambiance.",
  },
  {
    src: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=1200&q=80",
    alt: "Penthouse View",
    category: "Rooms",
    description: "Breathtaking views from the Penthouse Suite terrace.",
  },
  {
    src: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1200&q=80",
    alt: "Deluxe Room",
    category: "Rooms",
    description: "Our Deluxe Room offering comfort and style.",
  },
  {
    src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&q=80",
    alt: "Gourmet Cuisine",
    category: "Dining",
    description: "Exquisite dishes crafted by our Michelin-starred chefs.",
  },
  {
    src: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1200&q=80",
    alt: "Fitness Center",
    category: "Amenities",
    description: "State-of-the-art fitness facilities available 24/7.",
  },
  {
    src: "https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?w=1200&q=80",
    alt: "Wine Cellar",
    category: "Dining",
    description: "Our exclusive wine cellar with over 5,000 vintages.",
  },
  {
    src: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=1200&q=80",
    alt: "Family Suite",
    category: "Rooms",
    description: "Spacious Family Suite designed for comfort and convenience.",
  },
  {
    src: "https://images.unsplash.com/photo-1602002418082-a4443e081dd1?w=1200&q=80",
    alt: "Garden Villa",
    category: "Rooms",
    description: "Private Garden Villa with secluded plunge pool.",
  },
  {
    src: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=1200&q=80",
    alt: "Azure Lounge",
    category: "Dining",
    description: "Live entertainment and signature cocktails at Azure Lounge.",
  },
  {
    src: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=1200&q=80",
    alt: "Live Entertainment",
    category: "Amenities",
    description: "World-class musical performances every evening.",
  },
]

const categories = ["All", "Exterior", "Rooms", "Amenities", "Dining", "Spa"]

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState("All")
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [lightboxIndex, setLightboxIndex] = useState(0)

  const filteredImages =
    activeCategory === "All"
      ? galleryImages
      : galleryImages.filter((img) => img.category === activeCategory)

  const openLightbox = (index: number) => {
    setLightboxIndex(index)
    setLightboxOpen(true)
  }

  const nextImage = () => setLightboxIndex((prev) => (prev + 1) % filteredImages.length)
  const prevImage = () => setLightboxIndex((prev) => (prev - 1 + filteredImages.length) % filteredImages.length)

  return (
    <main className="min-h-screen">
      <Header />
      
      {/* Page Hero */}
      <section className="relative pt-40 pb-24 px-4">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url(https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-52q1YpWmDcffij9wblub0XJIKd1Xw0.png)",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/80 to-background" />
        <div className="relative container mx-auto max-w-7xl text-center">
          <p
            className="text-primary/80 text-xl mb-2"
            style={{ fontFamily: "var(--font-cursive)" }}
          >
            ~ Visual Journey ~
          </p>
          <h1
            className="text-5xl md:text-6xl gold-gradient mb-4"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Photo Gallery
          </h1>
          <p className="text-foreground/60 max-w-2xl mx-auto text-lg">
            Explore the beauty and elegance of The Golden Soar through our
            curated collection of images.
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

      {/* Gallery Grid */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-7xl">
          {/* Masonry-style Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filteredImages.map((image, index) => {
              // Create varied heights for masonry effect
              const isLarge = index % 5 === 0 || index % 7 === 0
              return (
                <button
                  key={image.src + index}
                  onClick={() => openLightbox(index)}
                  className={`group relative overflow-hidden rounded-lg ${
                    isLarge ? "md:col-span-2 md:row-span-2" : ""
                  }`}
                  style={{ aspectRatio: isLarge ? "1" : "4/3" }}
                >
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                    style={{ backgroundImage: `url(${image.src})` }}
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-colors duration-300" />
                  
                  {/* Hover overlay */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 p-4">
                    <ZoomIn className="w-8 h-8 text-white mb-3" />
                    <p className="text-white text-center font-medium">{image.alt}</p>
                    <span className="text-white/60 text-sm mt-1">{image.category}</span>
                  </div>

                  {/* Bottom label */}
                  <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/70 to-transparent opacity-100 group-hover:opacity-0 transition-opacity">
                    <p className="text-white text-sm">{image.alt}</p>
                  </div>
                </button>
              )
            })}
          </div>

          {/* Image count */}
          <div className="text-center mt-12 text-foreground/60">
            Showing {filteredImages.length} of {galleryImages.length} images
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightboxOpen && (
        <div className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center">
          {/* Close button */}
          <button
            onClick={() => setLightboxOpen(false)}
            className="absolute top-4 right-4 text-white/70 hover:text-white transition-colors z-10 p-2"
          >
            <X className="w-8 h-8" />
          </button>

          {/* Navigation */}
          <button
            onClick={prevImage}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            onClick={nextImage}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Image */}
          <div className="max-w-6xl w-full px-16">
            <img
              src={filteredImages[lightboxIndex].src}
              alt={filteredImages[lightboxIndex].alt}
              className="max-w-full max-h-[70vh] object-contain mx-auto"
            />
            <div className="text-center mt-6">
              <p className="text-white text-xl" style={{ fontFamily: "var(--font-display)" }}>
                {filteredImages[lightboxIndex].alt}
              </p>
              <p className="text-white/60 mt-2 max-w-2xl mx-auto">
                {filteredImages[lightboxIndex].description}
              </p>
              <p className="text-white/40 mt-4 text-sm">
                {lightboxIndex + 1} / {filteredImages.length}
              </p>
            </div>
          </div>

          {/* Thumbnail strip */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 max-w-full overflow-x-auto px-4 pb-2">
            {filteredImages.map((image, index) => (
              <button
                key={index}
                onClick={() => setLightboxIndex(index)}
                className={`w-16 h-12 rounded overflow-hidden flex-shrink-0 transition-all ${
                  index === lightboxIndex
                    ? "ring-2 ring-primary scale-110"
                    : "opacity-50 hover:opacity-100"
                }`}
              >
                <div
                  className="w-full h-full bg-cover bg-center"
                  style={{ backgroundImage: `url(${image.src})` }}
                />
              </button>
            ))}
          </div>
        </div>
      )}

      <Footer />
    </main>
  )
}
