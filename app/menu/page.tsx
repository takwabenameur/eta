import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const minisSalees = [
  { id: 1, name: "Mini Croissant Jambon", price: "0.8 DT", image: "images/mini-croissant.jpg" },
  { id: 2, name: "Mini Tarte Saumon", price: "0.8 DT", image: "images/mini-saumon.jpg" },
  { id: 3, name: "Mini Pizza Margherita", price: "0.8 DT", image: "images/mini-pizza.jpg" },
  { id: 4, name: "Mini Roulé", price: "0.8 DT", image: "images/mini-sandwich.jpg" },
  { id: 5, name: "Mini Quiche Lorraine", price: "0.8 DT", image: "images/mini-tarte.jpg" },
  { id: 6, name: "Mini Cupcake salé", price: "0.8 DT", image: "images/mini-wrap.jpg" },
]

const citronades = [
  { id: 7, name: "Citronade Classique", price: "2.50 DT", image: "images/classique.jpeg" },
  { id: 8, name: "Citronade Menthe", price: "2.50 DT", image: "images/menthe.jpg" },
  { id: 9, name: "Citronade Framboise", price: "2.50 DT", image: "images/framboise.jpg" },
  // { id: 10, name: "Citronade Gingembre", price: "5.50 DT", image: "✨" },
  // { id: 11, name: "Citronade Lavande", price: "5.80 DT", image: "💜" },
  // { id: 12, name: "Citronade Basilic", price: "5.30 DT", image: "🌱" },
]

export default function MenuPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero */}
        <section className="bg-gradient-to-br from-[#f8abeb] via-[#ff9eed] to-[#ffd6f8] py-16">
          <div className="container mx-auto px-4 text-center">
            <h1
              className="font-serif text-5xl md:text-6xl font-bold text-white mb-4"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              Notre Menu
            </h1>
            <p className="text-xl text-white/90 max-w-2xl mx-auto leading-relaxed">
              Découvrez nos créations fraîches et savoureuses
            </p>
          </div>
        </section>

        {/* Minis Salées */}
        <section id="minis-salees" className="py-16 bg-background">
          <div className="container mx-auto px-4">
            <div className="mb-12 text-center">
              <Badge className="mb-4 bg-[#f8abeb] text-white border-0">Salé</Badge>
              <h2
                className="font-serif text-4xl md:text-5xl font-bold mb-4"
                style={{ fontFamily: "var(--font-serif)" }}
              >
                Minis Salées
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                Petites bouchées savoureuses pour tous vos moments gourmands
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
              {minisSalees.map((item) => (
                <Card key={item.id} className="overflow-hidden hover:shadow-xl transition-all duration-300 border-2">
                  <div className="h-48 bg-gradient-to-br from-[#f8abeb] to-[#ff9eed] flex items-center justify-center">
                    {/* <span className="text-7xl">{item.image}</span> */}
                    <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                  </div>
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-semibold text-lg">{item.name}</h3>
                      <span className="font-bold text-lg text-primary">{item.price}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Citronades */}
        <section id="citronades" className="py-16 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="mb-12 text-center">
              <Badge className="mb-4 bg-[#44b1d9] text-white border-0">Boissons</Badge>
              <h2
                className="font-serif text-4xl md:text-5xl font-bold mb-4"
                style={{ fontFamily: "var(--font-serif)" }}
              >
                Citronades
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                Des boissons rafraîchissantes préparées avec des citrons frais
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
              {citronades.map((item) => (
                <Card key={item.id} className="overflow-hidden hover:shadow-xl transition-all duration-300 border-2">
                  <div className="h-116 bg-gradient-to-br from-[#7ec8e3] to-[#a4f4f7] flex items-center justify-center">
                    {/* <span className="text-7xl">{item.image}</span> */}
                    <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                  </div>
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-semibold text-lg">{item.name}</h3>
                      <span className="font-bold text-lg text-primary">{item.price}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
