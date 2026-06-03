"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { useAIAssistant } from "@/components/ai-assistant/ai-assistant-provider"
import { MessageCircle } from "lucide-react"

interface AIAssistantButtonProps {
  variant?: "default" | "destructive" | "outline" | "secondary" | "ghost" | "link"
  size?: "default" | "sm" | "lg" | "icon"
  className?: string
  children?: React.ReactNode
}

export function AIAssistantButton({
  variant = "default",
  size = "default",
  className,
  children = "Open AI Assistant",
}: AIAssistantButtonProps) {
  const { open } = useAIAssistant()

  return (
    <Button variant={variant} size={size} className={className} onClick={open}>
      <MessageCircle className="h-4 w-4 mr-2" />
      {children}
    </Button>
  )
}
