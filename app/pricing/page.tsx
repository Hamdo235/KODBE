import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { Check, ArrowRight } from "lucide-react"
import Link from "next/link"
import { Reveal } from "@/components/reveal"

export default function Pricing() {
  const offerings = [
    {
      title: "Étudiant",
      description: "L’essentiel pour bien démarrer vos études à l’étranger",
      price: "À partir de 279€",
      features: [
        "Inscription accompagnée",
        "Logement starter",
        "Accueil aéroport",
        "Assurance voyage",
        "Support 24/7",
      ],
      highlighted: false,
    },
    {
      title: "Pro",
      description: "Voyages d’affaires sans friction avec services premium",
      price: "À partir de 629€",
      features: [
        "Billets flexibles",
        "Location de voiture",
        "Assistance médicale",
        "Transport & export",
        "Support prioritaire",
      ],
      highlighted: true,
    },
    {
      title: "Entreprise",
      description: "Solutions sur mesure pour équipes et déploiements",
      price: "Devis personnalisé",
      features: [
        "Gestion multi-profils",
        "Accompagnement dédié",
        "Conditions négociées",
        "Logistique globale",
        "SLA & support 24/7",
      ],
      highlighted: false,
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
              <h1 className="text-5xl md:text-6xl font-bold mb-4">Nos Offres et Tarifs</h1>
              <p className="text-xl opacity-90 max-w-2xl">Des forfaits adaptés à chaque besoin et budget.</p>
            </Reveal>
          </div>
        </section>

        {/* Pricing Cards */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {offerings.map((offer, index) => (
                <Reveal
                  key={index}
                  className={`rounded-xl p-8 border transition-all duration-300 ${
                    offer.highlighted
                      ? "bg-gradient-to-br from-primary/10 to-accent/10 border-primary/30 shadow-xl"
                      : "bg-white border-primary/10"
                  } hover:shadow-xl hover:-translate-y-1`}
                  delayMs={index * 80}
                >
                  {offer.highlighted && (
                    <div className="bg-accent text-primary-foreground text-xs font-bold px-3 py-1 rounded-full inline-block mb-4">
                      POPULAIRE
                    </div>
                  )}
                  <h3 className="text-2xl font-bold text-primary mb-2">{offer.title}</h3>
                  <p className="text-foreground/60 text-sm mb-6">{offer.description}</p>
                  <div className="mb-8">
                    <p className="text-3xl font-bold text-primary">{offer.price}</p>
                  </div>

                  <div className="space-y-4 mb-8">
                    {offer.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-3">
                        <Check className="text-accent flex-shrink-0" size={20} />
                        <span className="text-foreground/70">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <Link
                    href="/contact"
                    className={`w-full py-3 rounded-lg font-semibold transition-all duration-300 flex items-center justify-center gap-2 ${
                      offer.highlighted
                        ? "bg-primary text-primary-foreground hover:bg-primary/90 shadow-md"
                        : "border-2 border-primary text-primary hover:bg-primary/5"
                    }`}
                  >
                    Demander un devis
                    <ArrowRight size={16} />
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Quick Quote Section */}
        <section className="py-20 bg-primary/5">
          <div className="max-w-4xl mx-auto px-4 bg-white rounded-xl p-12 border border-primary/10">
            <h2 className="text-3xl font-bold text-primary mb-6 text-center">Devis Rapide Personnalisé</h2>
            <p className="text-foreground/70 text-center mb-8">
              Remplissez ce formulaire pour recevoir un devis adapté à vos besoins spécifiques.
            </p>

            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Votre nom"
                  className="px-4 py-3 rounded-lg border border-border bg-white focus:outline-none focus:ring-2 focus:ring-primary"
                />
                <input
                  type="email"
                  placeholder="Votre email"
                  className="px-4 py-3 rounded-lg border border-border bg-white focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <select className="w-full px-4 py-3 rounded-lg border border-border bg-white focus:outline-none focus:ring-2 focus:ring-primary">
                <option>Sélectionnez le type de service</option>
                <option>Billets d'avion</option>
                <option>Logement</option>
                <option>Assistance médicale</option>
                <option>Services complets</option>
              </select>

              <textarea
                placeholder="Décrivez vos besoins..."
                className="w-full px-4 py-3 rounded-lg border border-border bg-white focus:outline-none focus:ring-2 focus:ring-primary min-h-24"
              ></textarea>

              <button
                type="submit"
                className="w-full bg-primary text-primary-foreground py-3 rounded-lg font-semibold hover:bg-primary/90 transition-colors"
              >
                Recevoir un devis
              </button>
            </form>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
