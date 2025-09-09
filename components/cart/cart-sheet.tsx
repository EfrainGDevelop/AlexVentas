"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Separator } from "@/components/ui/separator"
import { ShoppingCart, Trash2, Gem } from "lucide-react"
import { useCartStore } from "@/lib/cart-store"
import { CartItem } from "./cart-item"

export function CartSheet() {
  const { items, isOpen, setIsOpen, getTotalItems, getTotalPrice, clearCart } = useCartStore()

  const totalItems = getTotalItems()
  const totalPrice = getTotalPrice()

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="sm" className="relative">
          <ShoppingCart className="h-5 w-5" />
          {totalItems > 0 && (
            <Badge className="absolute -top-2 -right-2 h-5 w-5 rounded-full p-0 text-xs bg-primary text-primary-foreground border-2 border-background">
              {totalItems}
            </Badge>
          )}
        </Button>
      </SheetTrigger>
      <SheetContent className="flex w-full flex-col pr-0 sm:max-w-lg">
        <SheetHeader className="space-y-2.5 pr-6">
          <SheetTitle className="flex items-center">
            <ShoppingCart className="mr-2 h-5 w-5" />
            Carrito de Compras
          </SheetTitle>
          <SheetDescription>
            {totalItems > 0
              ? `${totalItems} producto${totalItems > 1 ? "s" : ""} en tu carrito`
              : "Tu carrito está vacío"}
          </SheetDescription>
        </SheetHeader>

        {items.length > 0 ? (
          <>
            <div className="flex-1 overflow-auto pr-6">
              <div className="space-y-4">
                {items.map((item) => (
                  <CartItem key={item.id} item={item} />
                ))}
              </div>
            </div>

            <div className="space-y-4 pr-6">
              <Separator />

              {/* Summary */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span>${totalPrice}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Entrega</span>
                  <span className="text-green-600">Gratis</span>
                </div>
                <Separator />
                <div className="flex items-center justify-between font-medium">
                  <span>Total</span>
                  <span>${totalPrice}</span>
                </div>
              </div>

              {/* Actions */}
              <div className="space-y-2">
                <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90" size="lg">
                  <Gem className="mr-2 h-4 w-4" />
                  Proceder al Pago
                </Button>
                <Button
                  variant="outline"
                  className="w-full bg-background border-border text-foreground hover:bg-accent"
                  onClick={clearCart}
                >
                  <Trash2 className="mr-2 h-4 w-4" />
                  Vaciar Carrito
                </Button>
              </div>
            </div>
          </>
        ) : (
          <div className="flex flex-1 flex-col items-center justify-center space-y-4 pr-6">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-muted">
              <ShoppingCart className="h-10 w-10 text-muted-foreground" />
            </div>
            <div className="text-center">
              <h3 className="font-semibold">Tu carrito está vacío</h3>
              <p className="text-sm text-muted-foreground">Agrega algunos paquetes de diamantes para comenzar</p>
            </div>
            <Button onClick={() => setIsOpen(false)} className="bg-primary text-primary-foreground hover:bg-primary/90">
              Continuar Comprando
            </Button>
          </div>
        )}
      </SheetContent>
    </Sheet>
  )
}
