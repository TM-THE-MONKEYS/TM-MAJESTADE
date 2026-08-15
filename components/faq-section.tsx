import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

const faqs = [
  {
    question: "Qual é o pedido mínimo?",
    answer:
      "Depende do produto. Para itens como chaveiros e canetas, os lotes costumam começar em pequenas quantidades. Fale com a gente pelo WhatsApp e montamos um orçamento sob medida para a sua necessidade.",
  },
  {
    question: "Vocês criam a arte da personalização?",
    answer:
      "Sim! Nossa equipe ajuda a adaptar o seu logo para cada produto e envia uma prévia digital. A produção só começa depois que você aprovar a arte final.",
  },
  {
    question: "Quais técnicas de personalização vocês oferecem?",
    answer:
      "Trabalhamos com silk screen, DTF, bordado, gravação a laser e impressão UV. Indicamos a melhor técnica de acordo com o material e o resultado que você deseja.",
  },
  {
    question: "Qual o prazo de produção e entrega?",
    answer:
      "O prazo médio é de 7 a 15 dias úteis após a aprovação da arte, podendo variar conforme a quantidade. Entregamos para todo o Brasil e informamos o prazo exato no orçamento.",
  },
  {
    question: "Como funciona o pagamento?",
    answer:
      "Enviamos o orçamento detalhado e, após a aprovação, você pode pagar via Pix, boleto ou cartão. Para novos clientes, normalmente trabalhamos com um sinal para iniciar a produção.",
  },
  {
    question: "Posso pedir uma amostra antes?",
    answer:
      "Sim. Em muitos casos conseguimos enviar uma amostra física ou um mockup detalhado do produto personalizado antes de fechar o pedido completo. Consulte as condições pelo WhatsApp.",
  },
]

export function FAQSection() {
  return (
    <section id="faq" className="py-32 px-6 pb-80">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-normal mb-6 text-balance font-serif">Perguntas frequentes</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Tudo o que você precisa saber sobre nossos brindes personalizados. Não achou sua dúvida? Chame no WhatsApp.
          </p>
        </div>

        <Accordion type="single" collapsible className="space-y-3 py-0 my-0">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="bg-card border border-border rounded-xl px-6 data-[state=open]:border-foreground/30"
            >
              <AccordionTrigger className="text-left text-base font-medium text-foreground hover:no-underline py-5">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground pb-5 leading-relaxed text-sm">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
