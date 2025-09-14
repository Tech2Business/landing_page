"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Zap, Globe, TrendingUp } from "lucide-react"

export default function HeroSection() {
  const scrollToContact = () => {
    const element = document.getElementById("contacto")
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section id="inicio" className="pt-32 pb-20 bg-gradient-to-br from-primary to-primary/90 text-primary-foreground relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-40 h-40 border border-accent rounded-full animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-32 h-32 border border-accent rounded-full animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/4 w-24 h-24 border border-accent rounded-full animate-pulse delay-500"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-5xl mx-auto text-center">
          <div className="flex items-center justify-center mb-8">
            <Zap className="w-12 h-12 text-accent mr-4" />
            <span className="text-accent font-gotham text-xl">El Futuro es Ahora</span>
          </div>

          <h1 className="text-4xl md:text-6xl font-gotham-bold mb-8 leading-tight">
            Conectamos la experiencia corporativa con el poder de la{" "}
            <span className="text-accent">inteligencia artificial</span> para guiar a tu empresa hacia el futuro
          </h1>

          <p className="text-xl md:text-2xl mb-12 text-primary-foreground/90 max-w-4xl mx-auto leading-relaxed">
            No solo implementamos tecnología, creamos transformaciones que perduran. Cada solución está diseñada para
            generar impacto real en tu organización.
          </p>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="text-center">
              <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Globe className="w-8 h-8 text-accent" />
              </div>
              <h3 className="text-xl font-gotham-bold mb-2">Alcance Regional</h3>
              <p className="text-primary-foreground/80">Especializados en el mercado latinoamericano</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-8 h-8 text-accent" />
              </div>
              <h3 className="text-xl font-gotham-bold mb-2">Resultados Medibles</h3>
              <p className="text-primary-foreground/80">ROI comprobado en cada implementación</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="w-8 h-8 text-accent" />
              </div>
              <h3 className="text-xl font-gotham-bold mb-2">Innovación Continua</h3>
              <p className="text-primary-foreground/80">Tecnología de vanguardia adaptada a tu negocio</p>
            </div>
          </div>

          <Button
            onClick={scrollToContact}
            size="lg"
            className="bg-accent text-accent-foreground hover:bg-accent/90 font-gotham text-xl px-12 py-6 group"
          >
            Comienza tu transformación
            <ArrowRight className="ml-3 w-6 h-6 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </div>
    </section>
  )
}
