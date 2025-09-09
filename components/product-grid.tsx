"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Gem, ShoppingCart, Star, Zap } from "lucide-react"
import { useCartStore } from "@/lib/cart-store"

// Mock data for diamond packages
const diamondPackages = [
  {
    id: 1,
    name: "100 Diamantes",
    price: 15,
    originalPrice: 20,
    diamonds: 100,
    bonus: 0,
    popular: false,
    image: "/free-fire-diamonds-package-100.png",
  },
  {
    id: 2,
    name: "310 Diamantes",
    price: 45,
    originalPrice: 60,
    diamonds: 310,
    bonus: 31,
    popular: true,
    image: "/free-fire-diamonds-package-310.png",
  },
  {
    id: 3,
    name: "520 Diamantes",
    price: 75,
    originalPrice: 100,
    diamonds: 520,
    bonus: 52,
    popular: false,
    image: "/free-fire-diamonds-package-520.png",
  },
  {
    id: 4,
    name: "1060 Diamantes",
    price: 150,
    originalPrice: 200,
    diamonds: 1060,
    bonus: 106,
    popular: false,
    image: "/free-fire-diamonds-package-1060.png",
  },
  {
    id: 5,
    name: "2180 Diamantes",
    price: 300,
    originalPrice: 400,
    diamonds: 2180,
    bonus: 218,
    popular: true,
    image: "/free-fire-diamonds-package-2180.png",
  },
  {
    id: 6,
    name: "5600 Diamantes",
    price: 750,
    originalPrice: 1000,
    diamonds: 5600,
    bonus: 560,
    popular: false,
    image: "/free-fire-diamonds-package-5600.png",
  },
]

export function ProductGrid() {
  const [selectedPackage, setSelectedPackage] = useState<number | null>(null)
  const { addItem, setIsOpen } = useCartStore()

  const handleAddToCart = (pkg: (typeof diamondPackages)[0]) => {
    setSelectedPackage(pkg.id)
    addItem({
      id: pkg.id,
      name: pkg.name,
      price: pkg.price,
      originalPrice: pkg.originalPrice,
      diamonds: pkg.diamonds,
      bonus: pkg.bonus,
      image: pkg.image,
    })

    // Show feedback and open cart
    setTimeout(() => {
      setSelectedPackage(null)
      setIsOpen(true)
    }, 1000)
  }

  return (
    <section className="py-16 bg-background">
      <div className="container px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4 text-balance">Paquetes de Diamantes</h2>
          <p className="text-lg text-muted-foreground text-pretty max-w-2xl mx-auto">
            Elige el paquete perfecto para ti. Todos incluyen diamantes bonus y entrega instantánea.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {diamondPackages.map((pkg) => (
            <Card
              key={pkg.id}
              className={`relative transition-all duration-300 hover:shadow-lg ${pkg.popular ? "ring-2 ring-primary" : ""}`}
            >
              {pkg.popular && (
                <Badge className="absolute -top-2 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground">
                  <Star className="w-3 h-3 mr-1" />
                  Más Popular
                </Badge>
              )}

              <CardHeader className="text-center pb-4">
                <div className="mx-auto mb-4 h-24 w-24 rounded-full bg-primary/10 flex items-center justify-center">
                  <img src={pkg.image || "/placeholder.svg"} alt={pkg.name} className="h-16 w-16 object-contain" />
                </div>
                <CardTitle className="text-xl font-bold text-foreground">{pkg.name}</CardTitle>
                <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                  <Gem className="h-4 w-4 text-primary" />
                  {pkg.diamonds.toLocaleString()} diamantes
                  {pkg.bonus > 0 && (
                    <Badge variant="secondary" className="text-xs">
                      +{pkg.bonus} bonus
                    </Badge>
                  )}
                </div>
              </CardHeader>

              <CardContent className="text-center pb-4">
                <div className="mb-4">
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <span className="text-3xl font-bold text-foreground">${pkg.price}</span>
                    {pkg.originalPrice > pkg.price && (
                      <span className="text-lg text-muted-foreground line-through">${pkg.originalPrice}</span>
                    )}
                  </div>
                  {pkg.originalPrice > pkg.price && (
                    <Badge variant="destructive" className="text-xs">
                      {Math.round(((pkg.originalPrice - pkg.price) / pkg.originalPrice) * 100)}% OFF
                    </Badge>
                  )}
                </div>

                <div className="space-y-2 text-sm text-muted-foreground">
                  <div className="flex items-center justify-center gap-2">
                    <Zap className="h-4 w-4 text-primary" />
                    Entrega instantánea
                  </div>
                </div>
              </CardContent>

              <CardFooter>
                <Button className="w-full" onClick={() => handleAddToCart(pkg)} disabled={selectedPackage === pkg.id}>
                  {selectedPackage === pkg.id ? (
                    <>
                      <Zap className="mr-2 h-4 w-4 animate-spin" />
                      Agregando...
                    </>
                  ) : (
                    <>
                      <ShoppingCart className="mr-2 h-4 w-4" />
                      Agregar al Carrito
                    </>
                  )}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-sm text-muted-foreground mb-4">¿Necesitas ayuda? Nuestro soporte está disponible 24/7</p>
          <Button variant="outline">Contactar Soporte</Button>
        </div>
      </div>
    </section>
  )
}
