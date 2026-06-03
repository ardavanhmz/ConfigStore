"use client"

export interface CartItem {
  id: number
  name: string
  price: number
  quantity: number
  country: string
  protocol: string
  speed: string
  users: number
  description: string
}

export interface Cart {
  items: CartItem[]
  total: number
  itemCount: number
}

class CartManager {
  private static instance: CartManager
  private cart: Cart = { items: [], total: 0, itemCount: 0 }
  private listeners: Array<(cart: Cart) => void> = []

  static getInstance(): CartManager {
    if (!CartManager.instance) {
      CartManager.instance = new CartManager()
    }
    return CartManager.instance
  }

  constructor() {
    if (typeof window !== "undefined") {
      this.loadFromStorage()
    }
  }

  private loadFromStorage() {
    try {
      const stored = localStorage.getItem("v2ray-cart")
      if (stored) {
        this.cart = JSON.parse(stored)
        this.calculateTotals()
      }
    } catch (error) {
      console.error("Error loading cart from storage:", error)
    }
  }

  private saveToStorage() {
    try {
      localStorage.setItem("v2ray-cart", JSON.stringify(this.cart))
    } catch (error) {
      console.error("Error saving cart to storage:", error)
    }
  }

  private calculateTotals() {
    this.cart.total = this.cart.items.reduce((sum, item) => sum + item.price * item.quantity, 0)
    this.cart.itemCount = this.cart.items.reduce((sum, item) => sum + item.quantity, 0)
  }

  private notifyListeners() {
    this.listeners.forEach((listener) => listener(this.cart))
  }

  subscribe(listener: (cart: Cart) => void) {
    this.listeners.push(listener)
    return () => {
      this.listeners = this.listeners.filter((l) => l !== listener)
    }
  }

  addItem(item: Omit<CartItem, "quantity">, quantity = 1) {
    const existingItem = this.cart.items.find((cartItem) => cartItem.id === item.id)

    if (existingItem) {
      existingItem.quantity += quantity
    } else {
      this.cart.items.push({ ...item, quantity })
    }

    this.calculateTotals()
    this.saveToStorage()
    this.notifyListeners()
  }

  removeItem(id: number) {
    this.cart.items = this.cart.items.filter((item) => item.id !== id)
    this.calculateTotals()
    this.saveToStorage()
    this.notifyListeners()
  }

  updateQuantity(id: number, quantity: number) {
    if (quantity <= 0) {
      this.removeItem(id)
      return
    }

    const item = this.cart.items.find((item) => item.id === id)
    if (item) {
      item.quantity = quantity
      this.calculateTotals()
      this.saveToStorage()
      this.notifyListeners()
    }
  }

  clearCart() {
    this.cart = { items: [], total: 0, itemCount: 0 }
    this.saveToStorage()
    this.notifyListeners()
  }

  getCart(): Cart {
    return { ...this.cart }
  }
}

export const cartManager = CartManager.getInstance()
