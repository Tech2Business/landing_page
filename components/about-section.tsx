import { Card, CardContent } from "@/components/ui/card"
import { Target, Eye, Heart, Shield, Users, Award } from "lucide-react"

export default function AboutSection() {
  return (
    <section id="sobre-nosotros" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-gotham-bold text-foreground mb-6">Sobre Nosotros</h2>
          <p className="text-xl text-muted-foreground leading-relaxed">
          La tecnología está en constante evolución, y nosotros estamos aquí para ser tu guía.
          Ayudamos a las empresas latinoamericanas a transformar sus operaciones con inteligencia artificial a la medida,
          preparándolas para el futuro y asegurando que su crecimiento sea inteligente, seguro y sostenible.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <Card className="border-border hover:shadow-lg transition-shadow">
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Target className="w-8 h-8 text-accent" />
              </div>
              <h3 className="text-2xl font-gotham-bold text-foreground mb-4">Misión</h3>
              <p className="text-muted-foreground leading-relaxed">
                Empoderar a empresas latinoamericanas con inteligencia artificial creando soluciones a medida para
                optimizar sus procesos y generar una ventaja competitiva duradera.
              </p>
            </CardContent>
          </Card>

          <Card className="border-border hover:shadow-lg transition-shadow">
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Eye className="w-8 h-8 text-accent" />
              </div>
              <h3 className="text-2xl font-gotham-bold text-foreground mb-4">Visión</h3>
              <p className="text-muted-foreground leading-relaxed">
                Ser líder de la transformación empresarial con IA en Latinoamérica, siendo el socio de confianza que
                guíe a las organizaciones hacia un futuro más inteligente y rentable.
              </p>
            </CardContent>
          </Card>

          <Card className="border-border hover:shadow-lg transition-shadow">
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Heart className="w-8 h-8 text-accent" />
              </div>
              <h3 className="text-2xl font-gotham-bold text-foreground mb-4">Valores</h3>
              <p className="text-muted-foreground leading-relaxed">
                Ética, Integridad, Gobierno Corporativo sólido, Experiencia y Profesionalismo guían cada una de nuestras
                decisiones.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Founders Section */}
        <div className="max-w-6xl mx-auto">
          <h3 className="text-3xl font-gotham-bold text-center text-foreground mb-12">Nuestros Fundadores</h3>
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="border-border hover:shadow-lg transition-shadow">
              <CardContent className="p-8">
                <div className="flex items-center mb-6">
                  <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mr-4">
                    <Users className="w-8 h-8 text-accent" />
                  </div>
                  <div>
                    <h4 className="text-xl font-gotham-bold text-foreground">Dennis Mendoza</h4>
                    <p className="text-accent font-medium">Director Ejecutivo</p>
                  </div>
                </div>
                <div className="space-y-3 text-muted-foreground">
                  <p className="flex items-center">
                    <Shield className="w-4 h-4 text-accent mr-2" />
                    Licenciatura en Sistemas de Información de Gestión
                  </p>
                  <p className="flex items-center">
                    <Award className="w-4 h-4 text-accent mr-2" />
                    Maestría en Administracion de Negocios con especialidad en Comercio Digital + Maestría en IA (en proceso)
                  </p>
                  <p className="leading-relaxed">
                  +20 años de experiencia impulsando la
                  Transformación Digital en la intersección de productos bancarios y tecnología de vanguardia. Como experto híbrido, tiene un dominio en liderazgo
                  de productos bancarios, innovación tecnológica y transformación de negocios, construyendo entornos de alta confianza donde la innovación florece.
                  Maestría en Administración de Negocios con especializacion en Comercio Digital y ademas, Maestria en Inteligencia Artificial fusiono la
                  estrategia de negocios con la tecnología de punta para generar valor y crecimiento sostenible.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border hover:shadow-lg transition-shadow">
              <CardContent className="p-8">
                <div className="flex items-center mb-6">
                  <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mr-4">
                    <Users className="w-8 h-8 text-accent" />
                  </div>
                  <div>
                    <h4 className="text-xl font-gotham-bold text-foreground">Gustavo Mejia</h4>
                    <p className="text-accent font-medium">Director de Operaciones</p>
                  </div>
                </div>
                <div className="space-y-3 text-muted-foreground">
                  <p className="flex items-center">
                    <Shield className="w-4 h-4 text-accent mr-2" />
                    Licenciatura en Administracion de Empresas
                  </p>
                  <p className="flex items-center">
                    <Award className="w-4 h-4 text-accent mr-2" />
                    Maestría en Innovación y Tecnología Financiera
                  </p>
                  <p className="leading-relaxed">
                  +8 años de experiencia internacionalen el sector de servicios financieros, abarcando áreas clave como operaciones, asesoramiento de activos y mercados de capitales. 
                  Con un enfoque en fintech y digitalización de procesos, ha liderado la implementación de tecnologías emergentes para transformar modelos de negocio y optimizar la eficiencia operativa.
                  Licenciada en Administración de Empresas y con una Maestría en Innovación y Tecnología Financiera, combina una sólida formación en gestión empresarial 
                  con visión estratégica en la adopción de soluciones tecnológicas, impulsando la innovación y el crecimiento sostenible en entornos financieros en constante evolución.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
