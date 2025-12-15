import Link from "next/link"
import { Instagram, Phone, MapPin } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t border-border/40 bg-muted/30">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="font-serif text-2xl font-bold mb-4" style={{ fontFamily: "var(--font-serif)" }}>
              ETA
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Restaurant frais et coloré servant des minis salées et citronades délicieuses.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Navigation</h4>
            <div className="flex flex-col gap-2">
              <Link href="/" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Accueil
              </Link>
              <Link href="/menu" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Menu
              </Link>
              <Link href="/commander" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Commander
              </Link>
              <Link href="/a-propos" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                À Propos
              </Link>
              <Link href="/contact" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Contact
              </Link>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <div className="flex flex-col gap-3">
              <a
                href="tel:+21652910682"
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                <Phone className="h-4 w-4" />
                +216 52 910 682 
              </a>
              <a
                href="https://www.instagram.com/eta_snacks?igsh=MWh0ajR3emFnMjFkbA=="
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                <Instagram className="h-4 w-4" />
                @ETA_Snacks
              </a>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4" />
                Sousse, Tunisie 
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-border/40 text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} ETA. Tous droits réservés.
        </div>
      </div>
    </footer>
  )
}
