"use client"

import { useState, useEffect } from "react"
import { ChevronDown, Star } from "lucide-react"
import { Button } from "@/components/ui/button"

export function HeroSection() {
  const [parallaxOffset, setParallaxOffset] = useState(0)
  const [visibleStars, setVisibleStars] = useState<boolean[]>([true, true, true, true, true])

  const handleStarClick = (index: number) => {
    setVisibleStars(prev => {
      const newStars = [...prev]
      newStars[index] = false
      return newStars
    })
  }

  useEffect(() => {
    const handleScroll = () => {
      setParallaxOffset(window.scrollY * 0.5)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <section id="home" className="relative h-screen overflow-hidden">
      {/* Background Image with Parallax */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-52q1YpWmDcffij9wblub0XJIKd1Xw0.png')",
          transform: `translateY(${parallaxOffset}px)`,
        }}
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-background" />

      {/* Content */}
      <div className="relative h-full flex flex-col items-center justify-center text-center px-4">
        {/* Decorative stars - Click to make them fade away */}
        <div className="flex items-center gap-2 mb-4 animate-in fade-in slide-in-from-bottom-4 duration-700">
          {[...Array(5)].map((_, i) => (
            <button
              key={i}
              onClick={() => handleStarClick(i)}
              className="focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 rounded-full p-1 transition-all duration-500 hover:scale-125"
              style={{ animationDelay: `${i * 100}ms` }}
              aria-label={`Star ${i + 1}${visibleStars[i] ? ' - click to hide' : ' - hidden'}`}
            >
              <Star
                className={`w-4 h-4 text-primary fill-primary transition-all duration-500 ${
                  visibleStars[i] 
                    ? 'opacity-100 scale-100' 
                    : 'opacity-0 scale-0'
                }`}
              />
            </button>
          ))}
        </div>

        {/* Cursive pre-title */}
        <p
          className="text-2xl md:text-3xl text-primary/90 mb-2 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-100"
          style={{ fontFamily: "var(--font-cursive)" }}
        >
          Welcome to
        </p>

        {/* Main Title */}
        <h1
          className="text-5xl md:text-7xl lg:text-8xl tracking-wider mb-4 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-200"
          style={{ fontFamily: "var(--font-display)" }}
        >
          <span className="gold-gradient">THE GOLDEN</span>
          <br />
          <span className="gold-gradient">SOAR</span>
        </h1>

        {/* Decorative line */}
        <div className="w-32 md:w-48 decorative-line my-4 animate-in fade-in duration-700 delay-300" />

        {/* Tagline */}
        <p
          className="text-xl md:text-2xl text-primary/80 mb-2 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-400"
          style={{ fontFamily: "var(--font-cursive)" }}
        >
          ~ Where Dreams Take Flight ~
        </p>

        {/* Subtitle */}
        <p className="text-foreground/70 text-lg md:text-xl max-w-2xl mb-8 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-500">
          Experience unparalleled luxury and timeless elegance at our prestigious
          waterfront resort
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-600">
          <Button
            size="lg"
            className="bg-primary text-primary-foreground hover:bg-primary/90 tracking-widest uppercase px-8 py-6 text-sm"
            onClick={() =>
              document
                .getElementById("booking")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            Reserve Your Stay
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-primary/50 text-foreground hover:bg-primary/10 hover:text-primary tracking-widest uppercase px-8 py-6 text-sm"
            onClick={() =>
              document
                .getElementById("rooms")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            Explore Rooms
          </Button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <a href="#about" className="text-primary/60 hover:text-primary transition-colors">
          <ChevronDown className="w-8 h-8" />
        </a>
      </div>

      {/* Decorative corners */}
      <div className="absolute top-32 left-8 w-16 h-16 border-l-2 border-t-2 border-primary/30 hidden lg:block" />
      <div className="absolute top-32 right-8 w-16 h-16 border-r-2 border-t-2 border-primary/30 hidden lg:block" />
      <div className="absolute bottom-32 left-8 w-16 h-16 border-l-2 border-b-2 border-primary/30 hidden lg:block" />
      <div className="absolute bottom-32 right-8 w-16 h-16 border-r-2 border-b-2 border-primary/30 hidden lg:block" />
    </section>
  )
}
