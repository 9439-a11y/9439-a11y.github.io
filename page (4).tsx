"use client"

import { useState, Suspense } from "react"
import { useSearchParams } from "next/navigation"
import { Header } from "@/components/hotel/header"
import { Footer } from "@/components/hotel/footer"
import { Calendar, Users, Bed, CreditCard, Check, ChevronRight, Minus, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import Link from "next/link"

const rooms = [
  { id: "1", name: "Deluxe Room", price: 350, image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=400&q=80" },
  { id: "2", name: "Executive Suite", price: 550, image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=400&q=80" },
  { id: "3", name: "Penthouse Suite", price: 950, image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=400&q=80" },
  { id: "4", name: "Presidential Suite", price: 2500, image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=400&q=80" },
  { id: "5", name: "Family Suite", price: 650, image: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=400&q=80" },
  { id: "6", name: "Garden Villa", price: 1200, image: "https://images.unsplash.com/photo-1602002418082-a4443e081dd1?w=400&q=80" },
]

const addons = [
  { id: "breakfast", name: "Daily Breakfast", price: 45, description: "Buffet breakfast for 2 guests" },
  { id: "spa", name: "Spa Credit", price: 150, description: "$150 spa treatment credit" },
  { id: "dinner", name: "Romantic Dinner", price: 200, description: "5-course dinner for 2" },
  { id: "airport", name: "Airport Transfer", price: 80, description: "Luxury roundtrip transfer" },
]

function BookingContent() {
  const searchParams = useSearchParams()
  const preselectedRoom = searchParams.get("room")

  const [step, setStep] = useState(1)
  const [booking, setBooking] = useState({
    checkIn: "",
    checkOut: "",
    adults: 2,
    children: 0,
    roomType: preselectedRoom || "",
    roomCount: 1,
    addons: [] as string[],
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    specialRequests: "",
  })

  const selectedRoom = rooms.find(r => r.id === booking.roomType)
  
  const calculateNights = () => {
    if (!booking.checkIn || !booking.checkOut) return 0
    const start = new Date(booking.checkIn)
    const end = new Date(booking.checkOut)
    const diff = end.getTime() - start.getTime()
    return Math.ceil(diff / (1000 * 60 * 60 * 24))
  }

  const nights = calculateNights()
  const roomTotal = selectedRoom ? selectedRoom.price * nights * booking.roomCount : 0
  const addonsTotal = booking.addons.reduce((sum, id) => {
    const addon = addons.find(a => a.id === id)
    return sum + (addon?.price || 0)
  }, 0)
  const subtotal = roomTotal + addonsTotal
  const tax = subtotal * 0.12
  const total = subtotal + tax

  const toggleAddon = (id: string) => {
    setBooking(prev => ({
      ...prev,
      addons: prev.addons.includes(id)
        ? prev.addons.filter(a => a !== id)
        : [...prev.addons, id]
    }))
  }

  const canProceed = () => {
    if (step === 1) return booking.checkIn && booking.checkOut && booking.roomType && nights > 0
    if (step === 2) return true
    if (step === 3) return booking.firstName && booking.lastName && booking.email
    return true
  }

  return (
    <main className="min-h-screen">
      <Header />
      
      {/* Page Hero */}
      <section className="relative pt-40 pb-16 px-4">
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
            ~ Reserve Your Stay ~
          </p>
          <h1
            className="text-5xl md:text-6xl gold-gradient mb-4"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Book a Room
          </h1>
        </div>
      </section>

      {/* Progress Steps */}
      <section className="py-8 px-4 border-b border-primary/10">
        <div className="container mx-auto max-w-4xl">
          <div className="flex items-center justify-between">
            {[
              { num: 1, label: "Select Room" },
              { num: 2, label: "Add-ons" },
              { num: 3, label: "Your Details" },
              { num: 4, label: "Confirmation" },
            ].map((s, i) => (
              <div key={s.num} className="flex items-center">
                <div className="flex flex-col items-center">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium transition-all ${
                      step >= s.num
                        ? "bg-primary text-primary-foreground"
                        : "bg-secondary/50 border border-primary/30 text-foreground/50"
                    }`}
                  >
                    {step > s.num ? <Check className="w-5 h-5" /> : s.num}
                  </div>
                  <span className={`text-xs mt-2 ${step >= s.num ? "text-primary" : "text-foreground/50"}`}>
                    {s.label}
                  </span>
                </div>
                {i < 3 && (
                  <div className={`w-16 md:w-24 h-0.5 mx-2 ${step > s.num ? "bg-primary" : "bg-primary/20"}`} />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Booking Form */}
      <section className="py-12 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2">
              {step === 1 && (
                <div className="space-y-8">
                  <div className="bg-card/50 border border-primary/20 rounded-lg p-6">
                    <h2 className="text-xl gold-gradient mb-6" style={{ fontFamily: "var(--font-display)" }}>
                      Select Your Dates
                    </h2>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label className="text-foreground/70 flex items-center gap-2">
                          <Calendar className="w-4 h-4 text-primary" />
                          Check-in Date
                        </Label>
                        <Input
                          type="date"
                          className="bg-secondary/50 border-primary/30"
                          value={booking.checkIn}
                          onChange={(e) => setBooking({ ...booking, checkIn: e.target.value })}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label className="text-foreground/70 flex items-center gap-2">
                          <Calendar className="w-4 h-4 text-primary" />
                          Check-out Date
                        </Label>
                        <Input
                          type="date"
                          className="bg-secondary/50 border-primary/30"
                          value={booking.checkOut}
                          onChange={(e) => setBooking({ ...booking, checkOut: e.target.value })}
                        />
                      </div>
                    </div>
                    <div className="grid sm:grid-cols-3 gap-4 mt-4">
                      <div className="space-y-2">
                        <Label className="text-foreground/70 flex items-center gap-2">
                          <Users className="w-4 h-4 text-primary" />
                          Adults
                        </Label>
                        <div className="flex items-center gap-2">
                          <Button
                            variant="outline"
                            size="icon"
                            className="border-primary/30"
                            onClick={() => setBooking({ ...booking, adults: Math.max(1, booking.adults - 1) })}
                          >
                            <Minus className="w-4 h-4" />
                          </Button>
                          <span className="w-8 text-center">{booking.adults}</span>
                          <Button
                            variant="outline"
                            size="icon"
                            className="border-primary/30"
                            onClick={() => setBooking({ ...booking, adults: Math.min(6, booking.adults + 1) })}
                          >
                            <Plus className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label className="text-foreground/70">Children</Label>
                        <div className="flex items-center gap-2">
                          <Button
                            variant="outline"
                            size="icon"
                            className="border-primary/30"
                            onClick={() => setBooking({ ...booking, children: Math.max(0, booking.children - 1) })}
                          >
                            <Minus className="w-4 h-4" />
                          </Button>
                          <span className="w-8 text-center">{booking.children}</span>
                          <Button
                            variant="outline"
                            size="icon"
                            className="border-primary/30"
                            onClick={() => setBooking({ ...booking, children: Math.min(4, booking.children + 1) })}
                          >
                            <Plus className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label className="text-foreground/70 flex items-center gap-2">
                          <Bed className="w-4 h-4 text-primary" />
                          Rooms
                        </Label>
                        <div className="flex items-center gap-2">
                          <Button
                            variant="outline"
                            size="icon"
                            className="border-primary/30"
                            onClick={() => setBooking({ ...booking, roomCount: Math.max(1, booking.roomCount - 1) })}
                          >
                            <Minus className="w-4 h-4" />
                          </Button>
                          <span className="w-8 text-center">{booking.roomCount}</span>
                          <Button
                            variant="outline"
                            size="icon"
                            className="border-primary/30"
                            onClick={() => setBooking({ ...booking, roomCount: Math.min(5, booking.roomCount + 1) })}
                          >
                            <Plus className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-card/50 border border-primary/20 rounded-lg p-6">
                    <h2 className="text-xl gold-gradient mb-6" style={{ fontFamily: "var(--font-display)" }}>
                      Select Room Type
                    </h2>
                    <div className="grid sm:grid-cols-2 gap-4">
                      {rooms.map((room) => (
                        <button
                          key={room.id}
                          onClick={() => setBooking({ ...booking, roomType: room.id })}
                          className={`relative overflow-hidden rounded-lg border-2 transition-all ${
                            booking.roomType === room.id
                              ? "border-primary ring-2 ring-primary/20"
                              : "border-primary/20 hover:border-primary/50"
                          }`}
                        >
                          <div
                            className="h-32 bg-cover bg-center"
                            style={{ backgroundImage: `url(${room.image})` }}
                          />
                          <div className="p-4 bg-card/80 backdrop-blur-sm">
                            <h3 className="font-medium text-foreground">{room.name}</h3>
                            <p className="text-primary">${room.price}/night</p>
                          </div>
                          {booking.roomType === room.id && (
                            <div className="absolute top-2 right-2 w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                              <Check className="w-4 h-4 text-primary-foreground" />
                            </div>
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="bg-card/50 border border-primary/20 rounded-lg p-6">
                  <h2 className="text-xl gold-gradient mb-6" style={{ fontFamily: "var(--font-display)" }}>
                    Enhance Your Stay
                  </h2>
                  <div className="space-y-4">
                    {addons.map((addon) => (
                      <button
                        key={addon.id}
                        onClick={() => toggleAddon(addon.id)}
                        className={`w-full flex items-center justify-between p-4 rounded-lg border-2 transition-all ${
                          booking.addons.includes(addon.id)
                            ? "border-primary bg-primary/10"
                            : "border-primary/20 hover:border-primary/50"
                        }`}
                      >
                        <div className="text-left">
                          <h3 className="font-medium text-foreground">{addon.name}</h3>
                          <p className="text-foreground/60 text-sm">{addon.description}</p>
                        </div>
                        <div className="flex items-center gap-4">
                          <span className="text-primary font-medium">+${addon.price}</span>
                          <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                            booking.addons.includes(addon.id) ? "bg-primary border-primary" : "border-primary/50"
                          }`}>
                            {booking.addons.includes(addon.id) && <Check className="w-4 h-4 text-primary-foreground" />}
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="bg-card/50 border border-primary/20 rounded-lg p-6">
                  <h2 className="text-xl gold-gradient mb-6" style={{ fontFamily: "var(--font-display)" }}>
                    Guest Information
                  </h2>
                  <div className="space-y-4">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label className="text-foreground/70">First Name *</Label>
                        <Input
                          required
                          className="bg-secondary/50 border-primary/30"
                          value={booking.firstName}
                          onChange={(e) => setBooking({ ...booking, firstName: e.target.value })}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label className="text-foreground/70">Last Name *</Label>
                        <Input
                          required
                          className="bg-secondary/50 border-primary/30"
                          value={booking.lastName}
                          onChange={(e) => setBooking({ ...booking, lastName: e.target.value })}
                        />
                      </div>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label className="text-foreground/70">Email *</Label>
                        <Input
                          type="email"
                          required
                          className="bg-secondary/50 border-primary/30"
                          value={booking.email}
                          onChange={(e) => setBooking({ ...booking, email: e.target.value })}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label className="text-foreground/70">Phone</Label>
                        <Input
                          className="bg-secondary/50 border-primary/30"
                          value={booking.phone}
                          onChange={(e) => setBooking({ ...booking, phone: e.target.value })}
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label className="text-foreground/70">Special Requests</Label>
                      <textarea
                        className="w-full p-3 bg-secondary/50 border border-primary/30 rounded-md text-foreground resize-none"
                        rows={4}
                        placeholder="Any special requests for your stay..."
                        value={booking.specialRequests}
                        onChange={(e) => setBooking({ ...booking, specialRequests: e.target.value })}
                      />
                    </div>
                  </div>
                </div>
              )}

              {step === 4 && (
                <div className="bg-card/50 border border-primary/20 rounded-lg p-8 text-center">
                  <div className="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-6">
                    <Check className="w-10 h-10 text-green-500" />
                  </div>
                  <h2 className="text-2xl gold-gradient mb-4" style={{ fontFamily: "var(--font-display)" }}>
                    Booking Confirmed!
                  </h2>
                  <p className="text-foreground/60 mb-6">
                    Thank you for choosing The Golden Soar. A confirmation email has been sent to {booking.email}.
                  </p>
                  <p className="text-foreground/60 mb-8">
                    Confirmation Number: <span className="text-primary font-mono">GS-{Date.now().toString().slice(-8)}</span>
                  </p>
                  <Button asChild className="bg-primary text-primary-foreground hover:bg-primary/90">
                    <Link href="/">Return to Home</Link>
                  </Button>
                </div>
              )}

              {/* Navigation */}
              {step < 4 && (
                <div className="flex justify-between mt-8">
                  <Button
                    variant="outline"
                    className="border-primary/50 text-primary"
                    onClick={() => setStep(Math.max(1, step - 1))}
                    disabled={step === 1}
                  >
                    Back
                  </Button>
                  <Button
                    className="bg-primary text-primary-foreground hover:bg-primary/90"
                    onClick={() => setStep(Math.min(4, step + 1))}
                    disabled={!canProceed()}
                  >
                    {step === 3 ? "Confirm Booking" : "Continue"}
                    <ChevronRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              )}
            </div>

            {/* Summary Sidebar */}
            <div className="lg:col-span-1">
              <div className="bg-card/50 border border-primary/20 rounded-lg p-6 sticky top-[200px]">
                <h3 className="text-lg gold-gradient mb-4" style={{ fontFamily: "var(--font-display)" }}>
                  Booking Summary
                </h3>
                
                {selectedRoom && (
                  <div className="mb-4">
                    <div
                      className="h-32 rounded-lg bg-cover bg-center mb-3"
                      style={{ backgroundImage: `url(${selectedRoom.image})` }}
                    />
                    <h4 className="font-medium text-foreground">{selectedRoom.name}</h4>
                    <p className="text-foreground/60 text-sm">
                      {booking.roomCount} room{booking.roomCount > 1 ? "s" : ""} x {nights} night{nights > 1 ? "s" : ""}
                    </p>
                  </div>
                )}

                {booking.checkIn && booking.checkOut && (
                  <div className="border-t border-primary/10 py-4 text-sm">
                    <div className="flex justify-between text-foreground/60">
                      <span>Check-in</span>
                      <span>{new Date(booking.checkIn).toLocaleDateString()}</span>
                    </div>
                    <div className="flex justify-between text-foreground/60 mt-1">
                      <span>Check-out</span>
                      <span>{new Date(booking.checkOut).toLocaleDateString()}</span>
                    </div>
                    <div className="flex justify-between text-foreground/60 mt-1">
                      <span>Guests</span>
                      <span>{booking.adults} adult{booking.adults > 1 ? "s" : ""}{booking.children > 0 ? `, ${booking.children} child${booking.children > 1 ? "ren" : ""}` : ""}</span>
                    </div>
                  </div>
                )}

                {booking.addons.length > 0 && (
                  <div className="border-t border-primary/10 py-4">
                    <p className="text-sm text-foreground/60 mb-2">Add-ons:</p>
                    {booking.addons.map((id) => {
                      const addon = addons.find(a => a.id === id)
                      return addon && (
                        <div key={id} className="flex justify-between text-sm text-foreground/60">
                          <span>{addon.name}</span>
                          <span>${addon.price}</span>
                        </div>
                      )
                    })}
                  </div>
                )}

                <div className="border-t border-primary/10 pt-4 space-y-2">
                  <div className="flex justify-between text-foreground/60 text-sm">
                    <span>Room Total</span>
                    <span>${roomTotal.toFixed(2)}</span>
                  </div>
                  {addonsTotal > 0 && (
                    <div className="flex justify-between text-foreground/60 text-sm">
                      <span>Add-ons</span>
                      <span>${addonsTotal.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-foreground/60 text-sm">
                    <span>Tax (12%)</span>
                    <span>${tax.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-foreground font-medium text-lg pt-2 border-t border-primary/10">
                    <span>Total</span>
                    <span className="gold-gradient">${total.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}

export default function BookingPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-background" />}>
      <BookingContent />
    </Suspense>
  )
}
