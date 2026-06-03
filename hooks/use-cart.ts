"use client"

import { useState, useEffect } from "react"
import { cartManager, type Cart, type CartItem } from "@/lib/cart"

export function useCart() {
  const [cart, setCart] = useState<Cart>({ items: [], total: 0, itemCount: 0 })

  useEffect(() => {
    // Initialize cart
    setCart(cartManager.getCart())

    // Subscribe to cart changes
    const unsubscribe = cartManager.subscribe(setCart)

    return unsubscribe
  }, [])

  const addItem = (item: Omit<CartItem, "quantity">, quantity = 1) => {
    cartManager.addItem(item, quantity)
  }

  const removeItem = (id: number) => {
    cartManager.removeItem(id)
  }

  const updateQuantity = (id: number, quantity: number) => {
    cartManager.updateQuantity(id, quantity)
  }

  const clearCart = () => {
    cartManager.clearCart()
  }

  return {
    cart,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
  }
}
