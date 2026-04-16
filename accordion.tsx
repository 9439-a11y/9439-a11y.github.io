"use client"

import { useState } from "react"
import { Calendar, Users, Bed, ChevronDown } from "lucide-react"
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

export function BookingSection() {
  const [checkIn, setCheckIn] = useState("")
  const [checkOut, setCheckOut] = useState("")
  const [guests, setGuests] = useState("2")
  const [roomType, setRoomType] = useState("")

  const handleSearch = () => {
    console.log("[v0] Booking search:", { checkIn, checkOut, guests, roomType })
  }

  return (
    <section id="booking" className="relative -mt-20 z-10 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="bg-card/95 backdrop-blur-md border border-primary/20 rounded-lg p-6 md:p-8 shadow-2xl shadow-black/30">
          {/* Section Header */}
          <div className="text-center mb-6">
            <p
              className="text-primary/80 text-lg"
              style={{ fontFamily: "var(--font-cursive)" }}
            >
              ~ Begin Your Journey ~
            </p>
            <h2
              className="text-2xl md:text-3xl gold-gradient"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Check Availability
            </h2>
          </div>

          {/* Booking Form */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 md:gap-6">
            {/* Check-in */}
            <div className="space-y-2">
              <Label className="text-foreground/70 text-sm flex items-center gap-2">
                <Calendar className="w-4 h-4 text-primary" />
                Check-in
              </Label>
              <Input
                type="date"
                className="bg-secondary/50 border-primary/30 focus:border-primary text-foreground"
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
              />
            </div>

            {/* Check-out */}
            <div className="space-y-2">
              <Label className="text-foreground/70 text-sm flex items-center gap-2">
                <Calendar className="w-4 h-4 text-primary" />
                Check-out
              </Label>
              <Input
                type="date"
                className="bg-secondary/50 border-primary/30 focus:border-primary text-foreground"
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
              />
            </div>

            {/* Guests */}
            <div className="space-y-2">
              <Label className="text-foreground/70 text-sm flex items-center gap-2">
                <Users className="w-4 h-4 text-primary" />
                Guests
              </Label>
              <Select value={guests} onValueChange={setGuests}>
                <SelectTrigger className="bg-secondary/50 border-primary/30 focus:border-primary text-foreground">
                  <SelectValue placeholder="Select guests" />
                </SelectTrigger>
                <SelectContent className="bg-card border-primary/30">
                  {[1, 2, 3, 4, 5, 6].map((num) => (
                    <SelectItem key={num} value={num.toString()}>
                      {num} {num === 1 ? "Guest" : "Guests"}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Room Type */}
            <div className="space-y-2">
              <Label className="text-foreground/70 text-sm flex items-center gap-2">
                <Bed className="w-4 h-4 text-primary" />
                Room Type
              </Label>
              <Select value={roomType} onValueChange={setRoomType}>
                <SelectTrigger className="bg-secondary/50 border-primary/30 focus:border-primary text-foreground">
                  <SelectValue placeholder="Select room" />
                </SelectTrigger>
                <SelectContent className="bg-card border-primary/30">
                  <SelectItem value="deluxe">Deluxe Room</SelectItem>
                  <SelectItem value="suite">Executive Suite</SelectItem>
                  <SelectItem value="penthouse">Penthouse Suite</SelectItem>
                  <SelectItem value="presidential">Presidential Suite</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Search Button */}
            <div className="flex items-end">
              <Button
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90 tracking-widest uppercase h-10"
                onClick={handleSearch}
              >
                Check Availability
              </Button>
            </div>
          </div>

          {/* Special offer */}
          <div className="mt-6 pt-6 border-t border-primary/10 text-center">
            <p className="text-foreground/60 text-sm">
              <span className="text-primary">Special Offer:</span> Book 3 nights or more and receive 15% off your stay + complimentary breakfast
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
