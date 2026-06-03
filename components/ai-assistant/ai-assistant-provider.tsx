"use client"

import type React from "react"

import { useState, createContext, useContext } from "react"
import { ChatWidget } from "./chat-widget"
import { FloatingButton } from "./floating-button"

interface AIAssistantContextType {
  isOpen: boolean
  toggle: () => void
  open: () => void
  close: () => void
}

const AIAssistantContext = createContext<AIAssistantContextType | undefined>(undefined)

export function useAIAssistant() {
  const context = useContext(AIAssistantContext)
  if (!context) {
    throw new Error("useAIAssistant must be used within AIAssistantProvider")
  }
  return context
}

interface AIAssistantProviderProps {
  children: React.ReactNode
}

export function AIAssistantProvider({ children }: AIAssistantProviderProps) {
  const [isOpen, setIsOpen] = useState(false)

  const toggle = () => setIsOpen(!isOpen)
  const open = () => setIsOpen(true)
  const close = () => setIsOpen(false)

  return (
    <AIAssistantContext.Provider value={{ isOpen, toggle, open, close }}>
      {children}
      <FloatingButton onClick={toggle} hasUnread={false} />
      <ChatWidget isOpen={isOpen} onToggle={toggle} />
    </AIAssistantContext.Provider>
  )
}
