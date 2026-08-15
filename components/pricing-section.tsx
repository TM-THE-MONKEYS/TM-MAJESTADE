"use client"

import { useRef, useEffect, useState } from "react"
import { ProductCard } from "./product-card"

const products = [
  {
    productName: "Camisetas Personalizadas",
    category: "Vestuário",
    image: "/images/property-beach-villa.jpg",
    description:
      "Camisetas em malha de alta qualidade com sua marca em silk, DTF ou bordado. Ideais para equipes, eventos e ações promocionais.",
    gift: "Sacola ecológica personalizada no pedido acima de 100 peças",
    features: ["Malha 100% algodão ou dry-fit", "Impressão silk, DTF ou bordado", "Diversas cores e tamanhos"],
    badge: "Mais pedido",
  },
  {
    productName: "Copos e Canecas",
    category: "Drinkware",
    image: "/images/property-mountain-cabin.jpg",
    description:
      "Copos long drink, squeezes, garrafas térmicas e canecas gravadas com a identidade da sua empresa para presentear com estilo.",
    gift: "Squeeze extra a cada 50 unidades fechadas",
    features: ["Copo long drink, squeeze e caneca", "Gravação a laser ou impressão UV", "Inox, bambu e acrílico"],
    badge: "Novidade",
  },
  {
    productName: "Chaveiros Personalizados",
    category: "Acessórios",
    image: "/images/property-city-loft.jpg",
    description:
      "Chaveiros em metal, acrílico ou couro sintético gravados com seu logo. Um brinde econômico e de alta lembrança de marca.",
    gift: "Cordão de crachá personalizado no combo",
    features: ["Metal, acrílico ou couro", "Gravação a laser de alta durabilidade", "Baixo custo por unidade"],
  },
  {
    productName: "Kit Escritório",
    category: "Papelaria",
    image: "/images/property-tuscan-estate.jpg",
    description:
      "Canetas, cadernos, blocos e mousepads personalizados. O kit perfeito para brindar clientes e colaboradores no dia a dia.",
    gift: "Caneta metálica premium em cada kit",
    features: ["Caderno capa dura", "Caneta metálica gravada", "Bloco de notas adesivas"],
    badge: "Edição corporativa",
  },
  {
    productName: "Linha Sustentável",
    category: "Eco Friendly",
    image: "/images/property-tropical-bungalow.jpg",
    description:
      "Brindes ecológicos feitos com materiais renováveis para marcas que valorizam a sustentabilidade e o consumo consciente.",
    gift: "Copo de fibra de bambu reutilizável",
    features: ["Materiais renováveis e reciclados", "Ecobag de algodão cru", "Kit talheres ecológicos"],
  },
  {
    productName: "Brindes Tech",
    category: "Tecnologia",
    image: "/images/property-lakefront-modern.jpg",
    description:
      "Power banks, pen drives, carregadores wireless e suportes personalizados. Alto valor percebido para campanhas modernas.",
    gift: "Suporte para celular gravado no combo",
    features: ["Power bank 10.000mAh", "Pen drive 32GB", "Carregador wireless personalizado"],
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
        <h2 className="text-4xl md:text-5xl font-normal mb-6 text-balance font-serif">Nosso catálogo de brindes</h2>
        <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
          Camisetas, copos, chaveiros, kits corporativos e muito mais — tudo personalizado com a sua marca. Escolha uma
          linha e fale com a gente pelo WhatsApp para um orçamento sem compromisso.
        </p>
      </div>

      <div className="relative w-full" onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => setIsHovered(false)}>
        <div ref={scrollRef} className="flex gap-6" style={{ width: "fit-content" }}>
          {duplicatedProducts.map((product, index) => (
            <div key={index} className="flex-shrink-0 w-[85vw] sm:w-[60vw] lg:w-[400px]">
              <ProductCard {...product} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
