"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Menu, X, User, Shield } from "lucide-react"
import { CartSheet } from "@/components/cart/cart-sheet"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/98 backdrop-blur supports-[backdrop-filter]:bg-background/95">
      <div className="container flex h-16 items-center justify-between px-4">
        {/* Logo */}
        <Link href="/" className="flex items-center space-x-2">
          <img src="/alex-ventas-ff-logo.png" alt="ALEX VENTAS FF Logo" className="h-10 w-10 rounded-lg object-cover" />
          <span className="text-xl font-bold text-foreground">ALEX VENTAS FF</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-6">
          <Link href="/" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
            Tienda
          </Link>
          <Link
            href="/paquetes"
            className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
          >
            Paquetes
          </Link>
          <Link
            href="/ofertas"
            className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
          >
            Ofertas
          </Link>
          <Link
            href="/soporte"
            className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
          >
            Soporte
          </Link>
        </nav>

        {/* Actions */}
        <div className="flex items-center space-x-4">
          <CartSheet />

          <Link href="/admin">
            <Button variant="outline" size="sm" className="hidden sm:flex bg-background border-border">
              <Shield className="h-4 w-4 mr-2" />
              Admin
            </Button>
          </Link>

          <Link href="/login">
            <Button
              variant="default"
              size="sm"
              className="hidden sm:flex bg-primary text-primary-foreground hover:bg-primary/90"
            >
              <User className="h-4 w-4 mr-2" />
              Iniciar Sesión
            </Button>
          </Link>

          {/* Mobile menu button */}
          <Button variant="ghost" size="sm" className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden border-t bg-background">
          <nav className="container px-4 py-4 space-y-4">
            <Link href="/" className="block text-sm font-medium text-foreground">
              Tienda
            </Link>
            <Link href="/paquetes" className="block text-sm font-medium text-muted-foreground">
              Paquetes
            </Link>
            <Link href="/ofertas" className="block text-sm font-medium text-muted-foreground">
              Ofertas
            </Link>
            <Link href="/soporte" className="block text-sm font-medium text-muted-foreground">
              Soporte
            </Link>
            <div className="pt-4 space-y-2">
              <Link href="/admin">
                <Button variant="outline" size="sm" className="w-full justify-start bg-background border-border">
                  <Shield className="h-4 w-4 mr-2" />
                  Admin
                </Button>
              </Link>
              <Link href="/login">
                <Button variant="default" size="sm" className="w-full justify-start bg-primary text-primary-foreground">
                  <User className="h-4 w-4 mr-2" />
                  Iniciar Sesión
                </Button>
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
