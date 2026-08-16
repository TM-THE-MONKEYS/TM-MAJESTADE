"use client"

import { useState, useEffect, useRef } from "react"
import type { LucideIcon } from "lucide-react"

const drawStyles = `
@keyframes drawPath {
  from { stroke-dasharray: 1000; stroke-dashoffset: 1000; }
  to   { stroke-dasharray: 1000; stroke-dashoffset: 0; }
}
.animate-draw-icon path,
.animate-draw-icon line,
.animate-draw-icon polyline,
.animate-draw-icon circle,
.animate-draw-icon rect {
  animation: drawPath 2s ease-out forwards;
}
`

let stylesInjected = false

export function AnimatedIcon({ Icon, delay = 0 }: { Icon: LucideIcon; delay?: number }) {
  const [isVisible, setIsVisible] = useState(false)
  const iconRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!stylesInjected && typeof document !== "undefined") {
      const style = document.createElement("style")
      style.textContent = drawStyles
      document.head.appendChild(style)
      stylesInjected = true
    }
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true)
      },
      { threshold: 0.3 },
    )
    if (iconRef.current) observer.observe(iconRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={iconRef} className="relative">
      <Icon
        className={`text-foreground h-16 w-16 ${isVisible ? "animate-draw-icon" : ""}`}
        strokeWidth={1}
        style={{
          strokeDasharray: isVisible ? undefined : 1000,
          strokeDashoffset: isVisible ? undefined : 1000,
        }}
      />
    </div>
  )
}
