import { Button } from "@/components/ui/button"
import { Gem, Zap, Shield, Star } from "lucide-react"

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-background to-accent/5 py-20">
      <div className="container px-4">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-8 flex justify-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/20 ring-8 ring-primary/10">
              <Gem className="h-10 w-10 text-primary" />
            </div>
          </div>

          <h1 className="mb-6 text-4xl font-bold tracking-tight text-foreground sm:text-6xl text-balance">
            Diamantes para <span className="text-primary-foreground bg-primary px-2 py-1 rounded-lg">Free Fire</span>
          </h1>

          <p className="mb-8 text-xl text-muted-foreground text-pretty max-w-2xl mx-auto">
            Obtén diamantes de forma rápida y segura. Los mejores precios del mercado con entrega instantánea.
          </p>

          <div className="mb-12 flex flex-wrap justify-center gap-4">
            <Button size="lg" className="text-lg px-8 bg-primary text-primary-foreground hover:bg-primary/90">
              <Zap className="mr-2 h-5 w-5" />
              Comprar Ahora
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="text-lg px-8 bg-background border-border text-foreground hover:bg-accent"
            >
              Ver Paquetes
            </Button>
          </div>

          {/* Features */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            <div className="flex flex-col items-center text-center">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <Zap className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mb-2 font-semibold text-foreground">Entrega Instantánea</h3>
              <p className="text-sm text-muted-foreground">Recibe tus diamantes en menos de 5 minutos</p>
            </div>

            <div className="flex flex-col items-center text-center">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <Shield className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mb-2 font-semibold text-foreground">100% Seguro</h3>
              <p className="text-sm text-muted-foreground">Transacciones protegidas y verificadas</p>
            </div>

            <div className="flex flex-col items-center text-center">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <Star className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mb-2 font-semibold text-foreground">Mejor Precio</h3>
              <p className="text-sm text-muted-foreground">Los precios más competitivos del mercado</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
