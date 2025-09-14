import { Card, CardContent } from "@/components/ui/card"
import { MessageSquare, TrendingUp, Cog, Shield, Sparkles } from "lucide-react"

export default function ServicesSection() {
  const services = [
    {
      icon: MessageSquare,
      title: "Procesamiento de Lenguaje Natural",
      description:
        "Análisis inteligente de texto y conversaciones para automatizar atención al cliente y extraer insights valiosos.",
      useCase: {
        title: "Caso de uso:",
        description: "Una empresa de retail recibe miles de comentarios de clientes en encuestas, correos y redes sociales. Con NLP se puede:",
        points: [
          "Analizar automáticamente el sentimiento (positivo/negativo/neutro).",
          "Detectar temas recurrentes (precios, calidad, tiempos de entrega).",
          "Resumir grandes volúmenes de texto en insights accionables."
        ],
        value: "Valor agregado: Reduce el tiempo de análisis manual y permite priorizar mejoras en la experiencia del cliente en tiempo real."
      }
    },
    {
      icon: TrendingUp,
      title: "Análisis Predictivo",
      description:
        "Modelos avanzados que predicen tendencias del mercado y comportamiento del cliente para decisiones estratégicas.",
      useCase: {
        title: "Caso de uso:",
        description: "Un banco utiliza modelos predictivos para calcular la probabilidad de que un cliente cancele su tarjeta de crédito en los próximos 3 meses. El modelo se basa en patrones de uso, pagos atrasados y consultas al call center.",
        points: [],
        value: "Valor agregado: Permite diseñar campañas preventivas y personalizadas (ej. ofrecer beneficios adicionales) para retener clientes antes de que abandonen."
      }
    },
    {
      icon: Cog,
      title: "Automatización Inteligente",
      description:
        "Optimización de procesos empresariales mediante IA para reducir costos y aumentar la eficiencia operativa.",
      useCase: {
        title: "Caso de uso:",
        description: "Una aseguradora procesa reclamaciones de siniestros. Un sistema de automatización inteligente puede:",
        points: [
          "Leer documentos enviados por el cliente (facturas, fotos).",
          "Validar información contra bases internas.",
          "Aprobar automáticamente reclamos de bajo monto y enviar a revisión humana solo los casos complejos."
        ],
        value: "Valor agregado: Ahorro de costos operativos, reducción de errores y tiempos de respuesta mucho más rápidos para el cliente."
      }
    },
    {
      icon: Shield,
      title: "Gobernanza de IA",
      description:
        "Implementación ética y responsable de IA con marcos de gobierno corporativo sólidos y transparentes.",
      useCase: {
        title: "Caso de uso:",
        description: "Una empresa de salud desarrolla modelos de IA para diagnóstico. Con un marco de gobernanza de IA puede:",
        points: [
          "Garantizar trazabilidad (saber qué datos entrenaron al modelo).",
          "Monitorear sesgos y precisión de forma continua.",
          "Cumplir con normativas regulatorias y auditorías."
        ],
        value: "Valor agregado: Seguridad, confianza y cumplimiento normativo, lo cual es fundamental en industrias reguladas."
      }
    },
    {
      icon: Sparkles,
      title: "Soluciones de IA Personalizadas",
      description:
        "Desarrollo de soluciones únicas adaptadas a las necesidades específicas de tu industria y organización.",
      useCase: {
        title: "Caso de uso:",
        description: "Una cadena hotelera quiere diferenciarse con un asistente de reservas inteligente que combine datos internos (ocupación, precios) con datos externos (clima, eventos locales). El sistema recomienda la mejor oferta en tiempo real al cliente.",
        points: [],
        value: "Valor agregado: Mayor conversión en ventas, experiencia personalizada y optimización de ingresos con precios dinámicos."
      }
    },
  ]

  return (
    <section id="servicios" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-gotham-bold text-foreground mb-6">Nuestros Servicios</h2>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Soluciones de IA a medida que transforman la manera en que tu empresa opera y compite en el mercado
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {services.map((service, index) => (
            <div key={index} className="relative group">
              <Card className="border-border hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group-hover:shadow-2xl">
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-accent/20 transition-colors">
                    <service.icon className="w-8 h-8 text-accent" />
                  </div>
                  <h3 className="text-xl font-gotham-bold text-foreground mb-4">{service.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{service.description}</p>
                </CardContent>
              </Card>
              
              {/* Hover Overlay with Use Case */}
              <div className="absolute inset-0 bg-background/95 backdrop-blur-sm rounded-lg p-6 opacity-0 group-hover:opacity-100 transition-all duration-300 z-10 shadow-2xl border border-accent/20">
                <div className="h-full overflow-y-auto">
                  <h4 className="text-lg font-gotham-bold text-accent mb-3">{service.useCase.title}</h4>
                  <p className="text-sm text-foreground mb-4 leading-relaxed">{service.useCase.description}</p>
                  
                  {service.useCase.points.length > 0 && (
                    <ul className="text-sm text-foreground mb-4 space-y-2">
                      {service.useCase.points.map((point, pointIndex) => (
                        <li key={pointIndex} className="flex items-start">
                          <span className="text-accent mr-2">•</span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  
                  <div className="mt-4 p-3 bg-accent/10 rounded-lg">
                    <p className="text-sm font-gotham-bold text-accent">{service.useCase.value}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
