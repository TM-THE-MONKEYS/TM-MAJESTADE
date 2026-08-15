"use client"

import Image from "next/image"
import { Gift, Package, Sparkles, Check } from "lucide-react"
import { cn } from "@/lib/utils"

export interface ProductCardProps {
  productName: string
  category: string
  image: string
  description: string
  gift: string
  features?: string[]
  badge?: string
  whatsappNumber?: string
  className?: string
}

export function ProductCard({
  productName,
  category,
  image,
  description,
  gift,
  features = [],
  badge,
  whatsappNumber = "5511999999999",
  className,
}: ProductCardProps) {
  const whatsappHref = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    `Olá! Tenho interesse na linha "${productName}". Poderia me enviar um orçamento?`,
  )}`

  return (
    <div
      className={cn("w-full h-full flex flex-col overflow-hidden rounded-3xl bg-white shadow-card", className)}
      style={{
        boxShadow:
          "rgba(14, 63, 126, 0.04) 0px 0px 0px 1px, rgba(42, 51, 69, 0.04) 0px 1px 1px -0.5px, rgba(42, 51, 70, 0.04) 0px 3px 3px -1.5px, rgba(42, 51, 70, 0.04) 0px 6px 6px -3px, rgba(14, 63, 126, 0.04) 0px 12px 12px -6px, rgba(14, 63, 126, 0.04) 0px 24px 24px -12px",
      }}
    >
      {/* Image */}
      <div className="relative aspect-[16/9] w-full overflow-hidden">
        <Image src={image || "/placeholder.svg"} alt={productName} fill className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

        {badge && (
          <div className="absolute left-3 top-3 flex items-center gap-1 rounded-lg bg-white/20 px-3 py-1 text-sm font-semibold text-white backdrop-blur-sm">
            <Sparkles className="h-3.5 w-3.5" />
            {badge}
          </div>
        )}

        <div className="absolute bottom-3 left-3 right-3">
          <div className="mb-1 flex items-center gap-2">
            <Package className="h-5 w-5 text-white" />
            <span className="text-sm font-medium text-white/90">{category}</span>
          </div>
          <h3 className="text-balance text-2xl font-bold text-white">{productName}</h3>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex-1 flex flex-col">
        <p className="mb-4 text-sm leading-relaxed text-slate-600">{description}</p>

        {/* Gift highlight */}
        <div className="mb-4 flex items-start gap-3 rounded-2xl bg-emerald-50 p-4">
          <Gift className="mt-0.5 h-5 w-5 flex-shrink-0 text-emerald-600" />
          <div>
            <div className="text-xs font-semibold uppercase tracking-wide text-emerald-700">Brinde em destaque</div>
            <div className="text-sm font-medium text-slate-900">{gift}</div>
          </div>
        </div>

        {/* Features */}
        {features.length > 0 && (
          <div className="mb-6 space-y-2">
            {features.map((feature, index) => (
              <div key={index} className="flex items-center gap-2 text-sm text-slate-600">
                <Check className="h-4 w-4 flex-shrink-0 text-emerald-600" />
                <span>{feature}</span>
              </div>
            ))}
          </div>
        )}

        {/* WhatsApp button */}
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-6 py-3.5 font-semibold text-white transition-colors hover:bg-[#1ebe5d]"
        >
          <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413" />
          </svg>
          Pedir orçamento no WhatsApp
        </a>
      </div>
    </div>
  )
}
