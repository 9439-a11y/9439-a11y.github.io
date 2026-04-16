"use client"

import { useState, useEffect, useRef } from "react"
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

const contactInfo = [
  {
    icon: MapPin,
    title: "Address",
    details: ["123 Lakefront Boulevard", "Las Vegas, NV 89109", "United States"],
  },
  {
    icon: Phone,
    title: "Phone",
    details: ["Reservations: 089-247-365", "Concierge: 089-247-366", "General: 089-247-360"],
  },
  {
    icon: Mail,
    title: "Email",
    details: ["reservations@goldensoar.com", "concierge@goldensoar.com", "info@goldensoar.com"],
  },
  {
    icon: Clock,
    title: "Hours",
    details: ["Reception: 24/7", "Dining: 6AM - 12AM", "Spa: 8AM - 10PM"],
  },
]

export function ContactSection() {
  const [isVisible, setIsVisible] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  })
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("[v0] Contact form submitted:", formData)
    setFormData({ name: "", email: "", phone: "", subject: "", message: "" })
  }

  return (
    <section id="contact" ref={sectionRef} className="py-24 px-4">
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
            ~ Get in Touch ~
          </p>
          <h2
            className="text-4xl md:text-5xl gold-gradient mb-4"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Contact Us
          </h2>
          <p className="text-foreground/60 max-w-2xl mx-auto">
            We would be delighted to hear from you. Our dedicated team is ready
            to assist with any inquiries or special requests.
          </p>
        </div>

        <div
          className={`grid lg:grid-cols-2 gap-12 transition-all duration-700 delay-200 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {/* Contact Information */}
          <div>
            <div className="grid sm:grid-cols-2 gap-6 mb-8">
              {contactInfo.map((info, index) => (
                <div
                  key={info.title}
                  className="bg-card/50 border border-primary/20 rounded-lg p-6 hover:border-primary/40 transition-colors"
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <info.icon className="w-5 h-5 text-primary" />
                    </div>
                    <h3
                      className="text-lg gold-gradient"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {info.title}
                    </h3>
                  </div>
                  <div className="space-y-1">
                    {info.details.map((detail) => (
                      <p key={detail} className="text-foreground/60 text-sm">
                        {detail}
                      </p>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Map placeholder */}
            <div className="relative h-64 rounded-lg overflow-hidden border border-primary/20">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3223.0668963149386!2d-115.17487392356384!3d36.11268397245791!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80c8c43a7d1d1fe3%3A0x8deb15f5c0b3e2c8!2sLas%20Vegas%20Strip%2C%20Las%20Vegas%2C%20NV!5e0!3m2!1sen!2sus!4v1709847123456!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{ border: 0, filter: "grayscale(100%) invert(90%)" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-card/50 border border-primary/20 rounded-lg p-8">
            <h3
              className="text-2xl gold-gradient mb-6"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Send Us a Message
            </h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-foreground/70">Full Name</Label>
                  <Input
                    placeholder="John Doe"
                    className="bg-secondary/50 border-primary/30 focus:border-primary"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-foreground/70">Email Address</Label>
                  <Input
                    type="email"
                    placeholder="your@email.com"
                    className="bg-secondary/50 border-primary/30 focus:border-primary"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-foreground/70">Phone Number</Label>
                  <Input
                    placeholder="+1 (000) 000-0000"
                    className="bg-secondary/50 border-primary/30 focus:border-primary"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-foreground/70">Subject</Label>
                  <Input
                    placeholder="How can we help?"
                    className="bg-secondary/50 border-primary/30 focus:border-primary"
                    value={formData.subject}
                    onChange={(e) =>
                      setFormData({ ...formData, subject: e.target.value })
                    }
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label className="text-foreground/70">Message</Label>
                <Textarea
                  placeholder="Your message..."
                  rows={5}
                  className="bg-secondary/50 border-primary/30 focus:border-primary resize-none"
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90 tracking-widest uppercase"
              >
                <Send className="w-4 h-4 mr-2" />
                Send Message
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
