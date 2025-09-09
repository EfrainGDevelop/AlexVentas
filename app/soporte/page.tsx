import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { MessageCircle, Mail, Phone, Clock, HelpCircle, Shield, Zap } from "lucide-react"

const faqItems = [
  {
    question: "¿Cuánto tiempo tarda la entrega de diamantes?",
    answer:
      "La entrega es instantánea. Los diamantes se acreditan en tu cuenta de Free Fire en menos de 5 minutos después del pago exitoso.",
  },
  {
    question: "¿Qué métodos de pago aceptan?",
    answer:
      "Aceptamos tarjetas de crédito/débito, PayPal, transferencias bancarias y criptomonedas. Todos los pagos son 100% seguros.",
  },
  {
    question: "¿Puedo obtener un reembolso?",
    answer:
      "Los reembolsos se procesan solo en casos excepcionales donde no se pudo completar la entrega. Contacta a soporte para más información.",
  },
  {
    question: "¿Es seguro comprar aquí?",
    answer:
      "Sí, somos un proveedor oficial autorizado. Todas las transacciones están protegidas y los diamantes son 100% legítimos.",
  },
]

export default function SoportePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="py-16">
        <div className="container px-4">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-foreground mb-4 text-balance">Centro de Soporte</h1>
            <p className="text-lg text-muted-foreground text-pretty max-w-2xl mx-auto">
              Estamos aquí para ayudarte. Encuentra respuestas rápidas o contáctanos directamente.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {/* Contact Form */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <MessageCircle className="mr-2 h-5 w-5" />
                  Contactar Soporte
                </CardTitle>
                <CardDescription>Envíanos un mensaje y te responderemos lo antes posible</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Nombre</Label>
                    <Input id="name" placeholder="Tu nombre completo" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" placeholder="tu@email.com" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="subject">Asunto</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecciona un tema" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="delivery">Problema con entrega</SelectItem>
                      <SelectItem value="payment">Problema de pago</SelectItem>
                      <SelectItem value="account">Problema de cuenta</SelectItem>
                      <SelectItem value="refund">Solicitud de reembolso</SelectItem>
                      <SelectItem value="other">Otro</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message">Mensaje</Label>
                  <Textarea id="message" placeholder="Describe tu problema o pregunta en detalle..." rows={4} />
                </div>
                <Button className="w-full">
                  <Mail className="mr-2 h-4 w-4" />
                  Enviar Mensaje
                </Button>
              </CardContent>
            </Card>

            {/* Contact Info & FAQ */}
            <div className="space-y-6">
              {/* Contact Methods */}
              <Card>
                <CardHeader>
                  <CardTitle>Otras Formas de Contacto</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                      <MessageCircle className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">Chat en Vivo</p>
                      <p className="text-sm text-muted-foreground">Disponible 24/7</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                      <Mail className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">soporte@ffdiamonds.com</p>
                      <p className="text-sm text-muted-foreground">Respuesta en 2-4 horas</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                      <Phone className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">+1 (555) 123-4567</p>
                      <p className="text-sm text-muted-foreground">Lun-Dom 9AM-11PM</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Service Features */}
              <Card>
                <CardHeader>
                  <CardTitle>Nuestro Compromiso</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <Clock className="h-5 w-5 text-primary" />
                    <div>
                      <p className="font-medium">Soporte 24/7</p>
                      <p className="text-sm text-muted-foreground">Siempre disponibles para ayudarte</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Zap className="h-5 w-5 text-primary" />
                    <div>
                      <p className="font-medium">Respuesta Rápida</p>
                      <p className="text-sm text-muted-foreground">Tiempo promedio: 15 minutos</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Shield className="h-5 w-5 text-primary" />
                    <div>
                      <p className="font-medium">100% Seguro</p>
                      <p className="text-sm text-muted-foreground">Transacciones protegidas</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* FAQ Section */}
          <div className="mt-16">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-4">Preguntas Frecuentes</h2>
              <p className="text-muted-foreground">Encuentra respuestas rápidas a las preguntas más comunes</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {faqItems.map((item, index) => (
                <Card key={index}>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-start">
                      <HelpCircle className="mr-2 h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                      {item.question}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{item.answer}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
