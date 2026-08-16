"use client"

import { Factory, MessageCircle, Search, Truck } from "lucide-react"
import { AnimatedIcon } from "./animated-icon"

const steps = [
  {
    icon: MessageCircle,
    title: "Você entra em contato",
    description:
      "Fale conosco pelo WhatsApp e conte o que precisa: produto, quantidade, prazo e a ideia da personalização.",
  },
  {
    icon: Search,
    title: "Entendemos sua necessidade",
    description:
      "Avaliamos o objetivo da ação e indicamos as melhores opções de produto, arte e acabamento para o seu caso.",
  },
  {
    icon: Factory,
    title: "Produzimos sua personalização",
    description:
      "Com tudo alinhado, produzimos com cuidado nos detalhes para que cada peça fique à altura da sua marca.",
  },
  {
    icon: Truck,
    title: "Entregamos com qualidade e pontualidade",
    description: "Você recebe o pedido no prazo combinado, pronto para encantar clientes, equipes e convidados.",
  },
]

export function HowItWorksSection() {
  return (
    <section id="como-funciona" className="py-32 px-6 pb-24 relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 flex justify-center pointer-events-none z-0">
        <span className="font-bold text-center text-[18vw] sm:text-[16vw] md:text-[14vw] lg:text-[12vw] leading-none tracking-tighter text-zinc-100 whitespace-nowrap">
          PROCESSO
        </span>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-normal mb-6 text-balance font-serif">Como funciona</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Um processo simples, transparente e pensado para você ter segurança em cada etapa.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((item, index) => (
            <div
              key={index}
              className="group p-8 rounded-3xl hover:bg-zinc-50 transition-colors duration-300 text-center"
            >
              <div className="mb-6 flex justify-center">
                <AnimatedIcon Icon={item.icon} delay={index * 0.2} />
              </div>
              <h3 className="text-xl font-medium mb-3 text-foreground">{item.title}</h3>
              <p className="text-muted-foreground leading-relaxed text-sm">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
