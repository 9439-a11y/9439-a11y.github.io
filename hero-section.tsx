"use client"

import { useEffect, useRef, useState } from "react"
import { Award, Crown, Sparkles, Heart } from "lucide-react"

const stats = [
  { icon: Award, value: "25+", label: "Years of Excellence" },
  { icon: Crown, value: "500+", label: "Luxury Rooms" },
  { icon: Sparkles, value: "50+", label: "Awards Won" },
  { icon: Heart, value: "100K+", label: "Happy Guests" },
]

export function AboutSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section id="about" ref={sectionRef} className="py-24 px-4 bg-secondary/30">
      <div className="container mx-auto max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div
            className={`transition-all duration-700 ${
              isVisible
                ? "opacity-100 translate-x-0"
                : "opacity-0 -translate-x-12"
            }`}
          >
            <p
              className="text-primary/80 text-xl mb-2"
              style={{ fontFamily: "var(--font-cursive)" }}
            >
              ~ Our Story ~
            </p>
            <h2
              className="text-4xl md:text-5xl gold-gradient mb-6"
              style={{ fontFamily: "var(--font-display)" }}
            >
              A Legacy of Elegance
            </h2>
            <div className="space-y-4 text-foreground/70 leading-relaxed">
              <p>
                Since 1998, The Golden Soar has stood as a beacon of refined
                luxury and impeccable hospitality. Nestled along the pristine
                waterfront, our grand palace-inspired architecture captures the
                essence of timeless elegance.
              </p>
              <p>
                Every corner of our establishment whispers stories of glamour and
                sophistication. From the magnificent lobby adorned with crystal
                chandeliers to the serene lakeside gardens, we invite you to
                experience a world where every detail is crafted to perfection.
              </p>
              <p>
                Our dedicated team of hospitality artisans ensures that each
                moment of your stay transcends ordinary expectations, creating
                memories that linger long after your departure.
              </p>
            </div>

            {/* Signature */}
            <div className="mt-8">
              <p
                className="text-2xl text-primary"
                style={{ fontFamily: "var(--font-cursive)" }}
              >
                Giovanni Castellani
              </p>
              <p className="text-foreground/50 text-sm tracking-widest uppercase">
                Founder & Managing Director
              </p>
            </div>
          </div>

          {/* Stats Grid */}
          <div
            className={`grid grid-cols-2 gap-6 transition-all duration-700 delay-200 ${
              isVisible
                ? "opacity-100 translate-x-0"
                : "opacity-0 translate-x-12"
            }`}
          >
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                className="bg-card/50 border border-primary/20 rounded-lg p-6 text-center group hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10"
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <stat.icon className="w-8 h-8 text-primary mx-auto mb-3 group-hover:scale-110 transition-transform" />
                <p
                  className="text-3xl md:text-4xl gold-gradient mb-1"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {stat.value}
                </p>
                <p className="text-foreground/60 text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
