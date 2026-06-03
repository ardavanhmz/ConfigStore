"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { ShoppingCart, Check } from "lucide-react"
import { useCart } from "@/hooks/use-cart"
import { useToast } from "@/hooks/use-toast"
import type { CartItem } from "@/lib/cart"

interface AddToCartButtonProps {
  config: Omit<CartItem, "quantity">
  quantity?: number
  variant?: "default" | "outline" | "secondary"
  size?: "default" | "sm" | "lg"
  className?: string
}

export function AddToCartButton({
  config,
  quantity = 1,
  variant = "default",
  size = "default",
  className,
}: AddToCartButtonProps) {
  const { addItem } = useCart()
  const { toast } = useToast()
  const [isAdded, setIsAdded] = useState(false)

  const handleAddToCart = () => {
    addItem(config, quantity)
    setIsAdded(true)

    toast({
      title: "به سبد خرید اضافه شد",
      description: `${config.name} با موفقیت به سبد خرید اضافه شد`,
    })

    // Reset the button state after 2 seconds
    setTimeout(() => {
      setIsAdded(false)
    }, 2000)
  }

  return (
    <Button onClick={handleAddToCart} variant={variant} size={size} className={className} disabled={isAdded}>
      {isAdded ? (
        <>
          <Check className="h-4 w-4 ml-2" />
          اضافه شد
        </>
      ) : (
        <>
          <ShoppingCart className="h-4 w-4 ml-2" />
          افزودن به سبد
        </>
      )}
    </Button>
  )
}
