import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Heart, Leaf, Star } from "lucide-react"

export default function AProposPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero */}
        <section className="bg-gradient-to-br from-[#7e3171] to-[#7ec8e3] py-16">
          <div className="container mx-auto px-4 text-center">
            <h1
              className="font-serif text-5xl md:text-6xl font-bold text-white mb-4"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              À Propos d'ETA
            </h1>
            <p className="text-xl text-white/90 max-w-2xl mx-auto leading-relaxed">
              Notre histoire, nos valeurs, notre passion
            </p>
          </div>
        </section>

        {/* Story */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4 max-w-4xl">
            <div className="prose prose-lg mx-auto">
              <h2
                className="font-serif text-4xl font-bold mb-6 text-center"
                style={{ fontFamily: "var(--font-serif)" }}
              >
                Notre Histoire
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                ETA est née d'une passion pour la cuisine fraîche et colorée. Notre mission est de vous offrir des
                produits de qualité, préparés avec soin et amour, pour illuminer vos journées.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Chaque matin, notre équipe prépare avec dévouement nos délicieuses minis salées et citronades
                rafraîchissantes. Nous sélectionnons rigoureusement nos ingrédients pour garantir fraîcheur et saveur
                dans chaque bouchée et chaque gorgée.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Au-delà de la nourriture, nous créons des moments de bonheur et de partage. ETA, c'est l'endroit où
                qualité rime avec convivialité.
              </p>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4">
            <h2 className="font-serif text-4xl font-bold mb-12 text-center" style={{ fontFamily: "var(--font-serif)" }}>
              Nos Valeurs
            </h2>

            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              <Card className="border-2 text-center">
                <CardContent className="p-8">
                  <div className="h-16 w-16 rounded-full bg-[#f8abeb]/20 flex items-center justify-center mx-auto mb-4">
                    <Heart className="h-8 w-8 text-[#f8abeb]" />
                  </div>
                  <h3 className="font-serif text-2xl font-bold mb-3" style={{ fontFamily: "var(--font-serif)" }}>
                    Fait Maison
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Tous nos produits sont préparés sur place chaque jour avec amour et passion.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-2 text-center">
                <CardContent className="p-8">
                  <div className="h-16 w-16 rounded-full bg-[#7ec8e3]/20 flex items-center justify-center mx-auto mb-4">
                    <Leaf className="h-8 w-8 text-[#7ec8e3]" />
                  </div>
                  <h3 className="font-serif text-2xl font-bold mb-3" style={{ fontFamily: "var(--font-serif)" }}>
                    Fraîcheur
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Nous utilisons uniquement des ingrédients frais et de saison pour garantir la qualité.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-2 text-center">
                <CardContent className="p-8">
                  <div className="h-16 w-16 rounded-full bg-[#44b1d9]/20 flex items-center justify-center mx-auto mb-4">
                    <Star className="h-8 w-8 text-[#44b1d9]" />
                  </div>
                  <h3 className="font-serif text-2xl font-bold mb-3" style={{ fontFamily: "var(--font-serif)" }}>
                    Qualité
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Chaque produit est soigneusement élaboré pour vous offrir une expérience gustative unique.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 bg-gradient-to-br from-[#a4f4f7] to-[#ffd6f8]">
          <div className="container mx-auto px-4 text-center">
            <h2
              className="font-serif text-4xl md:text-5xl font-bold text-white mb-6"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              Rejoignez l'aventure ETA
            </h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto leading-relaxed">
              Découvrez nos produits et laissez-vous séduire par la fraîcheur
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
