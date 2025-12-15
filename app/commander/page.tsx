"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Minus, Plus, ShoppingCart, Trash2, User, Phone } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import emailjs from '@emailjs/browser'

const menuItems = [
  { id: 1, name: "Mini Croissant Jambon", price: 0.8, image: "images/mini-croissant.jpg", category: "salé" },
  { id: 2, name: "Mini Tarte Saumon", price: 0.8, image: "images/mini-saumon.jpg", category: "salé" },
  { id: 3, name: "Mini Pizza Margherita", price: 0.8, image: "images/mini-pizza.jpg", category: "salé" },
  { id: 4, name: "Mini Roulé", price: 0.8, image: "images/mini-sandwich.jpg", category: "salé" },
  { id: 5, name: "Mini Quiche Lorraine", price: 0.8, image: "images/mini-tarte.jpg", category: "salé" },
  { id: 6, name: "Mini Cupcake salé", price: 0.8, image: "images/mini-wrap.jpg", category: "salé" },
  { id: 7, name: "Citronade Classique", price: 2.5, image: "images/classique.jpeg", category: "boisson" },
  { id: 8, name: "Citronade Menthe", price: 2.5, image: "images/menthe.jpg", category: "boisson" },
  { id: 9, name: "Citronade Framboise", price: 2.5, image: "images/framboise.jpg", category: "boisson" },
]

type CartItem = {
  id: number
  name: string
  price: number
  quantity: number
  image: string
}

export default function CommanderPage() {
  const [cart, setCart] = useState<CartItem[]>([])
  const [selectedCategory, setSelectedCategory] = useState<"all" | "salé" | "boisson">("all")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false)
  const [customerName, setCustomerName] = useState('')
  const [customerNumber, setCustomerNumber] = useState('')
  const { toast } = useToast()

  const addToCart = (item: (typeof menuItems)[0]) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((i) => i.id === item.id)
      if (existingItem) {
        return prevCart.map((i) => (i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i))
      }
      return [...prevCart, { ...item, quantity: 1 }]
    })
  }

  const updateQuantity = (id: number, change: number) => {
    setCart((prevCart) => {
      return prevCart
        .map((item) => {
          if (item.id === id) {
            const newQuantity = Math.max(0, item.quantity + change)
            return { ...item, quantity: newQuantity }
          }
          return item
        })
        .filter((item) => item.quantity > 0)
    })
  }

  const removeFromCart = (id: number) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id))
  }

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)

  const filteredItems =
    selectedCategory === "all" ? menuItems : menuItems.filter((item) => item.category === selectedCategory)

  const validateOrder = () => {
    if (cart.length === 0) {
      toast({ title: "Panier vide", description: "Ajoutez des articles avant de valider.", duration: 4000 })
      return
    }
    setIsCheckoutOpen(true)
  }

  const handleCheckoutSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    try {
      const orderId = Math.random().toString(36).slice(2, 9).toUpperCase()
      const templateParams = {
        customer_name: customerName,
        customer_number: customerNumber,
        order_id: orderId,
        orders: cart.map(item => ({
          name: item.name,
          units: item.quantity,
          image_url: item.image,
          price: item.price.toFixed(2)
        })),
        cost: {
          // shipping: '7.00',
          // tax: '19.00',
          total: total.toFixed(2)
        }
      }
      await emailjs.send('service_chwgi1b', 'template_gmhrjce', templateParams, 'gT1XQ78wxvujPYfG4')
      toast({ title: "Commande envoyée avec succès", description: `Merci pour votre ordre`, variant: 'success' })
      setCart([])
      setIsCheckoutOpen(false)
      setCustomerName('')
      setCustomerNumber('')
    } catch (err) {
      toast({ title: "Erreur", description: "Impossible de valider la commande.", duration: 4000 })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero */}
        <section className="bg-gradient-to-br from-[#44b1d9] to-[#7ec8e3] py-16">
          <div className="container mx-auto px-4 text-center">
            <ShoppingCart className="h-16 w-16 text-white/80 mx-auto mb-4" />
            <h1
              className="font-serif text-5xl md:text-6xl font-bold text-white mb-4"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              Commander en ligne
            </h1>
            <p className="text-xl text-white/90 max-w-2xl mx-auto leading-relaxed">
              Composez votre commande et régalez-vous
            </p>
          </div>
        </section>

        <section className="py-12 bg-background">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Menu Items */}
              <div className="lg:col-span-2">
                <div className="flex gap-2 mb-8 flex-wrap">
                  <Button
                    variant={selectedCategory === "all" ? "default" : "outline"}
                    onClick={() => setSelectedCategory("all")}
                    className="rounded-full"
                  >
                    Tout
                  </Button>
                  <Button
                    variant={selectedCategory === "salé" ? "default" : "outline"}
                    onClick={() => setSelectedCategory("salé")}
                    className="rounded-full"
                  >
                    Minis Salées
                  </Button>
                  <Button
                    variant={selectedCategory === "boisson" ? "default" : "outline"}
                    onClick={() => setSelectedCategory("boisson")}
                    className="rounded-full"
                  >
                    Citronades
                  </Button>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  {filteredItems.map((item) => (
                    <Card key={item.id} className="overflow-hidden border-2">
                      <div
                        className={`h-128 flex items-center justify-center ${item.category === "salé"
                            ? "bg-gradient-to-br from-[#f8abeb] to-[#ff9eed]"
                            : "bg-gradient-to-br from-[#7ec8e3] to-[#a4f4f7]"
                          }`}
                      >
                        {/* <span className="text-5xl">{item.image}</span> */}
                        <img src={item.image} alt={item.name} className="h-full w-full " />
                      </div>
                      <CardContent className="p-4">
                        <div className="flex justify-between items-start mb-3">
                          <h3 className="font-semibold">{item.name}</h3>
                          <span className="font-bold text-primary">{item.price.toFixed(2)} DT</span>
                        </div>
                        <Button onClick={() => addToCart(item)} className="w-full rounded-full" size="sm">
                          <Plus className="h-4 w-4 mr-2" />
                          Ajouter
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>

              {/* Cart */}
              <div className="lg:col-span-1">
                <Card className="sticky top-20 border-2">
                  <CardContent className="p-6">
                    <h2 className="font-serif text-2xl font-bold mb-6" style={{ fontFamily: "var(--font-serif)" }}>
                      Votre commande
                    </h2>

                    {cart.length === 0 ? (
                      <div className="text-center py-8 text-muted-foreground">
                        <ShoppingCart className="h-12 w-12 mx-auto mb-3 opacity-50" />
                        <p>Votre panier est vide</p>
                      </div>
                    ) : (
                      <>
                        <div className="space-y-4 mb-6">
                          {cart.map((item) => (
                            <div key={item.id} className="flex items-center gap-3 p-3 bg-muted/30 rounded-lg">
                              {/* <span className="text-3xl">{item.image}</span> */}
                              <img src={item.image} alt={item.name} className="h-16 w-16 rounded-md object-cover" />
                              <div className="flex-1 min-w-0">
                                <h4 className="font-medium text-sm">{item.name}</h4>
                                <p className="text-sm text-muted-foreground">{item.price.toFixed(2)} DT</p>
                              </div>
                              <div className="flex items-center gap-2">
                                <Button
                                  size="icon"
                                  variant="outline"
                                  onClick={() => updateQuantity(item.id, -1)}
                                  className="h-8 w-8"
                                >
                                  <Minus className="h-3 w-3" />
                                </Button>
                                <span className="w-8 text-center font-semibold">{item.quantity}</span>
                                <Button
                                  size="icon"
                                  variant="outline"
                                  onClick={() => updateQuantity(item.id, 1)}
                                  className="h-8 w-8"
                                >
                                  <Plus className="h-3 w-3" />
                                </Button>
                                <Button
                                  size="icon"
                                  variant="ghost"
                                  onClick={() => removeFromCart(item.id)}
                                  className="h-8 w-8 text-destructive"
                                >
                                  <Trash2 className="h-3 w-3" />
                                </Button>
                              </div>
                            </div>
                          ))}
                        </div>

                        <div className="border-t pt-4 mb-6">
                          <div className="flex justify-between items-center text-lg font-bold">
                            <span>Total</span>
                            <span className="text-primary">{total.toFixed(2)} DT</span>
                          </div>
                        </div>

                        <Button
                          className="w-full rounded-full h-12 text-base font-semibold"
                          onClick={validateOrder}
                          disabled={cart.length === 0 || isSubmitting}
                        >
                          {isSubmitting ? "En cours..." : "Valider la commande"}
                        </Button>
                      </>
                    )}
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      <Dialog open={isCheckoutOpen} onOpenChange={setIsCheckoutOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-center">Complétez votre commande</DialogTitle>
            <p className="text-center text-muted-foreground text-sm">
              Renseignez vos informations pour finaliser la commande
            </p>
          </DialogHeader>
          <form onSubmit={handleCheckoutSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="name" className="flex items-center gap-2 text-sm font-medium">
                <User className="h-4 w-4" />
                Nom complet
              </Label>
              <Input
                id="name"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Votre nom complet"
                className="rounded-full h-12"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="number" className="flex items-center gap-2 text-sm font-medium">
                <Phone className="h-4 w-4" />
                Numéro de téléphone
              </Label>
              <Input
                id="number"
                value={customerNumber}
                onChange={(e) => setCustomerNumber(e.target.value)}
                placeholder="Votre numéro de téléphone"
                className="rounded-full h-12"
                required
              />
            </div>
            <Button type="submit" className="w-full rounded-full h-12 text-base font-semibold" disabled={isSubmitting}>
              {isSubmitting ? "Envoi en cours..." : "Envoyer la commande"}
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}