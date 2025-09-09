"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Plus, Minus, Trash2, Gem } from "lucide-react"
import { useCartStore, type CartItem as CartItemType } from "@/lib/cart-store"

interface CartItemProps {
  item: CartItemType
}

export function CartItem({ item }: CartItemProps) {
  const { updateQuantity, removeItem } = useCartStore()

  return (
    <div className="flex items-center space-x-4 py-4">
      <div className="flex h-16 w-16 items-center justify-center rounded-lg bg-primary/10">
        <img src={item.image || "/placeholder.svg"} alt={item.name} className="h-12 w-12 object-contain" />
      </div>

      <div className="flex-1 space-y-1">
        <h3 className="font-medium text-foreground">{item.name}</h3>
        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
          <Gem className="h-3 w-3 text-primary" />
          <span>{item.diamonds.toLocaleString()} diamantes</span>
          {item.bonus > 0 && (
            <Badge variant="secondary" className="text-xs">
              +{item.bonus} bonus
            </Badge>
          )}
        </div>
        <div className="flex items-center space-x-2">
          <span className="font-medium">${item.price}</span>
          {item.originalPrice && item.originalPrice > item.price && (
            <span className="text-sm text-muted-foreground line-through">${item.originalPrice}</span>
          )}
        </div>
      </div>

      <div className="flex items-center space-x-2">
        <Button
          variant="outline"
          size="icon"
          className="h-8 w-8 bg-transparent"
          onClick={() => updateQuantity(item.id, item.quantity - 1)}
        >
          <Minus className="h-3 w-3" />
        </Button>
        <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
        <Button
          variant="outline"
          size="icon"
          className="h-8 w-8 bg-transparent"
          onClick={() => updateQuantity(item.id, item.quantity + 1)}
        >
          <Plus className="h-3 w-3" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8 text-destructive hover:text-destructive"
          onClick={() => removeItem(item.id)}
        >
          <Trash2 className="h-3 w-3" />
        </Button>
      </div>
    </div>
  )
}
