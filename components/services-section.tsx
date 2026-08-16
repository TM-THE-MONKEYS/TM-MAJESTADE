"use client"

import { Palette, Truck, Shield } from "lucide-react"
import { useState, useEffect, useRef } from "react"
import { AnimatedIcon } from "./animated-icon"

const services = [
  {
    icon: Palette,
    title: "Personalização exclusiva",
    description: "Cada peça é pensada para a identidade do cliente — da arte ao detalhe final da aplicação.",
  },
  {
    icon: Truck,
    title: "Agilidade na produção",
    description: "Processo organizado para avançar com clareza, do briefing à produção, sem perda de tempo.",
  },
  {
    icon: Shield,
    title: "Qualidade e pontualidade",
    description: "Compromisso com prazos e acabamento cuidadoso para que o brinde represente bem a sua marca.",
  },
]

export function ServicesSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section id="how-it-works" className="py-32 px-6 pb-24 relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 flex justify-center pointer-events-none z-0">
        <span className="font-bold text-center text-[18vw] sm:text-[16vw] md:text-[14vw] lg:text-[12vw] leading-none tracking-tighter text-zinc-100 whitespace-nowrap">
          MISSÃO
        </span>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div ref={sectionRef} className="relative px-6 lg:px-8 py-16 lg:py-10 mb-32 overflow-hidden rounded-3xl">
          {/* Background image that spans full width */}
          <div className="absolute inset-0 w-full h-full">
            <img
              src="/images/7aecbceb-cbd3-4cbd-901c-dd0125d41525.png"
              alt="Brindes personalizados"
              className={`w-full h-full object-cover transition-transform duration-1000 ease-out ${
                isVisible ? "scale-100" : "scale-110"
              }`}
            />
            {/* Overlay for better text readability */}
            <div className="absolute inset-0 bg-black/20" />
          </div>

          {/* Text content on top */}
          <div className="relative z-10 grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="order-1 lg:order-2">
              <p className="text-sm uppercase tracking-[0.2em] text-white/80 font-medium mb-4">Quem somos</p>
              <h2 className="font-sans md:text-4xl lg:text-5xl font-medium text-white text-balance mb-8 text-5xl">
                Transformar ideias em brindes que geram impacto
              </h2>
              <div className="space-y-6 text-white/90 leading-relaxed">
                <p>
                  A Majestade Personalizados nasceu para transformar ideias em brindes personalizados que geram impacto,
                  fortalecem marcas e criam conexões. Trabalhamos com dedicação, qualidade e atenção aos detalhes para
                  entregar produtos que representam a identidade de cada cliente.
                </p>
                <p>
                  Nossa missão é oferecer soluções personalizadas com excelência, atendimento próximo e compromisso com
                  resultados — do primeiro contato à entrega.
                </p>
              </div>
              <div className="mt-10"></div>
            </div>
          </div>
        </div>

        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-normal mb-6 text-balance font-serif">O que nos move</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Qualidade, proximidade e excelência em cada personalização — do primeiro contato à entrega.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group p-8 rounded-3xl hover:bg-zinc-50 transition-colors duration-300 text-center"
            >
              <div className="mb-6 flex justify-center">
                <AnimatedIcon Icon={service.icon} delay={index * 0.2} />
              </div>
              <h3 className="text-xl font-medium mb-3 text-foreground">{service.title}</h3>
              <p className="text-muted-foreground leading-relaxed text-sm">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
