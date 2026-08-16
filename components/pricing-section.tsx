"use client"

import { useRef, useEffect, useState } from "react"
import {
  Droplets,
  Coffee,
  Leaf,
  Wine,
  GlassWater,
  Shirt,
  KeyRound,
  Backpack,
  type LucideIcon,
} from "lucide-react"
import { ProductCard } from "./product-card"
import { site } from "@/lib/site"

interface Product {
  productName: string
  category: string
  gradient: string
  Icon: LucideIcon
  description: string
  gift: string
  features: string[]
  badge?: string
}

const products: Product[] = [
  {
    productName: "Squeezes personalizados",
    category: "Drinkware",
    gradient: "from-zinc-900 via-blue-950 to-zinc-900",
    Icon: Droplets,
    description:
      "Squeezes em Inox (750 ml / 900 ml), Alumínio (600 ml / 800 ml) e Plástico (650–700 ml) com sua marca gravada — perfeitos para eventos, campanhas e kits corporativos.",
    gift: "Gravação do logo inclusa no pedido",
    features: ["Inox, Alumínio ou Plástico", "Capacidade 600 ml a 900 ml", "Para eventos e campanhas"],
    badge: "Mais pedido",
  },
  {
    productName: "Canecas térmicas",
    category: "Drinkware",
    gradient: "from-zinc-900 via-amber-950 to-zinc-900",
    Icon: Coffee,
    description:
      "Canecas térmicas em inox parede dupla, com abridor, com display ou com canudo — do modelo 180 ml ao 1,2 L, com personalização de alto impacto.",
    gift: "Caixinha kraft personalizada a partir de 50 un",
    features: ["Capacidade 180 ml a 1,2 L", "Modelos com abridor, display e canudo", "Inox parede dupla ou alça acrílica"],
    badge: "Novidade",
  },
  {
    productName: "Cuias de chimarrão",
    category: "Regional",
    gradient: "from-zinc-900 via-emerald-950 to-zinc-900",
    Icon: Leaf,
    description:
      "Cuias de madeira com pintura personalizada, medalhão ou pedestal — e bombas inox simples ou com rosca. O brinde mais autêntico do sul do Brasil.",
    gift: "Bomba inox inclusa no kit cuia personalizado",
    features: ["Cuia de madeira com pintura", "Cuia pé de massa com medalhão", "Cuia com pedestal"],
    badge: "Destaque RS",
  },
  {
    productName: "Kit vinho",
    category: "Kits",
    gradient: "from-zinc-900 via-purple-950 to-zinc-900",
    Icon: Wine,
    description:
      "Kits vinho completos em caixa madeira (2 peças) ou garrafa 4 peças — elegância e sofisticação para presentes corporativos e eventos especiais.",
    gift: "Gravação do logo na garrafa e caixa",
    features: ["Kit garrafa 4 peças", "Caixa madeira 2 peças", "Caixa xadrês 4 peças"],
    badge: "Edição especial",
  },
  {
    productName: "Copos térmicos",
    category: "Drinkware",
    gradient: "from-zinc-900 via-teal-950 to-zinc-900",
    Icon: GlassWater,
    description:
      "Copos térmicos inox tradicional 473 ml e com abridor 500 ml — ideais para campanhas, endomarketing e brindes de alto valor percebido.",
    gift: "Arte digital inclusa no pedido",
    features: ["Inox tradicional 473 ml", "Modelo com abridor 500 ml", "Alta durabilidade da personalização"],
  },
  {
    productName: "Vestuário corporativo",
    category: "Vestuário",
    gradient: "from-zinc-900 via-zinc-800 to-zinc-900",
    Icon: Shirt,
    description:
      "Camisetas, polos, camisas sociais, jaquetas, moletons, bermudas e uniformes industriais — do endomarketing ao evento, com sua marca em destaque.",
    gift: "Arte vetorial e proof digital incluso",
    features: ["Camisetas, polo e camisas sociais", "Jaquetas, moletons e bermudas", "Uniformes industriais e jalecos"],
    badge: "Alta demanda",
  },
  {
    productName: "Chaveiros e canetas",
    category: "Brindes",
    gradient: "from-stone-900 via-zinc-800 to-stone-900",
    Icon: KeyRound,
    description:
      "Chaveiros em couro e metal (com trena 1 m) e canetas personalizadas em diversos modelos — brindes práticos com alto impacto de marca no dia a dia.",
    gift: "Embalagem individual inclusa nos kits",
    features: ["Chaveiros couro, metal e com trena", "Canetas em múltiplos modelos", "Ideal para kits e eventos"],
  },
  {
    productName: "Chapéus, bonés e mochilas",
    category: "Vestuário",
    gradient: "from-zinc-900 via-stone-800 to-zinc-900",
    Icon: Backpack,
    description:
      "Bonés, chapéus, mochilas, bolsas térmicas e guarda-chuvas personalizados — visibilidade de marca onde quer que o cliente esteja.",
    gift: "Etiqueta personalizada e embalagem inclusa",
    features: ["Bonés e chapéus bordados", "Mochilas e bolsas térmicas", "Guarda-chuvas e guarda-sol"],
  },
]

export function PricingSection() {
  const scrollRef = useRef<HTMLDivElement>(null)
  const [isHovered, setIsHovered] = useState(false)
  const positionRef = useRef(0)
  const animationRef = useRef<number>()

  const duplicatedProducts = [...products, ...products, ...products]

  useEffect(() => {
    const scrollContainer = scrollRef.current
    if (!scrollContainer) return

    const speed = isHovered ? 0.3 : 1 // Slow down on hover instead of changing animation duration
    let lastTime = performance.now()

    const animate = (currentTime: number) => {
      const deltaTime = currentTime - lastTime
      lastTime = currentTime

      positionRef.current += speed * (deltaTime / 16)

      const totalWidth = scrollContainer.scrollWidth / 3

      if (positionRef.current >= totalWidth) {
        positionRef.current = 0
      }

      scrollContainer.style.transform = `translateX(-${positionRef.current}px)`
      animationRef.current = requestAnimationFrame(animate)
    }

    animationRef.current = requestAnimationFrame(animate)

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [isHovered])

  return (
    <section id="pricing" className="py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 text-center mb-20">
        <h2 className="text-4xl md:text-5xl font-normal mb-6 text-balance font-serif">O que oferecemos</h2>
        <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
          Do brinde corporativo à lembrança especial, cada produto é personalizado para valorizar a sua marca. Escolha
          uma linha e fale com a gente pelo WhatsApp.
        </p>
      </div>

      <div className="relative w-full" onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => setIsHovered(false)}>
        <div ref={scrollRef} className="flex gap-6" style={{ width: "fit-content" }}>
          {duplicatedProducts.map((product, index) => (
            <div key={index} className="flex-shrink-0 w-[85vw] sm:w-[60vw] lg:w-[400px]">
              <ProductCard
                {...product}
                gradient={product.gradient}
                Icon={product.Icon}
                whatsappNumber={site.whatsappNumber}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
