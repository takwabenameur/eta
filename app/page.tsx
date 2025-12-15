import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ArrowRight, Sparkles, Leaf } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-br from-[#7ec8e3] via-[#a4f4f7] to-[#44b1d9] py-20 md:py-32">
          <div className="container mx-auto px-4 text-center relative z-10">
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
              <Sparkles className="h-4 w-4 text-white" />
              <span className="text-sm font-medium text-white">Frais & Fait Maison</span>
            </div>

            <h1
              className="font-serif text-5xl md:text-7xl font-bold text-white mb-6 text-balance"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              Savourez la Fraîcheur
            </h1>

            <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-2xl mx-auto text-pretty leading-relaxed">
              Découvrez nos délicieuses minis salées et citronades rafraîchissantes
            </p>

            <Link href="/commander">
              <Button
                size="lg"
                className="bg-white text-[#44b1d9] hover:bg-white/90 rounded-full px-8 h-14 text-lg font-semibold"
              >
                Commander maintenant
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>

          {/* Decorative elements */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute -top-40 -right-40 w-96 h-96 bg-[#ff9eed]/20 rounded-full blur-3xl" />
            <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-[#7e3171]/20 rounded-full blur-3xl" />
          </div>
        </section>

        {/* Products Preview Section */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
              {/* Minis Salées */}
              <Card className="overflow-hidden border-2 hover:shadow-xl transition-all duration-300 group">
                <div className="h-124 bg-gradient-to-br from-[#f8abeb] to-[#ff9eed] relative overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    {/* <div className="text-8xl opacity-20">🥐</div> */}
                    <img src="images/accueil/minisale.jpg" alt="Minis Salées" className="h-full w-full object-cover" />
                  </div>
                </div>
                <CardContent className="p-6">
                  <h3 className="font-serif text-3xl font-bold mb-3" style={{ fontFamily: "var(--font-serif)" }}>
                    Minis Salées
                  </h3>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    Des petites merveilles salées, parfaites pour toute occasion. Préparées avec des ingrédients frais
                    et de qualité.
                  </p>
                  <Link href="/menu#minis-salees">
                    <Button
                      variant="outline"
                      className="group-hover:bg-primary group-hover:text-primary-foreground transition-colors bg-transparent"
                    >
                      Voir le menu
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>

              {/* Citronades */}
              <Card className="overflow-hidden border-2 hover:shadow-xl transition-all duration-300 group">
                <div className="h-124 bg-gradient-to-br from-[#7ec8e3] to-[#a4f4f7] relative overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    {/* <div className="text-8xl opacity-20">🍋</div> */}
                    <img src="images/accueil/citronade.jpeg" alt="Citronade" className="h-full w-full object-cover" />

                  </div>
                </div>
                <CardContent className="p-6">
                  <h3 className="font-serif text-3xl font-bold mb-3" style={{ fontFamily: "var(--font-serif)" }}>
                    Citronades
                  </h3>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    Rafraîchissantes et naturelles, nos citronades sont préparées avec des citrons frais pour un goût
                    authentique.
                  </p>
                  <Link href="/menu#citronades">
                    <Button
                      variant="outline"
                      className="group-hover:bg-primary group-hover:text-primary-foreground transition-colors bg-transparent"
                    >
                      Voir le menu
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-br from-[#7e3171] to-[#44b1d9]">
          <div className="container mx-auto px-4 text-center">
            <Leaf className="h-12 w-12 text-white/80 mx-auto mb-6" />
            <h2
              className="font-serif text-4xl md:text-5xl font-bold text-white mb-6"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              Frais, Fait Maison, Savoureux
            </h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto leading-relaxed">
              Chaque produit est préparé avec soin et passion pour vous offrir une expérience gustative unique.
            </p>
            <Link href="/a-propos">
              <Button
                size="lg"
                variant="outline"
                className="bg-white text-[#7e3171] hover:bg-white/90 border-0 rounded-full px-8 h-14 text-lg font-semibold"
              >
                En savoir plus
              </Button>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
