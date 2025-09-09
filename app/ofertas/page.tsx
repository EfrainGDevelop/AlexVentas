import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Clock, Gem, Star, Zap } from "lucide-react"

const specialOffers = [
  {
    id: 1,
    title: "Oferta Flash - 50% OFF",
    description: "Descuento especial en paquetes premium",
    discount: "50%",
    originalPrice: 300,
    salePrice: 150,
    diamonds: 2180,
    bonus: 500,
    timeLeft: "2h 45m",
    popular: true,
  },
  {
    id: 2,
    title: "Pack de Fin de Semana",
    description: "Oferta exclusiva de fin de semana",
    discount: "30%",
    originalPrice: 150,
    salePrice: 105,
    diamonds: 1060,
    bonus: 200,
    timeLeft: "1d 12h",
    popular: false,
  },
  {
    id: 3,
    title: "Mega Bundle",
    description: "El mejor valor por tu dinero",
    discount: "40%",
    originalPrice: 750,
    salePrice: 450,
    diamonds: 5600,
    bonus: 1000,
    timeLeft: "3d 8h",
    popular: true,
  },
]

export default function OfertasPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="py-16">
        <div className="container px-4">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-foreground mb-4 text-balance">Ofertas Especiales</h1>
            <p className="text-lg text-muted-foreground text-pretty max-w-2xl mx-auto">
              No te pierdas nuestras ofertas limitadas con descuentos increíbles en paquetes de diamantes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {specialOffers.map((offer) => (
              <Card key={offer.id} className={`relative ${offer.popular ? "ring-2 ring-primary" : ""}`}>
                {offer.popular && (
                  <Badge className="absolute -top-2 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground">
                    <Star className="w-3 h-3 mr-1" />
                    Más Popular
                  </Badge>
                )}

                <CardHeader className="text-center">
                  <div className="mx-auto mb-4 h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
                    <Gem className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle className="text-xl font-bold">{offer.title}</CardTitle>
                  <CardDescription>{offer.description}</CardDescription>
                </CardHeader>

                <CardContent className="space-y-4">
                  <div className="text-center">
                    <Badge variant="destructive" className="text-lg px-3 py-1 mb-2">
                      {offer.discount} OFF
                    </Badge>
                    <div className="flex items-center justify-center gap-2 mb-2">
                      <span className="text-3xl font-bold text-foreground">${offer.salePrice}</span>
                      <span className="text-lg text-muted-foreground line-through">${offer.originalPrice}</span>
                    </div>
                  </div>

                  <div className="space-y-2 text-sm">
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Diamantes:</span>
                      <span className="font-medium">{offer.diamonds.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Bonus:</span>
                      <span className="font-medium text-primary">+{offer.bonus}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Tiempo restante:</span>
                      <div className="flex items-center text-destructive font-medium">
                        <Clock className="h-3 w-3 mr-1" />
                        {offer.timeLeft}
                      </div>
                    </div>
                  </div>

                  <Button className="w-full">
                    <Zap className="mr-2 h-4 w-4" />
                    Comprar Ahora
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
