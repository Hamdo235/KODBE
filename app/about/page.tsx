import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { Globe, Heart, Zap, Target } from "lucide-react"

export default function About() {
  const values = [
    {
      icon: Globe,
      title: "Accessibilité Mondiale",
      description: "Nous servons des clients dans plus de 50 pays avec des services adaptés à chaque région.",
    },
    {
      icon: Heart,
      title: "Engagement Client",
      description: "Votre satisfaction est notre priorité. Nous nous engageons à dépasser vos attentes.",
    },
    {
      icon: Zap,
      title: "Innovation",
      description: "Nous utilisons les dernières technologies pour vous offrir un service fluide et efficace.",
    },
    {
      icon: Target,
      title: "Excellence",
      description: "Nous visons l'excellence dans chaque interaction et chaque détail de nos services.",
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
            <h1 className="text-5xl md:text-6xl font-bold mb-4">À Propos de Nous</h1>
            <p className="text-xl opacity-90 max-w-2xl">
              Découvrez l'histoire et les valeurs derrière GlobalLink Services.
            </p>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
              <div>
                <h2 className="text-4xl font-bold text-primary mb-6">Notre Histoire</h2>
                <p className="text-foreground/70 leading-relaxed mb-4">
                  GlobalLink Services a été fondée en 2009 avec une vision simple : faciliter la vie des voyageurs,
                  étudiants et expatriés à travers le monde.
                </p>
                <p className="text-foreground/70 leading-relaxed mb-4">
                  Depuis plus de 15 ans, nous avons aidé des milliers de personnes à réaliser leurs projets
                  internationaux en fournissant des services complets et fiables.
                </p>
                <p className="text-foreground/70 leading-relaxed">
                  Aujourd'hui, nous opérons dans plus de 50 pays et continuons à croître avec une équipe dédiée à votre
                  succès.
                </p>
              </div>
              <div className="bg-primary/10 rounded-xl h-96 flex items-center justify-center">
                <img
                  src="/diverse-team-meeting-international-office.jpg"
                  alt="GlobalLink team"
                  className="w-full h-full object-cover rounded-lg"
                />
              </div>
            </div>

            {/* Mission & Vision */}
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-xl p-8 border border-primary/20">
                <h3 className="text-2xl font-bold text-primary mb-4">Notre Mission</h3>
                <p className="text-foreground/70 leading-relaxed">
                  Simplifier les déplacements et l'expatriation en offrant des services complets, fiables et
                  accessibles. Nous nous engageons à transformer chaque défi international en opportunité.
                </p>
              </div>
              <div className="bg-gradient-to-br from-accent/10 to-primary/10 rounded-xl p-8 border border-accent/20">
                <h3 className="text-2xl font-bold text-primary mb-4">Notre Vision</h3>
                <p className="text-foreground/70 leading-relaxed">
                  Être le partenaire de confiance numéro un pour tous les besoins de voyage et d'expatriation, reconnu
                  pour notre excellence, notre innovation et notre engagement envers nos clients.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-20 bg-primary/5">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-4xl font-bold text-primary mb-16 text-center">Nos Valeurs</h2>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => {
                const Icon = value.icon
                return (
                  <div
                    key={index}
                    className="bg-white rounded-xl p-8 border border-primary/10 hover:shadow-lg transition-shadow"
                  >
                    <div className="bg-accent/20 rounded-lg p-3 w-fit mb-4">
                      <Icon className="text-primary" size={24} />
                    </div>
                    <h3 className="text-xl font-bold text-primary mb-3">{value.title}</h3>
                    <p className="text-foreground/70">{value.description}</p>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-5xl font-bold text-primary mb-2">15+</div>
                <p className="text-foreground/70">Ans d'expérience</p>
              </div>
              <div>
                <div className="text-5xl font-bold text-primary mb-2">50+</div>
                <p className="text-foreground/70">Pays servis</p>
              </div>
              <div>
                <div className="text-5xl font-bold text-primary mb-2">10K+</div>
                <p className="text-foreground/70">Clients satisfaits</p>
              </div>
              <div>
                <div className="text-5xl font-bold text-primary mb-2">24/7</div>
                <p className="text-foreground/70">Support disponible</p>
              </div>
            </div>
          </div>
        </section>

        {/* Partners Section */}
        <section className="py-20 bg-primary/5">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-4xl font-bold text-primary mb-16 text-center">Nos Partenaires</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {["Partenaire Aéroport", "Assurance Voyage", "Logement Global"].map((partner, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl h-40 flex items-center justify-center border-2 border-primary/10 hover:border-primary/30 transition-colors"
                >
                  <p className="text-foreground/50 font-semibold text-center">{partner}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
