import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { ArrowRight, Globe, Clock, Users, Shield, Plane, MapPin, Heart } from "lucide-react"
import Link from "next/link"
import { Reveal } from "@/components/reveal"

export default function Home() {
  const whyUs = [
    {
      icon: Shield,
      title: "Fiabilité",
      description: "Services de qualité avec des partenaires certifiés et vérifiés.",
    },
    {
      icon: Clock,
      title: "Assistance 24/7",
      description: "Notre équipe disponible jour et nuit pour vous aider.",
    },
    {
      icon: Users,
      title: "Accompagnement Personnalisé",
      description: "Chaque client reçoit une attention individuelle adaptée à ses besoins.",
    },
    {
      icon: Globe,
      title: "Expérience Internationale",
      description: "Plus de 15 ans d'expertise dans les services internationaux.",
    },
  ]

  const testimonials = [
    {
      name: "Marie Dupont",
      role: "Étudiante expatriée",
      text: "GlobalLink m'a facilité mon arrivée en France. Leur aide pour trouver un logement et m'inscrire à l'université a été précieuse.",
      rating: 5,
    },
    {
      name: "Jean Martin",
      role: "Homme d'affaires",
      text: "Service impeccable pour l'organisation de mes déplacements professionnels. Je recommande vivement!",
    },
    {
      name: "Amara Sow",
      role: "Expatriée",
      text: "L'assistance médicale et l'orientation m'ont donné la confiance nécessaire pour m'installer à l'étranger.",
    },
  ]

  return (
    <>
      <Navigation />
      <WhatsAppButton />

      <main>
        {/* Hero Section */}
        <section className="min-h-screen bg-gradient-to-b from-primary/5 to-white pt-24 flex items-center">
          <div className="max-w-7xl mx-auto px-4 py-20 grid md:grid-cols-2 gap-12 items-center w-full">
            <Reveal>
              <h1 className="text-5xl md:text-6xl font-extrabold text-primary mb-6 leading-tight tracking-tight">
                KODBE — Voyagez, installez-vous, réussissez
              </h1>
              <p className="text-xl text-foreground/80 mb-8 leading-relaxed">
                Billets d'avion, inscription, logement, transport & export, location de voiture, assistance médicale,
                accueil & orientation. KODBE s'occupe de tout.
              </p>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-lg font-semibold hover:bg-primary/90 hover:shadow-lg transition-all duration-300 will-change-transform"
              >
                Découvrir nos services
                <ArrowRight size={20} />
              </Link>
            </Reveal>

            <Reveal delayMs={120}>
              <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl p-8 h-96 flex items-center justify-center">
                <img
                  src="/kodbe.jpg"
                  alt="KODBE – Votre partenaire voyage et installation"
                  className="w-full h-full object-cover rounded-xl shadow-md"
                />
              </div>
            </Reveal>
          </div>
        </section>

        {/* Why Choose Us Section */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4">
            <Reveal className="text-center mb-16">
              <h2 className="text-4xl font-bold text-primary mb-4">Pourquoi nous choisir ?</h2>
              <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
                Nous offrons bien plus que des services - une expertise, une confiance et un accompagnement complet pour
                vos besoins internationaux.
              </p>
            </Reveal>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {whyUs.map((item, index) => {
                const Icon = item.icon
                return (
                  <Reveal
                    key={index}
                    className="bg-white border border-border rounded-xl p-8 hover:shadow-lg transition-shadow duration-300 hover:border-primary/20"
                    delayMs={index * 60}
                  >
                    <div className="bg-primary/10 rounded-lg p-3 w-fit mb-4">
                      <Icon className="text-primary" size={24} />
                    </div>
                    <h3 className="text-xl font-bold text-primary mb-2">{item.title}</h3>
                    <p className="text-foreground/70">{item.description}</p>
                  </Reveal>
                )
              })}
            </div>
          </div>
        </section>

        {/* Services Preview Section */}
        <section className="py-20 bg-primary/5">
          <div className="max-w-7xl mx-auto px-4">
            <Reveal className="text-center mb-16">
              <h2 className="text-4xl font-bold text-primary mb-4">Nos Services</h2>
              <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
                Une gamme complète pour tous vos besoins de déplacement et d'installation à l'international.
              </p>
            </Reveal>

            <div className="grid md:grid-cols-3 gap-8">
              <Reveal className="bg-white rounded-xl p-8 hover:shadow-lg transition-all hover:-translate-y-1" delayMs={0}>
                <Plane className="text-accent mb-4" size={32} />
                <h3 className="text-2xl font-bold text-primary mb-3">Billets d'Avion</h3>
                <p className="text-foreground/70 mb-4">
                  Réservation et assistance pour tous vos vols internationaux et locaux.
                </p>
                <Link href="/services" className="text-accent font-semibold hover:text-accent/80 transition-colors">
                  En savoir plus →
                </Link>
              </Reveal>

              <Reveal className="bg-white rounded-xl p-8 hover:shadow-lg transition-all hover:-translate-y-1" delayMs={80}>
                <MapPin className="text-accent mb-4" size={32} />
                <h3 className="text-2xl font-bold text-primary mb-3">Logement & Hébergement</h3>
                <p className="text-foreground/70 mb-4">
                  Aide pour trouver un logement temporaire ou permanent à l'étranger.
                </p>
                <Link href="/services" className="text-accent font-semibold hover:text-accent/80 transition-colors">
                  En savoir plus →
                </Link>
              </Reveal>

              <Reveal className="bg-white rounded-xl p-8 hover:shadow-lg transition-all hover:-translate-y-1" delayMs={160}>
                <Heart className="text-accent mb-4" size={32} />
                <h3 className="text-2xl font-bold text-primary mb-3">Assistance Médicale</h3>
                <p className="text-foreground/70 mb-4">
                  Orientation vers des centres médicaux et accompagnement santé complet.
                </p>
                <Link href="/services" className="text-accent font-semibold hover:text-accent/80 transition-colors">
                  En savoir plus →
                </Link>
              </Reveal>
            </div>

            <div className="text-center mt-12">
              <Link
                href="/services"
                className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-lg font-semibold hover:bg-primary/90 transition-colors"
              >
                Voir tous les services
                <ArrowRight size={20} />
              </Link>
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-primary mb-4">Avis de nos clients</h2>
              <p className="text-lg text-foreground/70">Des milliers de clients nous font confiance</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <div
                  key={index}
                  className="bg-gradient-to-br from-primary/5 to-accent/5 rounded-xl p-8 border border-primary/10"
                >
                  <p className="text-foreground/80 mb-6 italic leading-relaxed">"{testimonial.text}"</p>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-bold text-primary">{testimonial.name}</p>
                      <p className="text-sm text-foreground/60">{testimonial.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-primary text-primary-foreground">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-4xl font-bold mb-6">Prêt à nous faire confiance ?</h2>
            <p className="text-lg opacity-90 mb-8">
              Contactez-nous aujourd'hui pour obtenir un accompagnement personnalisé pour vos projets internationaux.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-white text-primary px-8 py-4 rounded-lg font-semibold hover:bg-gray-50 transition-colors"
            >
              Nous contacter
              <ArrowRight size={20} />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
