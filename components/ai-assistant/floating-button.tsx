"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { MessageCircle, Sparkles } from "lucide-react"

interface FloatingButtonProps {
  onClick: () => void
  hasUnread?: boolean
}

export function FloatingButton({ onClick, hasUnread = false }: FloatingButtonProps) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <div className="fixed bottom-4 right-4 z-40">
      <Button
        onClick={onClick}
        className="h-14 w-14 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 relative group"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div className="relative">
          <MessageCircle className="h-6 w-6" />
          {hasUnread && (
            <Badge className="absolute -top-2 -right-2 h-4 w-4 rounded-full p-0 bg-red-500 text-xs">!</Badge>
          )}
          <Sparkles
            className={`absolute -top-1 -right-1 h-3 w-3 text-yellow-300 transition-opacity duration-300 ${isHovered ? "opacity-100" : "opacity-0"}`}
          />
        </div>
      </Button>

      {/* Tooltip */}
      <div
        className={`absolute bottom-16 right-0 bg-background border rounded-lg px-3 py-2 shadow-lg transition-all duration-300 whitespace-nowrap ${isHovered ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2 pointer-events-none"}`}
      >
        <p className="text-sm font-medium">دستیار هوشمند</p>
        <p className="text-xs text-muted-foreground">برای کمک کلیک کنید</p>
        <div className="absolute top-full right-4 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-border"></div>
      </div>
    </div>
  )
}
