import Link from "next/link"
import { Instagram, Mail, Phone, MapPin, Truck } from "lucide-react"
import Image from "next/image"
import { site } from "@/lib/site"

const footerLinks = {
  product: [
    { label: "Brindes corporativos", href: "#pricing" },
    { label: "Canecas e copos", href: "#pricing" },
    { label: "Kits promocionais", href: "#pricing" },
    { label: "Lembranças", href: "#pricing" },
  ],
  company: [
    { label: "Quem Somos", href: "#how-it-works" },
    { label: "Visão", href: "#visao" },
    { label: "Diferenciais", href: "#features" },
    { label: "Produtos", href: "#pricing" },
  ],
  contact: [
    { label: `WhatsApp ${site.whatsappDisplay}`, href: site.whatsappHref },
    { label: site.instagramHandle, href: site.instagramHref },
    { label: site.email, href: `mailto:${site.email}` },
    { label: site.hours, href: site.whatsappHref },
    { label: site.address, href: `https://maps.google.com/?q=${encodeURIComponent(site.address)}` },
  ],
  support: [
    { label: "Fale conosco", href: site.whatsappHref },
    { label: "WhatsApp", href: site.whatsappHref },
    { label: "FAQ", href: "#faq" },
    { label: "Orçamento", href: site.whatsappHref },
  ],
}

export function Footer() {
  return (
    <div className="relative">
      <div className="absolute -top-[20vw] left-0 right-0 w-full h-[50vw] z-0 overflow-hidden">
        <Image src="/images/footer-bg.png" alt="Brindes personalizados" fill className="object-cover" priority />
      </div>

      <div className="absolute -top-[15vw] left-0 right-0 flex items-end justify-center overflow-visible pointer-events-none z-10">
        <h2 className="font-bold text-center text-[28vw] sm:text-[25vw] md:text-[22vw] lg:text-[20vw] leading-[0.85] tracking-tighter text-white whitespace-nowrap">
          MAJESTADE
        </h2>
      </div>

      <footer id="contact" className="relative z-20 border-t border-border py-16 px-6 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
            <div className="col-span-2 md:col-span-1">
              <Link href="/" className="flex items-center gap-2 mb-4">
                <img
                  src="/images/logo.png"
                  alt="Majestade Personalizados"
                  className="w-10 h-10 rounded-full object-cover"
                />
                <span className="text-base font-medium text-foreground">{site.name}</span>
              </Link>
              <p className="text-sm text-muted-foreground mb-2">Brindes personalizados para a sua marca.</p>
              <p className="text-xs text-muted-foreground mb-1 flex items-center gap-1">
                <MapPin className="w-3 h-3 flex-shrink-0" />
                {site.address}
              </p>
              <p className="text-xs text-muted-foreground mb-6 flex items-center gap-1">
                <Truck className="w-3 h-3 flex-shrink-0" />
                {site.deliveryNote}
              </p>
              <div className="flex gap-4">
                <Link
                  href={site.instagramHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 border border-border rounded-full flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-foreground/30 transition-colors"
                >
                  <Instagram className="w-4 h-4" />
                </Link>
                <Link
                  href={site.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 border border-border rounded-full flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-foreground/30 transition-colors"
                >
                  <Phone className="w-4 h-4" />
                </Link>
                <Link
                  href={`mailto:${site.email}`}
                  className="w-9 h-9 border border-border rounded-full flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-foreground/30 transition-colors"
                >
                  <Mail className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div>
              <h4 className="text-sm font-medium text-foreground mb-4 uppercase tracking-wider">Produtos</h4>
              <ul className="space-y-3">
                {footerLinks.product.map((link, i) => (
                  <li key={i}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-medium text-foreground mb-4 uppercase tracking-wider">Empresa</h4>
              <ul className="space-y-3">
                {footerLinks.company.map((link, i) => (
                  <li key={i}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-medium text-foreground mb-4 uppercase tracking-wider">Contato</h4>
              <ul className="space-y-3">
                {footerLinks.contact.map((link, i) => (
                  <li key={i}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-medium text-foreground mb-4 uppercase tracking-wider">Suporte</h4>
              <ul className="space-y-3">
                {footerLinks.support.map((link, i) => (
                  <li key={i}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-xs text-muted-foreground">© 2026 {site.name}. Todos os direitos reservados.</p>
            <p className="text-xs text-muted-foreground">{site.name} · Brindes personalizados para empresas e eventos</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
