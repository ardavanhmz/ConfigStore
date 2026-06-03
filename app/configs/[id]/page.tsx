"use client"

import { useState } from "react"
import { useParams } from "next/navigation"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
import { CheckCircle, Copy, Download, QrCode, Shield, Zap, Clock, Globe } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { AddToCartButton } from "@/components/add-to-cart-button"
import { CommentsSection } from "@/components/comments/comments-section"

export default function ConfigDetailPage() {
  const params = useParams()
  const { toast } = useToast()
  const [quantity, setQuantity] = useState(1)

  // Mock config data - in real app, fetch based on params.id
  const config = {
    id: Number(params.id),
    name: "کانفیگ پریمیم آلمان",
    price: 50000,
    country: "آلمان",
    city: "فرانکفورت",
    speed: "100 Mbps",
    users: 1,
    protocol: "VMess",
    popular: true,
    description: "کانفیگ پرسرعت و پایدار برای استفاده روزانه با کیفیت بالا و پشتیبانی کامل",
    features: [
      "سرعت بالا تا 100 Mbps",
      "پشتیبانی از تمام دستگاه ها",
      "رمزگذاری AES-256",
      "بدون محدودیت ترافیک",
      "پشتیبانی 24 ساعته",
      "آپتایم 99.9%",
    ],
    technicalSpecs: {
      address: "de1.example.com",
      port: "443",
      userId: "12345678-1234-1234-1234-123456789abc",
      alterId: "0",
      security: "TLS",
      network: "ws",
      path: "/v2ray",
      host: "de1.example.com",
      tls: true,
      skipCertVerify: false,
      remarks: "Germany Premium Server",
    },
  }

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text)
    toast({
      title: "کپی شد",
      description: `${label} در کلیپ بورد کپی شد`,
    })
  }

  const handlePurchase = () => {
    // Redirect to checkout
    window.location.href = `/checkout?config=${config.id}&quantity=${quantity}`
  }

  return (
    <div className="min-h-screen">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Header */}
            <div>
              <div className="flex items-center space-x-2 space-x-reverse mb-4">
                <Badge variant="outline">{config.country}</Badge>
                <Badge variant="secondary">{config.protocol}</Badge>
                {config.popular && <Badge className="bg-orange-500">محبوب</Badge>}
              </div>
              <h1 className="text-3xl font-bold mb-4">{config.name}</h1>
              <p className="text-muted-foreground text-lg leading-relaxed">{config.description}</p>
            </div>

            {/* Features */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 space-x-reverse">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <span>ویژگی های کانفیگ</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {config.features.map((feature, index) => (
                    <div key={index} className="flex items-center space-x-2 space-x-reverse">
                      <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0" />
                      <span className="text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Technical Details */}
            <Tabs defaultValue="details" className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="details">جزئیات فنی</TabsTrigger>
                <TabsTrigger value="config">کانفیگ</TabsTrigger>
                <TabsTrigger value="guide">راهنما</TabsTrigger>
                <TabsTrigger value="comments">نظرات</TabsTrigger>
              </TabsList>

              <TabsContent value="details" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-right">مشخصات فنی</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-right">آدرس سرور</label>
                        <div className="flex items-center space-x-2 space-x-reverse">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => copyToClipboard(config.technicalSpecs.address, "آدرس سرور")}
                          >
                            <Copy className="h-4 w-4" />
                          </Button>
                          <code className="flex-1 p-2 bg-secondary rounded text-sm">
                            {config.technicalSpecs.address}
                          </code>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-right">پورت</label>
                        <div className="flex items-center space-x-2 space-x-reverse">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => copyToClipboard(config.technicalSpecs.port, "پورت")}
                          >
                            <Copy className="h-4 w-4" />
                          </Button>
                          <code className="flex-1 p-2 bg-secondary rounded text-sm">{config.technicalSpecs.port}</code>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-right">User ID</label>
                        <div className="flex items-center space-x-2 space-x-reverse">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => copyToClipboard(config.technicalSpecs.userId, "User ID")}
                          >
                            <Copy className="h-4 w-4" />
                          </Button>
                          <code className="flex-1 p-2 bg-secondary rounded text-sm">
                            {config.technicalSpecs.userId}
                          </code>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-right">Alter ID</label>
                        <div className="flex items-center space-x-2 space-x-reverse">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => copyToClipboard(config.technicalSpecs.alterId, "Alter ID")}
                          >
                            <Copy className="h-4 w-4" />
                          </Button>
                          <code className="flex-1 p-2 bg-secondary rounded text-sm">
                            {config.technicalSpecs.alterId}
                          </code>
                        </div>
                      </div>
                    </div>
                    <Separator />
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium">نوع شبکه</label>
                        <p className="text-sm text-muted-foreground">{config.technicalSpecs.network}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium">امنیت</label>
                        <p className="text-sm text-muted-foreground">{config.technicalSpecs.security}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium">مسیر</label>
                        <p className="text-sm text-muted-foreground">{config.technicalSpecs.path}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium">Host</label>
                        <p className="text-sm text-muted-foreground">{config.technicalSpecs.host}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="config">
                <Card>
                  <CardHeader>
                    <CardTitle>فایل کانفیگ</CardTitle>
                    <CardDescription>پس از خرید، فایل کانفیگ کامل در اختیار شما قرار می گیرد</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="p-4 bg-secondary rounded-lg">
                      <p className="text-sm text-muted-foreground mb-4">
                        برای مشاهده کانفیگ کامل، ابتدا خرید خود را تکمیل کنید
                      </p>
                      <div className="flex space-x-2 space-x-reverse">
                        <Button disabled>
                          <Download className="h-4 w-4 ml-2" />
                          دانلود JSON
                        </Button>
                        <Button disabled variant="outline">
                          <QrCode className="h-4 w-4 ml-2" />
                          QR Code
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="guide">
                <Card>
                  <CardHeader>
                    <CardTitle>راهنمای نصب</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-4">
                      <div>
                        <h4 className="font-medium mb-2">1. دانلود اپلیکیشن</h4>
                        <p className="text-sm text-muted-foreground">
                          اپلیکیشن V2rayNG را از Google Play یا GitHub دانلود کنید
                        </p>
                      </div>
                      <div>
                        <h4 className="font-medium mb-2">2. اضافه کردن کانفیگ</h4>
                        <p className="text-sm text-muted-foreground">فایل JSON را وارد کنید یا QR Code را اسکن کنید</p>
                      </div>
                      <div>
                        <h4 className="font-medium mb-2">3. اتصال</h4>
                        <p className="text-sm text-muted-foreground">
                          روی دکمه اتصال کلیک کنید و از اینترنت آزاد لذت ببرید
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="comments">
                <CommentsSection configId={config.id} configName={config.name} />
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Purchase Card */}
            <Card className="sticky top-24">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-2xl">خرید کانفیگ</CardTitle>
                  <div className="text-left">
                    <div className="text-3xl font-bold text-primary">
                      {(config.price * quantity).toLocaleString("fa-IR")}
                    </div>
                    <div className="text-sm text-muted-foreground">تومان</div>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">تعداد</label>
                  <div className="flex items-center space-x-2 space-x-reverse">
                    <Button variant="outline" size="sm" onClick={() => setQuantity(Math.max(1, quantity - 1))}>
                      -
                    </Button>
                    <span className="flex-1 text-center font-medium">{quantity}</span>
                    <Button variant="outline" size="sm" onClick={() => setQuantity(quantity + 1)}>
                      +
                    </Button>
                  </div>
                </div>

                <Separator />

                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span>قیمت واحد</span>
                    <span>{config.price.toLocaleString("fa-IR")} تومان</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span>تعداد</span>
                    <span>{quantity}</span>
                  </div>
                  <div className="flex items-center justify-between font-medium">
                    <span>مجموع</span>
                    <span>{(config.price * quantity).toLocaleString("fa-IR")} تومان</span>
                  </div>
                </div>

                <AddToCartButton
                  config={{
                    id: config.id,
                    name: config.name,
                    price: config.price,
                    country: config.country,
                    protocol: config.protocol,
                    speed: config.speed,
                    users: config.users,
                    description: config.description,
                  }}
                  quantity={quantity}
                  size="lg"
                  className="w-full"
                />

                <Button variant="outline" className="w-full" size="lg" onClick={handlePurchase}>
                  خرید فوری
                </Button>

                <div className="text-center">
                  <p className="text-xs text-muted-foreground">پرداخت امن با درگاه های معتبر</p>
                </div>
              </CardContent>
            </Card>

            {/* Server Info */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 space-x-reverse">
                  <Globe className="h-5 w-5" />
                  <span>اطلاعات سرور</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-3 space-x-reverse">
                  <Shield className="h-5 w-5 text-green-500" />
                  <div>
                    <p className="font-medium">امنیت بالا</p>
                    <p className="text-sm text-muted-foreground">رمزگذاری AES-256</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3 space-x-reverse">
                  <Zap className="h-5 w-5 text-blue-500" />
                  <div>
                    <p className="font-medium">سرعت {config.speed}</p>
                    <p className="text-sm text-muted-foreground">بدون محدودیت ترافیک</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3 space-x-reverse">
                  <Clock className="h-5 w-5 text-orange-500" />
                  <div>
                    <p className="font-medium">آپتایم 99.9%</p>
                    <p className="text-sm text-muted-foreground">پایداری بالا</p>
                  </div>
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
