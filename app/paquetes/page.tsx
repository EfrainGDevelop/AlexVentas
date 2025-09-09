import { Header } from "@/components/header"
import { ProductGrid } from "@/components/product-grid"
import { Footer } from "@/components/footer"

export default function PaquetesPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="py-16">
        <div className="container px-4">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-foreground mb-4 text-balance">Todos los Paquetes de Diamantes</h1>
            <p className="text-lg text-muted-foreground text-pretty max-w-2xl mx-auto">
              Explora nuestra colección completa de paquetes de diamantes para Free Fire con los mejores precios del
              mercado.
            </p>
          </div>
          <ProductGrid />
        </div>
      </main>
      <Footer />
    </div>
  )
}
