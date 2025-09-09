import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Home, Search } from "lucide-react"

export default function NotFound() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="text-center space-y-6 max-w-md mx-auto px-4">
        <div className="space-y-2">
          <h1 className="text-6xl font-bold text-primary">404</h1>
          <h2 className="text-2xl font-semibold text-foreground">Página no encontrada</h2>
          <p className="text-muted-foreground">Lo sentimos, la página que buscas no existe o ha sido movida.</p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/">
            <Button>
              <Home className="mr-2 h-4 w-4" />
              Ir al Inicio
            </Button>
          </Link>
          <Link href="/paquetes">
            <Button variant="outline">
              <Search className="mr-2 h-4 w-4" />
              Ver Paquetes
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
