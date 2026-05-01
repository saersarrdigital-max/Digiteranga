import { Link } from "@tanstack/react-router";
import { Mail, Phone, MapPin } from "lucide-react";
import { Logo } from "./Logo";

export function SiteFooter() {
  return (
    <footer className="border-t border-border mt-24 bg-secondary/30">
      <div className="mx-auto max-w-7xl px-6 py-14 grid gap-10 md:grid-cols-4">
        <div className="md:col-span-2">
          <Link to="/" className="inline-flex items-center" aria-label="Digiteranga — Accueil">
            <Logo className="h-10 w-auto" />
          </Link>
          <p className="mt-3 text-sm font-medium text-foreground">
            Transformons vos idées en solutions digitales.
          </p>
          <p className="mt-3 text-sm text-muted-foreground max-w-md leading-relaxed">
            Startup technologique basée à Dakar. Nous concevons des produits digitaux
            modernes pour simplifier la vie et propulser l'innovation africaine.
          </p>
        </div>

        <div>
          <h4 className="text-sm font-semibold mb-4 text-foreground">Navigation</h4>
          <ul className="space-y-2.5 text-sm text-muted-foreground">
            <li><Link to="/a-propos" className="hover:text-primary transition-colors">À propos</Link></li>
            <li><Link to="/services" className="hover:text-primary transition-colors">Services</Link></li>
            <li><Link to="/projets" className="hover:text-primary transition-colors">Projets</Link></li>
            <li><Link to="/contact" className="hover:text-primary transition-colors">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold mb-4 text-foreground">Contact</h4>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-primary shrink-0" />
              <span>digiteranga@gmail.com</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-primary shrink-0" />
              <span>+221 76 268 14 10</span>
            </li>
            <li className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-primary shrink-0" />
              <span>Dakar, Sénégal</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border py-6 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Digiteranga. Tous droits réservés.
      </div>
    </footer>
  );
}
