"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Menu, X, Phone, Mail, User } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet"
import { AuthModal } from "./auth-modal"

const navItems = [
  { label: "Home", href: "/" },
  { label: "Rooms", href: "/rooms" },
  { label: "Dining", href: "/dining" },
  { label: "Amenities", href: "/amenities" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
]

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [authModalOpen, setAuthModalOpen] = useState(false)
  const [authMode, setAuthMode] = useState<"login" | "register">("login")

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const openLogin = () => {
    setAuthMode("login")
    setAuthModalOpen(true)
  }

  const openRegister = () => {
    setAuthMode("register")
    setAuthModalOpen(true)
  }

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-background/95 backdrop-blur-md shadow-lg shadow-black/20"
            : "bg-transparent"
        }`}
      >
        {/* Top bar with contact info */}
        <div
          className={`border-b border-primary/20 transition-all duration-300 ${
            scrolled ? "py-1" : "py-2"
          }`}
        >
          <div className="container mx-auto px-4 flex items-center justify-between text-sm">
            <div className="hidden md:flex items-center gap-6">
              <a
                href="tel:089-247-365"
                className="flex items-center gap-2 text-foreground/70 hover:text-primary transition-colors"
              >
                <Phone className="w-3 h-3" />
                <span>089-247-365</span>
              </a>
              <a
                href="mailto:reservations@goldensoar.com"
                className="flex items-center gap-2 text-foreground/70 hover:text-primary transition-colors"
              >
                <Mail className="w-3 h-3" />
                <span>reservations@goldensoar.com</span>
              </a>
            </div>
            <div className="hidden md:flex items-center gap-4">
              <button
                onClick={openLogin}
                className="text-foreground/70 hover:text-primary transition-colors animated-underline"
              >
                Sign In
              </button>
              <span className="text-primary/30">|</span>
              <button
                onClick={openRegister}
                className="text-foreground/70 hover:text-primary transition-colors animated-underline"
              >
                Register
              </button>
            </div>
            <div className="md:hidden flex items-center gap-4 w-full justify-center">
              <a href="tel:089-247-365" className="text-foreground/70 text-xs">
                089-247-365
              </a>
            </div>
          </div>
        </div>

        {/* Main navigation */}
        <div
          className={`transition-all duration-300 ${scrolled ? "py-3" : "py-5"}`}
        >
          <div className="container mx-auto px-4 flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex flex-col items-center group">
              <span
                className="text-3xl md:text-4xl tracking-wider gold-gradient"
                style={{ fontFamily: "var(--font-display)" }}
              >
                THE GOLDEN SOAR
              </span>
              <span
                className="text-lg md:text-xl text-primary/80 -mt-1"
                style={{ fontFamily: "var(--font-cursive)" }}
              >
                ~ Luxury Hotel & Resort ~
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-foreground/80 hover:text-primary transition-colors text-sm tracking-widest uppercase animated-underline"
                >
                  {item.label}
                </a>
              ))}
              <Button
                className="bg-primary text-primary-foreground hover:bg-primary/90 tracking-widest uppercase text-sm px-6"
                asChild
              >
                <Link href="/booking">Book Now</Link>
              </Button>
            </nav>

            {/* Mobile Menu */}
            <Sheet>
              <SheetTrigger asChild className="lg:hidden">
                <Button variant="ghost" size="icon" className="text-primary">
                  <Menu className="w-6 h-6" />
                </Button>
              </SheetTrigger>
              <SheetContent
                side="right"
                className="bg-background border-primary/20 w-[300px]"
              >
                <div className="flex flex-col h-full pt-8">
                  <div className="flex flex-col items-center mb-8">
                    <span
                      className="text-2xl tracking-wider gold-gradient"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      THE GOLDEN SOAR
                    </span>
                    <span
                      className="text-base text-primary/80"
                      style={{ fontFamily: "var(--font-cursive)" }}
                    >
                      ~ Luxury Hotel ~
                    </span>
                  </div>
                  <nav className="flex flex-col gap-4">
                    {navItems.map((item) => (
                      <SheetClose asChild key={item.href}>
                        <a
                          href={item.href}
                          className="text-foreground/80 hover:text-primary transition-colors text-center py-2 tracking-widest uppercase text-sm border-b border-primary/10"
                        >
                          {item.label}
                        </a>
                      </SheetClose>
                    ))}
                  </nav>
                  <div className="mt-8 flex flex-col gap-3">
                    <Button
                      variant="outline"
                      className="border-primary/50 text-primary hover:bg-primary/10"
                      onClick={() => {
                        openLogin()
                      }}
                    >
                      <User className="w-4 h-4 mr-2" />
                      Sign In
                    </Button>
                    <Button className="bg-primary text-primary-foreground hover:bg-primary/90" asChild>
                      <Link href="/booking">Book Now</Link>
                    </Button>
                  </div>
                  <div className="mt-auto pb-8">
                    <div className="decorative-line mb-4" />
                    <div className="text-center text-sm text-foreground/60">
                      <p>089-247-365</p>
                      <p>reservations@goldensoar.com</p>
                    </div>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        mode={authMode}
        onModeChange={setAuthMode}
      />
    </>
  )
}
