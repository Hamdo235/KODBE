"use client"

import type React from "react"

import { useState } from "react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { Mail, Phone, MapPin, Send } from "lucide-react"

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Form submitted:", formData)
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setFormData({ name: "", email: "", subject: "", message: "" })
    }, 3000)
  }

  return (
    <>
      <Navigation />
      <WhatsAppButton />

      <main>
        {/* Page Header */}
        <section className="min-h-64 bg-gradient-to-r from-primary to-primary/80 text-primary-foreground pt-24 flex items-center">
          <div className="max-w-7xl mx-auto px-4 py-16 w-full">
            <h1 className="text-5xl md:text-6xl font-bold mb-4">Contactez-Nous</h1>
            <p className="text-xl opacity-90 max-w-2xl">
              Nous sommes disponibles pour répondre à toutes vos questions.
            </p>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid md:grid-cols-3 gap-8 mb-16">
              <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-xl p-8 border border-primary/10">
                <Mail className="text-primary mb-4" size={32} />
                <h3 className="text-xl font-bold text-primary mb-2">Email</h3>
                <p className="text-foreground/70">contact@globallink.fr</p>
              </div>
              <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-xl p-8 border border-primary/10">
                <Phone className="text-primary mb-4" size={32} />
                <h3 className="text-xl font-bold text-primary mb-2">Téléphone</h3>
                <p className="text-foreground/70">+33 1 23 45 67 89</p>
              </div>
              <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-xl p-8 border border-primary/10">
                <MapPin className="text-primary mb-4" size={32} />
                <h3 className="text-xl font-bold text-primary mb-2">Adresse</h3>
                <p className="text-foreground/70">75 Rue de Paris, 75001 Paris, France</p>
              </div>
            </div>

            {/* Contact Form */}
            <div className="max-w-2xl mx-auto">
              <form onSubmit={handleSubmit} className="space-y-6 bg-primary/5 rounded-xl p-8 border border-primary/10">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-semibold text-foreground mb-2">
                      Nom complet
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-border bg-white text-foreground placeholder-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="Votre nom"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold text-foreground mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-border bg-white text-foreground placeholder-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="votre@email.com"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-semibold text-foreground mb-2">
                    Type de service
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-border bg-white text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    required
                  >
                    <option value="">Sélectionnez un service</option>
                    <option value="flights">Billets d'avion</option>
                    <option value="housing">Logement</option>
                    <option value="medical">Assistance médicale</option>
                    <option value="transport">Transport</option>
                    <option value="rental">Location de voiture</option>
                    <option value="other">Autre</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-foreground mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-border bg-white text-foreground placeholder-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary min-h-32"
                    placeholder="Décrivez votre demande en détail..."
                    required
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-primary text-primary-foreground py-4 rounded-lg font-semibold hover:bg-primary/90 transition-colors flex items-center justify-center gap-2"
                >
                  <Send size={20} />
                  Envoyer le message
                </button>

                {submitted && (
                  <div className="bg-green-50 text-green-700 p-4 rounded-lg border border-green-200">
                    Merci ! Votre message a été envoyé avec succès. Nous vous recontacterons sous peu.
                  </div>
                )}
              </form>
            </div>
          </div>
        </section>

        {/* Map Placeholder */}
        <section className="py-20 bg-primary/5">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-primary mb-8 text-center">Notre Localisation</h2>
            <div className="bg-gradient-to-br from-primary/20 to-accent/20 rounded-xl h-96 flex items-center justify-center border-2 border-primary/20">
              <p className="text-foreground/50 font-semibold">Carte Google Maps intégrée - 75 Rue de Paris, Paris</p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
