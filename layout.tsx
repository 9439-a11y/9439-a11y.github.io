"use client"

import { useState } from "react"
import { Header } from "@/components/hotel/header"
import { Footer } from "@/components/hotel/footer"
import { MapPin, Phone, Mail, Clock, Send, MessageSquare, Calendar, Users } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

const contactInfo = [
  {
    icon: MapPin,
    title: "Address",
    details: ["123 Lakefront Boulevard", "Las Vegas, NV 89109", "United States"],
    link: "https://maps.google.com",
    linkText: "Get Directions",
  },
  {
    icon: Phone,
    title: "Phone",
    details: ["Reservations: 089-247-365", "Concierge: 089-247-366", "General: 089-247-360"],
    link: "tel:089-247-365",
    linkText: "Call Now",
  },
  {
    icon: Mail,
    title: "Email",
    details: ["reservations@goldensoar.com", "concierge@goldensoar.com", "info@goldensoar.com"],
    link: "mailto:reservations@goldensoar.com",
    linkText: "Send Email",
  },
  {
    icon: Clock,
    title: "Hours",
    details: ["Reception: 24/7", "Dining: 6AM - 12AM", "Spa: 8AM - 10PM"],
  },
]

const inquiryTypes = [
  { value: "reservation", label: "Room Reservation" },
  { value: "dining", label: "Dining Reservation" },
  { value: "event", label: "Events & Weddings" },
  { value: "spa", label: "Spa Appointment" },
  { value: "general", label: "General Inquiry" },
  { value: "feedback", label: "Feedback" },
]

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    inquiryType: "",
    subject: "",
    message: "",
    preferredDate: "",
    guests: "",
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Contact form submitted:", formData)
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setFormData({
        name: "",
        email: "",
        phone: "",
        inquiryType: "",
        subject: "",
        message: "",
        preferredDate: "",
        guests: "",
      })
    }, 3000)
  }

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
            ~ Get in Touch ~
          </p>
          <h1
            className="text-5xl md:text-6xl gold-gradient mb-4"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Contact Us
          </h1>
          <p className="text-foreground/60 max-w-2xl mx-auto text-lg">
            We would be delighted to hear from you. Our dedicated team is ready
            to assist with any inquiries or special requests.
          </p>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-12 px-4 border-b border-primary/10">
        <div className="container mx-auto max-w-7xl">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactInfo.map((info) => (
              <div
                key={info.title}
                className="bg-card/50 border border-primary/20 rounded-lg p-6 hover:border-primary/40 transition-all group"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <info.icon className="w-5 h-5 text-primary" />
                  </div>
                  <h3
                    className="text-xl gold-gradient"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {info.title}
                  </h3>
                </div>
                <div className="space-y-1 mb-4">
                  {info.details.map((detail) => (
                    <p key={detail} className="text-foreground/60 text-sm">
                      {detail}
                    </p>
                  ))}
                </div>
                {info.link && (
                  <a
                    href={info.link}
                    className="text-primary text-sm hover:underline"
                  >
                    {info.linkText} &rarr;
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Map */}
            <div>
              <h2
                className="text-2xl gold-gradient mb-6"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Our Location
              </h2>
              <div className="relative h-80 rounded-lg overflow-hidden border border-primary/20 mb-6">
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

              {/* Quick Contact */}
              <div className="bg-card/50 border border-primary/20 rounded-lg p-6">
                <h3
                  className="text-xl gold-gradient mb-4"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  Quick Contact
                </h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  <a
                    href="tel:089-247-365"
                    className="flex items-center gap-3 p-4 bg-secondary/30 rounded-lg hover:bg-primary/10 transition-colors group"
                  >
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20">
                      <Phone className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-foreground font-medium">Call Us</p>
                      <p className="text-foreground/60 text-sm">089-247-365</p>
                    </div>
                  </a>
                  <a
                    href="mailto:reservations@goldensoar.com"
                    className="flex items-center gap-3 p-4 bg-secondary/30 rounded-lg hover:bg-primary/10 transition-colors group"
                  >
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20">
                      <Mail className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-foreground font-medium">Email Us</p>
                      <p className="text-foreground/60 text-sm">reservations@</p>
                    </div>
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-card/50 border border-primary/20 rounded-lg p-8">
              <div className="flex items-center gap-3 mb-6">
                <MessageSquare className="w-6 h-6 text-primary" />
                <h2
                  className="text-2xl gold-gradient"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  Send Us a Message
                </h2>
              </div>

              {submitted ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-4">
                    <Send className="w-8 h-8 text-green-500" />
                  </div>
                  <h3 className="text-xl text-foreground mb-2">Message Sent!</h3>
                  <p className="text-foreground/60">
                    Thank you for contacting us. We will respond within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="text-foreground/70">Full Name *</Label>
                      <Input
                        required
                        placeholder="John Doe"
                        className="bg-secondary/50 border-primary/30 focus:border-primary"
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                      />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-foreground/70">Email Address *</Label>
                      <Input
                        required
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
                      <Label className="text-foreground/70">Inquiry Type *</Label>
                      <Select
                        value={formData.inquiryType}
                        onValueChange={(value) =>
                          setFormData({ ...formData, inquiryType: value })
                        }
                      >
                        <SelectTrigger className="bg-secondary/50 border-primary/30">
                          <SelectValue placeholder="Select type" />
                        </SelectTrigger>
                        <SelectContent className="bg-card border-primary/30">
                          {inquiryTypes.map((type) => (
                            <SelectItem key={type.value} value={type.value}>
                              {type.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  {(formData.inquiryType === "reservation" ||
                    formData.inquiryType === "dining" ||
                    formData.inquiryType === "event" ||
                    formData.inquiryType === "spa") && (
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label className="text-foreground/70 flex items-center gap-2">
                          <Calendar className="w-4 h-4 text-primary" />
                          Preferred Date
                        </Label>
                        <Input
                          type="date"
                          className="bg-secondary/50 border-primary/30 focus:border-primary"
                          value={formData.preferredDate}
                          onChange={(e) =>
                            setFormData({ ...formData, preferredDate: e.target.value })
                          }
                        />
                      </div>
                      <div className="space-y-2">
                        <Label className="text-foreground/70 flex items-center gap-2">
                          <Users className="w-4 h-4 text-primary" />
                          Number of Guests
                        </Label>
                        <Select
                          value={formData.guests}
                          onValueChange={(value) =>
                            setFormData({ ...formData, guests: value })
                          }
                        >
                          <SelectTrigger className="bg-secondary/50 border-primary/30">
                            <SelectValue placeholder="Select" />
                          </SelectTrigger>
                          <SelectContent className="bg-card border-primary/30">
                            {[1, 2, 3, 4, 5, 6, 7, 8, "9+"].map((num) => (
                              <SelectItem key={num} value={num.toString()}>
                                {num} {num === 1 ? "Guest" : "Guests"}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  )}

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

                  <div className="space-y-2">
                    <Label className="text-foreground/70">Message *</Label>
                    <Textarea
                      required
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

                  <p className="text-foreground/50 text-xs text-center">
                    By submitting this form, you agree to our privacy policy.
                    We will respond within 24 hours.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
