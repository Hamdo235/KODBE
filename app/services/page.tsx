import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { Plane, Users, MapPin, Truck, Car, Heart, MailCheck as MapPinCheck, ArrowRight } from "lucide-react"
import Link from "next/link"
import { Reveal } from "@/components/reveal"

export default function Services() {
  const services = [
    {
      icon: Plane,
      title: "Billet d’avion",
      description: "Réservez au meilleur prix vos vols internationaux et locaux avec un accompagnement de A à Z.",
      features: ["Comparateur multi-compagnies", "Vols flexibles & remboursables", "Assurance voyage conseillée"],
    },
    {
      icon: Users,
      title: "Inscription",
      description: "Formalités d’inscription (universités, écoles, administrations) gérées rapidement et sans stress.",
      features: ["Dossiers complets", "Visas & rendez-vous", "Suivi jusqu’à validation"],
    },
    {
      icon: MapPin,
      title: "Logement",
      description: "Trouvez un logement temporaire ou durable adapté à votre budget et à vos critères.",
      features: ["Sélection vérifiée", "Visites virtuelles", "Aide à la signature"],
    },
    {
      icon: Truck,
      title: "Transport & Export",
      description: "Déménagement local et international, export de biens, formalités et suivi.",
      features: ["Transport assuré", "Dédouanement simplifié", "Suivi en temps réel"],
    },
    {
      icon: Car,
      title: "Location de voiture",
      description: "Louez la voiture idéale au meilleur tarif, pour particuliers et entreprises.",
      features: ["Flotte variée", "Assurance complète", "Assistance 24/7"],
    },
    {
      icon: Heart,
      title: "Assistance médicale",
      description: "Orientation santé, prise de rendez-vous et solutions d’assurance.",
      features: ["Réseau de centres certifiés", "Assurance santé", "Téléconsultation"],
    },
    {
      icon: MapPinCheck,
      title: "Accueil & orientation",
      description: "Accueil à l’aéroport, installation, repères essentiels et intégration locale.",
      features: ["Accueil personnalisé", "Parcours d’orientation", "Accompagnement installation"],
    },
  ]

  return (
    <>
      <Navigation />
      <WhatsAppButton />

      <main>
        {/* Page Header */}
        <section className="min-h-64 bg-gradient-to-r from-primary to-primary/80 text-primary-foreground pt-24 flex items-center">
          <div className="max-w-7xl mx-auto px-4 py-16 w-full">
            <Reveal>
              <h1 className="text-5xl md:text-6xl font-bold mb-4">Nos Services</h1>
              <p className="text-xl opacity-90 max-w-2xl">
                Une gamme complète de services pour faciliter votre expatriation et vos déplacements internationaux.
              </p>
            </Reveal>
          </div>
        </section>

        {/* Services Grid */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-8">
              {services.map((service, index) => {
                const Icon = service.icon
                return (
                  <Reveal
                    key={index}
                    className="bg-gradient-to-br from-white to-primary/5 rounded-xl p-8 border border-primary/10 hover:shadow-xl hover:-translate-y-1 hover:border-primary/30 transition-all duration-300"
                    delayMs={index * 60}
                  >
                    <div className="flex items-start gap-4 mb-4">
                      <div className="bg-accent/20 rounded-lg p-3 flex-shrink-0">
                        <Icon className="text-primary" size={28} />
                      </div>
                      <h3 className="text-2xl font-bold text-primary">{service.title}</h3>
                    </div>
                    <p className="text-foreground/70 mb-6 leading-relaxed">{service.description}</p>
                    <div className="space-y-2 mb-6">
                      {service.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-foreground/80">
                          <div className="w-2 h-2 bg-accent rounded-full"></div>
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                    <button className="text-accent font-semibold hover:text-accent/80 transition-colors flex items-center gap-2">
                      En savoir plus
                      <ArrowRight size={16} />
                    </button>
                  </Reveal>
                )
              })}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-20 bg-primary/5">
          <div className="max-w-4xl mx-auto px-4">
            <h2 className="text-4xl font-bold text-primary mb-16 text-center">Questions Fréquentes</h2>

            <div className="space-y-6">
              {[
                {
                  q: "Quel est le délai pour réserver un vol ?",
                  a: "Vous pouvez réserver un vol jusqu'à la veille du départ. Pour les meilleures tarifs, nous recommandons de réserver 2-3 mois à l'avance.",
                },
                {
                  q: "Comment fonctionne l'assistance logement ?",
                  a: "Nous vous aidons à chercher un logement, organisons des visites virtuelles, et vous assistons dans les négociations contractuelles.",
                },
                {
                  q: "Quels types d'assurance médicale proposez-vous ?",
                  a: "Nous offrons différents types d'assurance : voyage simple, expatriation long terme, et assurance santé complète selon vos besoins.",
                },
                {
                  q: "Disposez-vous d'un service client 24/7 ?",
                  a: "Oui, notre équipe est disponible 24h/24, 7j/7 pour répondre à vos urgences et questions.",
                },
              ].map((faq, index) => (
                <div key={index} className="bg-white rounded-xl p-6 border border-primary/10">
                  <h3 className="font-bold text-lg text-primary mb-3">{faq.q}</h3>
                  <p className="text-foreground/70 leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-primary text-primary-foreground">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-4xl font-bold mb-6">Demandez un devis personnalisé</h2>
            <p className="text-lg opacity-90 mb-8">
              Contactez-nous pour discuter de vos besoins spécifiques et obtenir une proposition adaptée.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-white text-primary px-8 py-4 rounded-lg font-semibold hover:bg-gray-50 transition-colors"
            >
              Demander un devis
              <ArrowRight size={20} />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
