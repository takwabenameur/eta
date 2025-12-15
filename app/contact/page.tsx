import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Phone, Instagram, MapPin, Clock, Mail, Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"

export default function ContactPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero */}
        <section className="bg-gradient-to-br from-[#ff9eed] via-[#ffd6f8] to-[#f8abeb] py-20 relative overflow-hidden">
          <div className="absolute inset-0 bg-white/10 backdrop-blur-sm"></div>
          <div className="container mx-auto px-4 text-center relative z-10">
            <div className="mb-6">
              <Mail className="h-20 w-20 text-white/80 mx-auto" />
            </div>
            <h1
              className="font-serif text-5xl md:text-7xl font-bold text-white mb-6 drop-shadow-lg"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              Contactez-nous
            </h1>
            <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto leading-relaxed drop-shadow">
              Nous sommes là pour répondre à toutes vos questions et prendre vos commandes
            </p>
          </div>
        </section>

        {/* Section Contact */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2
                className="font-serif text-4xl md:text-5xl font-bold mb-4 text-[#7e3171]"
                style={{ fontFamily: "var(--font-serif)" }}
              >
                Informations de contact
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Plusieurs façons de nous joindre pour vos commandes et questions
              </p>
            </div>
            <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto items-start">

              {/* Colonne gauche - Contact info */}
              <div className="space-y-6">

                {/* Téléphone */}
                <Card className="border-2 hover:shadow-lg transition-all duration-300 hover:scale-105 cursor-pointer">
                  <CardContent className="p-6 flex items-start gap-4">
                    <div className="h-14 w-14 rounded-full bg-gradient-to-br from-[#44b1d9] to-[#7ec8e3] flex items-center justify-center flex-shrink-0 shadow-md">
                      <Phone className="h-7 w-7 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold mb-2 text-lg">Téléphone</h3>
                      <a
                        href="tel:+21652910682"
                        className="text-muted-foreground hover:text-[#44b1d9] transition-colors text-base font-medium"
                      >
                        +216 52 910 682
                      </a>
                    </div>
                  </CardContent>
                </Card>

                {/* Instagram */}
                <Card className="border-2 hover:shadow-lg transition-all duration-300 hover:scale-105 cursor-pointer">
                  <CardContent className="p-6 flex items-start gap-4">
                    <div className="h-14 w-14 rounded-full bg-gradient-to-br from-[#f8abeb] to-[#ff9eed] flex items-center justify-center flex-shrink-0 shadow-md">
                      <Instagram className="h-7 w-7 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold mb-2 text-lg">Instagram</h3>
                      <a
                        href="https://www.instagram.com/eta_snacks?igsh=MWh0ajR3emFnMjFkbA=="
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted-foreground hover:text-[#f8abeb] transition-colors text-base font-medium"
                      >
                        @ETA_Snacks
                      </a>
                    </div>
                  </CardContent>
                </Card>

                {/* Adresse */}
                <Card className="border-2 hover:shadow-lg transition-all duration-300 hover:scale-105 cursor-pointer">
                  <CardContent className="p-6 flex items-start gap-4">
                    <div className="h-14 w-14 rounded-full bg-gradient-to-br from-[#7ec8e3] to-[#a4f4f7] flex items-center justify-center flex-shrink-0 shadow-md">
                      <MapPin className="h-7 w-7 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold mb-2 text-lg">Adresse</h3>
                      <p className="text-muted-foreground text-base">
                        Khzema Est
                        <br />
                        Sousse, Tunisie
                      </p>
                    </div>
                  </CardContent>
                </Card>

                {/* Horaires */}
                <Card className="border-2 hover:shadow-lg transition-all duration-300 hover:scale-105 cursor-pointer">
                  <CardContent className="p-6 flex items-start gap-4">
                    <div className="h-14 w-14 rounded-full bg-gradient-to-br from-[#7e3171] to-[#a8559d] flex items-center justify-center flex-shrink-0 shadow-md">
                      <Clock className="h-7 w-7 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold mb-2 text-lg">Horaires d'ouverture</h3>
                      <div className="text-muted-foreground space-y-1 text-sm">
                        <p className="font-medium">Lundi - Vendredi: 8h00 - 19h00</p>
                        <p className="font-medium">Samedi: 9h00 - 18h00</p>
                        <p className="font-medium">Dimanche: 10h00 - 17h00</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Colonne droite - Commander chez ETA et Formulaire */}
              <div className="space-y-8">
                {/* Commander Card */}
                <Card className="w-full border-2 shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden bg-gradient-to-br from-white to-gray-50">
                  <CardContent className="p-8 flex flex-col items-center text-center relative">
                    <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-[#44b1d9] to-[#7ec8e3]"></div>
                    
                    <div className="mb-4">
                      <MapPin className="h-14 w-14 text-[#44b1d9] mx-auto drop-shadow" />
                    </div>

                    <h3
                      className="font-serif text-2xl md:text-3xl font-bold mb-3 text-[#7e3171]"
                      style={{ fontFamily: "var(--font-serif)" }}
                    >
                      Commander chez ETA
                    </h3>

                    <p className="text-muted-foreground mb-6 text-base">
                      Minis salées & citronades fraîches livrées chez vous rapidement et avec amour!
                    </p>

                    <Button
                      asChild
                      className="bg-gradient-to-r from-[#44b1d9] to-[#7ec8e3] hover:from-[#7ec8e3] hover:to-[#a4f4f7] text-white px-8 py-3 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300 text-base"
                    >
                      <a href="/commander">
                        <Send className="h-5 w-5 mr-2" />
                        Commander maintenant
                      </a>
                    </Button>
                  </CardContent>
                </Card>

                {/* Formulaire de contact */}
                <Card className="border-2 shadow-lg">
                  <CardContent className="p-6">
                    <h3 className="font-serif text-xl font-bold mb-4 text-center" style={{ fontFamily: "var(--font-serif)" }}>
                      Envoyez-nous un message
                    </h3>
                    <form className="space-y-4">
                      <div>
                        <Label htmlFor="name">Nom</Label>
                        <Input id="name" placeholder="Votre nom" className="rounded-full" />
                      </div>
                      <div>
                        <Label htmlFor="email">Email</Label>
                        <Input id="email" type="email" placeholder="votre@email.com" className="rounded-full" />
                      </div>
                      <div>
                        <Label htmlFor="message">Message</Label>
                        <Textarea id="message" placeholder="Votre message..." rows={4} className="rounded-xl" />
                      </div>
                      <Button type="submit" className="w-full rounded-full bg-[#f8abeb] hover:bg-[#ff9eed] text-white">
                        <Send className="h-4 w-4 mr-2" />
                        Envoyer
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </div>

            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
