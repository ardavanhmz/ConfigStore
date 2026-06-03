"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Lightbulb, TrendingUp } from "lucide-react"
import { useAIAssistant } from "./ai-assistant-provider"

export function HelpSuggestions() {
  const { open } = useAIAssistant()

  const suggestions = [
    {
      category: "محبوب",
      questions: ["بهترین کانفیگ برای گیم چیه؟", "چطور سرعت اینترنت رو بالا ببرم؟", "کانفیگ ارزان و با کیفیت معرفی کن"],
    },
    {
      category: "فنی",
      questions: ["V2rayNG روی iOS نصب میشه؟", "مشکل DNS چطور حل کنم؟", "تفاوت VMess و VLess چیه؟"],
    },
    {
      category: "خرید",
      questions: ["چطور پرداخت کنم؟", "کد تخفیف دارید؟", "ضمانت بازگشت وجه دارید؟"],
    },
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2 space-x-reverse">
          <Lightbulb className="h-5 w-5 text-yellow-500" />
          <span>سوالات پرتکرار</span>
          <Badge variant="secondary">
            <TrendingUp className="h-3 w-3 ml-1" />
            محبوب
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {suggestions.map((category, categoryIndex) => (
          <div key={categoryIndex} className="space-y-3">
            <h4 className="font-medium text-sm text-muted-foreground">{category.category}</h4>
            <div className="space-y-2">
              {category.questions.map((question, questionIndex) => (
                <Button
                  key={questionIndex}
                  variant="ghost"
                  size="sm"
                  className="w-full justify-start text-right h-auto p-3 text-sm"
                  onClick={open}
                >
                  <span className="text-right leading-relaxed">{question}</span>
                </Button>
              ))}
            </div>
          </div>
        ))}

        <div className="pt-4 border-t">
          <Button onClick={open} variant="outline" className="w-full">
            سوال دیگری دارم
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
