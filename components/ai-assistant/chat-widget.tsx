"use client"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { X, Send, Bot, User, Minimize2, Maximize2, Clock, CheckCircle } from "lucide-react"

interface Message {
  id: string
  type: "user" | "assistant"
  content: string
  timestamp: Date
  suggestions?: string[]
}

interface ChatWidgetProps {
  isOpen: boolean
  onToggle: () => void
}

export function ChatWidget({ isOpen, onToggle }: ChatWidgetProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      type: "assistant",
      content: "سلام! من دستیار هوشمند کانفیگ استور هستم. چطور می‌تونم کمکتون کنم؟",
      timestamp: new Date(),
      suggestions: ["کانفیگ مناسب برای من پیدا کن", "مشکل اتصال دارم", "قیمت کانفیگ‌ها چقدره؟", "راهنمای نصب V2rayNG"],
    },
  ])
  const [inputValue, setInputValue] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const [isMinimized, setIsMinimized] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSendMessage = (content: string) => {
    if (!content.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      type: "user",
      content: content.trim(),
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInputValue("")
    setIsTyping(true)

    // Simulate AI response
    setTimeout(() => {
      const responses = [
        {
          content: "بر اساس نیازتون، کانفیگ پریمیم آلمان رو پیشنهاد می‌دم. سرعت بالا و قیمت مناسب داره.",
          suggestions: ["مشخصات کامل", "خرید این کانفیگ", "مقایسه با سایر کانفیگ‌ها"],
        },
        {
          content: "برای حل مشکل اتصال، ابتدا تنظیمات DNS رو بررسی کنید. اگر مشکل ادامه داشت، کانفیگ جدید امتحان کنید.",
          suggestions: ["راهنمای تنظیم DNS", "تست کانفیگ جدید", "تماس با پشتیبانی"],
        },
        {
          content: "قیمت کانفیگ‌ها از ۳۵ هزار تومان شروع میشه. کانفیگ‌های پریمیم تا ۱۰۰ هزار تومان قیمت دارن.",
          suggestions: ["مشاهده همه قیمت‌ها", "کانفیگ ارزان‌ترین", "تخفیف‌های موجود"],
        },
      ]

      const randomResponse = responses[Math.floor(Math.random() * responses.length)]

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: "assistant",
        content: randomResponse.content,
        timestamp: new Date(),
        suggestions: randomResponse.suggestions,
      }

      setMessages((prev) => [...prev, assistantMessage])
      setIsTyping(false)
    }, 1500)
  }

  const handleSuggestionClick = (suggestion: string) => {
    handleSendMessage(suggestion)
  }

  if (!isOpen) return null

  return (
    <Card className="fixed bottom-4 right-4 w-96 h-[600px] shadow-2xl border-2 z-50 flex flex-col">
      {/* Header */}
      <CardHeader className="pb-3 border-b bg-gradient-to-r from-primary to-primary/80 text-primary-foreground rounded-t-lg">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3 space-x-reverse">
            <div className="relative">
              <Avatar className="h-8 w-8 bg-primary-foreground/20">
                <AvatarFallback className="bg-transparent">
                  <Bot className="h-5 w-5 text-primary-foreground" />
                </AvatarFallback>
              </Avatar>
              <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-400 rounded-full border-2 border-primary-foreground"></div>
            </div>
            <div>
              <CardTitle className="text-sm font-medium">دستیار هوشمند</CardTitle>
              <div className="flex items-center space-x-1 space-x-reverse text-xs opacity-90">
                <CheckCircle className="h-3 w-3" />
                <span>آنلاین</span>
              </div>
            </div>
          </div>
          <div className="flex items-center space-x-1 space-x-reverse">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMinimized(!isMinimized)}
              className="h-8 w-8 p-0 text-primary-foreground hover:bg-primary-foreground/20"
            >
              {isMinimized ? <Maximize2 className="h-4 w-4" /> : <Minimize2 className="h-4 w-4" />}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={onToggle}
              className="h-8 w-8 p-0 text-primary-foreground hover:bg-primary-foreground/20"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardHeader>

      {!isMinimized && (
        <>
          {/* Messages */}
          <CardContent className="flex-1 p-0">
            <ScrollArea className="h-full p-4">
              <div className="space-y-4">
                {messages.map((message) => (
                  <div key={message.id} className="space-y-2">
                    <div className={`flex ${message.type === "user" ? "justify-end" : "justify-start"}`}>
                      <div className={`flex items-start space-x-2 space-x-reverse max-w-[80%]`}>
                        {message.type === "assistant" && (
                          <Avatar className="h-6 w-6 bg-primary/10">
                            <AvatarFallback className="bg-transparent">
                              <Bot className="h-4 w-4 text-primary" />
                            </AvatarFallback>
                          </Avatar>
                        )}
                        <div
                          className={`rounded-lg px-3 py-2 text-sm ${
                            message.type === "user"
                              ? "bg-primary text-primary-foreground"
                              : "bg-secondary text-secondary-foreground"
                          }`}
                        >
                          {message.content}
                        </div>
                        {message.type === "user" && (
                          <Avatar className="h-6 w-6 bg-primary/10">
                            <AvatarFallback className="bg-transparent">
                              <User className="h-4 w-4 text-primary" />
                            </AvatarFallback>
                          </Avatar>
                        )}
                      </div>
                    </div>

                    {/* Suggestions */}
                    {message.suggestions && message.type === "assistant" && (
                      <div className="flex flex-wrap gap-2 mr-8">
                        {message.suggestions.map((suggestion, index) => (
                          <Button
                            key={index}
                            variant="outline"
                            size="sm"
                            className="text-xs h-7"
                            onClick={() => handleSuggestionClick(suggestion)}
                          >
                            {suggestion}
                          </Button>
                        ))}
                      </div>
                    )}

                    <div
                      className={`text-xs text-muted-foreground ${message.type === "user" ? "text-left" : "text-right"}`}
                    >
                      <Clock className="h-3 w-3 inline ml-1" />
                      {message.timestamp.toLocaleTimeString("fa-IR", {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </div>
                  </div>
                ))}

                {/* Typing indicator */}
                {isTyping && (
                  <div className="flex justify-start">
                    <div className="flex items-center space-x-2 space-x-reverse">
                      <Avatar className="h-6 w-6 bg-primary/10">
                        <AvatarFallback className="bg-transparent">
                          <Bot className="h-4 w-4 text-primary" />
                        </AvatarFallback>
                      </Avatar>
                      <div className="bg-secondary rounded-lg px-3 py-2">
                        <div className="flex space-x-1">
                          <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"></div>
                          <div
                            className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"
                            style={{ animationDelay: "0.1s" }}
                          ></div>
                          <div
                            className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"
                            style={{ animationDelay: "0.2s" }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
              <div ref={messagesEndRef} />
            </ScrollArea>
          </CardContent>

          {/* Input */}
          <div className="p-4 border-t">
            <div className="flex space-x-2 space-x-reverse">
              <Input
                placeholder="پیام خود را بنویسید..."
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={(e) => {
                  if (e.key === "Enter") {
                    handleSendMessage(inputValue)
                  }
                }}
                disabled={isTyping}
              />
              <Button onClick={() => handleSendMessage(inputValue)} disabled={!inputValue.trim() || isTyping} size="sm">
                <Send className="h-4 w-4" />
              </Button>
            </div>
            <p className="text-xs text-muted-foreground mt-2 text-center">دستیار هوشمند برای راهنمایی شما آماده است</p>
          </div>
        </>
      )}
    </Card>
  )
}
