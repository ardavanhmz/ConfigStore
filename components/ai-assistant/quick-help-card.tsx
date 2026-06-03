"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Bot, Zap, MessageCircle, HelpCircle } from "lucide-react"
import { useAIAssistant } from "./ai-assistant-provider"

export function QuickHelpCard() {
  const { open } = useAIAssistant()

  const quickActions = [
    { label: "پیدا کردن کانفیگ مناسب", icon: "🎯" },
    { label: "حل مشکل اتصال", icon: "🔧" },
    { label: "راهنمای نصب", icon: "📱" },
    { label: "مقایسه قیمت‌ها", icon: "💰" },
  ]

  return (
    <Card className="bg-gradient-to-br from-primary/5 to-secondary/20 border-primary/20">
      <CardHeader>
        <div className="flex items-center space-x-3 space-x-reverse">
          <div className="p-2 rounded-full bg-primary/10">
            <Bot className="h-5 w-5 text-primary" />
          </div>
          <div>
            <CardTitle className="text-lg flex items-center space-x-2 space-x-reverse">
              <span>دستیار هوشمند</span>
              <Badge variant="secondary" className="text-xs">
                <Zap className="h-3 w-3 ml-1" />
                AI
              </Badge>
            </CardTitle>
            <CardDescription>کمک فوری و هوشمند برای همه نیازهایتان</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-2">
          {quickActions.map((action, index) => (
            <Button
              key={index}
              variant="outline"
              size="sm"
              className="justify-start h-auto p-3 text-right"
              onClick={open}
            >
              <span className="ml-2">{action.icon}</span>
              <span className="text-xs">{action.label}</span>
            </Button>
          ))}
        </div>

        <div className="flex space-x-2 space-x-reverse">
          <Button onClick={open} className="flex-1">
            <MessageCircle className="h-4 w-4 ml-2" />
            شروع گفتگو
          </Button>
          <Button variant="outline" size="sm">
            <HelpCircle className="h-4 w-4" />
          </Button>
        </div>

        <div className="text-center">
          <p className="text-xs text-muted-foreground">پاسخ فوری • دسترسی 24/7 • راهنمایی تخصصی</p>
        </div>
      </CardContent>
    </Card>
  )
}
