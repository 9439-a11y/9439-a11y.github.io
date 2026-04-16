"use client"

import Link from "next/link"
import { Facebook, Instagram, Twitter, Youtube, ArrowUp } from "lucide-react"

const footerLinks = {
  hotel: [
    { label: "About Us", href: "/" },
    { label: "Rooms & Suites", href: "/rooms" },
    { label: "Dining", href: "/dining" },
    { label: "Amenities", href: "/amenities" },
    { label: "Gallery", href: "/gallery" },
  ],
  services: [
    { label: "Spa & Wellness", href: "#" },
    { label: "Events & Weddings", href: "#" },
    { label: "Business Center", href: "#" },
    { label: "Concierge", href: "#" },
    { label: "Gift Cards", href: "#" },
  ],
  legal: [
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
    { label: "Cookie Policy", href: "#" },
    { label: "Careers", href: "#" },
    { label: "Press", href: "#" },
  ],
}

const socialLinks = [
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Youtube, href: "#", label: "Youtube" },
]

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <footer className="bg-card/50 border-t border-primary/20">
      {/* Main Footer */}
      <div className="container mx-auto max-w-7xl px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="mb-6">
              <span
                className="text-3xl tracking-wider gold-gradient"
                style={{ fontFamily: "var(--font-display)" }}
              >
                THE GOLDEN SOAR
              </span>
              <p
                className="text-lg text-primary/80 -mt-1"
                style={{ fontFamily: "var(--font-cursive)" }}
              >
                ~ Luxury Hotel & Resort ~
              </p>
            </div>
            <p className="text-foreground/60 leading-relaxed mb-6 max-w-sm">
              Experience unparalleled luxury and timeless elegance at our
              prestigious waterfront resort. Where every moment is crafted to
              perfection.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="w-10 h-10 rounded-full border border-primary/30 flex items-center justify-center text-foreground/60 hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all"
                  aria-label={social.label}
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Hotel Links */}
          <div>
            <h4
              className="text-lg gold-gradient mb-4"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Hotel
            </h4>
            <ul className="space-y-3">
              {footerLinks.hotel.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-foreground/60 hover:text-primary transition-colors animated-underline"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div>
            <h4
              className="text-lg gold-gradient mb-4"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Services
            </h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-foreground/60 hover:text-primary transition-colors animated-underline"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h4
              className="text-lg gold-gradient mb-4"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Information
            </h4>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-foreground/60 hover:text-primary transition-colors animated-underline"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Newsletter */}
      <div className="border-t border-primary/10">
        <div className="container mx-auto max-w-7xl px-4 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <p
                className="text-xl gold-gradient"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Subscribe to Our Newsletter
              </p>
              <p className="text-foreground/60 text-sm">
                Receive exclusive offers and updates from The Golden Soar.
              </p>
            </div>
            <form className="flex gap-3 w-full md:w-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 md:w-64 px-4 py-2 bg-secondary/50 border border-primary/30 rounded focus:border-primary focus:outline-none text-foreground placeholder:text-foreground/40"
              />
              <button
                type="submit"
                className="px-6 py-2 bg-primary text-primary-foreground hover:bg-primary/90 transition-colors rounded tracking-widest uppercase text-sm"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-primary/10">
        <div className="container mx-auto max-w-7xl px-4 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-foreground/50 text-sm text-center md:text-left">
              &copy; {new Date().getFullYear()} The Golden Soar. All rights reserved.
            </p>
            <button
              onClick={scrollToTop}
              className="flex items-center gap-2 text-foreground/60 hover:text-primary transition-colors"
            >
              <span className="text-sm">Back to Top</span>
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
