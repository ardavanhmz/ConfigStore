"use client"

import type React from "react"

import { useState } from "react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Mail, Phone, MessageCircle, HeadphonesIcon, Bot, Send, Clock } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { useAIAssistant } from "@/components/ai-assistant/ai-assistant-provider"

export default function ContactPage() {
  const { toast } = useToast()
  const { open } = useAIAssistant()
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    category: "",
    message: "",
  })

  const contactInfo = [
    {
      icon: <Mail className="h-6 w-6" />,
      title: "ایمیل",
      value: "support@configstore.ir",
      description: "پاسخ در کمتر از 2 ساعت",
    },
    {
      icon: <MessageCircle className="h-6 w-6" />,
      title: "تلگرام",
      value: "@configstore_support",
      description: "پشتیبانی آنی",
    },
    {
      icon: <Phone className="h-6 w-6" />,
      title: "تلفن پشتیبانی",
      value: "021-12345678",
      description: "شنبه تا پنج شنبه، 9 تا 18",
    },
  ]

  const supportHours = [
    { day: "شنبه تا چهارشنبه", hours: "9:00 - 18:00" },
    { day: "پنج شنبه", hours: "9:00 - 14:00" },
    { day: "جمعه", hours: "تعطیل" },
    { day: "پشتیبانی آنلاین", hours: "24 ساعته" },
  ]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    toast({
      title: "پیام ارسال شد",
      description: "پیام شما با موفقیت ارسال شد. در اسرع وقت با شما تماس خواهیم گرفت.",
    })

    // Reset form
    setFormData({
      name: "",
      email: "",
      phone: "",
      subject: "",
      category: "",
      message: "",
    })
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  return (
    <div className="min-h-screen">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <Badge className="mb-4" variant="secondary">
            تماس با ما
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">در خدمت شما هستیم</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            سوال، پیشنهاد یا مشکلی دارید؟ تیم پشتیبانی ما آماده کمک به شما است
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Form */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 space-x-reverse">
                  <Send className="h-5 w-5" />
                  <span>ارسال پیام</span>
                </CardTitle>
                <CardDescription>فرم زیر را تکمیل کنید تا در اسرع وقت با شما تماس بگیریم</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">نام و نام خانوادگی *</Label>
                      <Input
                        id="name"
                        placeholder="نام کامل خود را وارد کنید"
                        value={formData.name}
                        onChange={(e) => handleInputChange("name", e.target.value)}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">ایمیل *</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="example@email.com"
                        value={formData.email}
                        onChange={(e) => handleInputChange("email", e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="phone">شماره تلفن</Label>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="09123456789"
                        value={formData.phone}
                        onChange={(e) => handleInputChange("phone", e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="category">دسته بندی *</Label>
                      <Select value={formData.category} onValueChange={(value) => handleInputChange("category", value)}>
                        <SelectTrigger>
                          <SelectValue placeholder="موضوع پیام را انتخاب کنید" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="technical">مشکل فنی</SelectItem>
                          <SelectItem value="billing">مسائل مالی</SelectItem>
                          <SelectItem value="general">سوال عمومی</SelectItem>
                          <SelectItem value="suggestion">پیشنهاد</SelectItem>
                          <SelectItem value="complaint">شکایت</SelectItem>
                          <SelectItem value="other">سایر</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="subject">موضوع *</Label>
                    <Input
                      id="subject"
                      placeholder="موضوع پیام خود را وارد کنید"
                      value={formData.subject}
                      onChange={(e) => handleInputChange("subject", e.target.value)}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">پیام *</Label>
                    <Textarea
                      id="message"
                      placeholder="پیام خود را با جزئیات بنویسید..."
                      rows={6}
                      value={formData.message}
                      onChange={(e) => handleInputChange("message", e.target.value)}
                      required
                    />
                  </div>

                  <Button type="submit" className="w-full" size="lg">
                    <Send className="h-4 w-4 ml-2" />
                    ارسال پیام
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Contact Info Sidebar */}
          <div className="space-y-6">
            {/* AI Assistant Quick Help */}
            <Card className="bg-gradient-to-br from-primary/5 to-secondary/20 border-primary/20">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 space-x-reverse">
                  <Bot className="h-5 w-5 text-primary" />
                  <span>کمک فوری</span>
                  <Badge variant="secondary" className="text-xs">
                    AI
                  </Badge>
                </CardTitle>
                <CardDescription>دستیار هوشمند برای پاسخ سریع</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-muted-foreground">برای دریافت پاسخ فوری از دستیار هوشمند ما استفاده کنید</p>
                <Button onClick={open} className="w-full">
                  <Bot className="h-4 w-4 ml-2" />
                  شروع گفتگو با AI
                </Button>
              </CardContent>
            </Card>

            {/* Contact Methods */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 space-x-reverse">
                  <HeadphonesIcon className="h-5 w-5" />
                  <span>راه های تماس</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {contactInfo.map((info, index) => (
                  <div
                    key={index}
                    className="flex items-start space-x-3 space-x-reverse p-3 rounded-lg bg-secondary/20"
                  >
                    <div className="text-primary mt-1">{info.icon}</div>
                    <div className="flex-1">
                      <h3 className="font-medium">{info.title}</h3>
                      <p className="text-sm font-mono">{info.value}</p>
                      <p className="text-xs text-muted-foreground mt-1">{info.description}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Support Hours */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 space-x-reverse">
                  <Clock className="h-5 w-5" />
                  <span>ساعات پشتیبانی</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {supportHours.map((schedule, index) => (
                  <div
                    key={index}
                    className="flex justify-between items-center py-2 border-b border-border/50 last:border-0"
                  >
                    <span className="text-sm font-medium">{schedule.day}</span>
                    <span className="text-sm text-muted-foreground">{schedule.hours}</span>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Quick Help */}
            <Card className="bg-gradient-to-br from-primary/5 to-secondary/20">
              <CardHeader>
                <CardTitle className="text-lg">نیاز به کمک فوری؟</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-muted-foreground">
                  برای دریافت کمک سریع می توانید از راه های زیر استفاده کنید:
                </p>
                <div className="space-y-2">
                  <Button variant="outline" className="w-full justify-start" size="sm" onClick={open}>
                    <MessageCircle className="h-4 w-4 ml-2" />
                    چت آنلاین
                  </Button>
                  <Button variant="outline" className="w-full justify-start" size="sm">
                    <Phone className="h-4 w-4 ml-2" />
                    تماس تلفنی
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* FAQ Link */}
            <Card>
              <CardContent className="pt-6">
                <div className="text-center">
                  <h3 className="font-medium mb-2">سوالات متداول</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    شاید پاسخ سوال شما در بخش سوالات متداول موجود باشد
                  </p>
                  <Button variant="outline" className="w-full" asChild>
                    <a href="/faq">مشاهده سوالات متداول</a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
