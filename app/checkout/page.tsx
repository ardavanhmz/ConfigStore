"use client"

import type React from "react"

import { useState } from "react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import { CreditCard, Smartphone, Building } from "lucide-react"

export default function CheckoutPage() {
  const [paymentMethod, setPaymentMethod] = useState("zarinpal")
  const [formData, setFormData] = useState({
    email: "",
    phone: "",
    name: "",
  })

  // Mock order data
  const orderData = {
    config: {
      name: "کانفیگ پریمیم آلمان",
      price: 50000,
      country: "آلمان",
      protocol: "VMess",
    },
    quantity: 1,
    subtotal: 50000,
    tax: 5000,
    total: 55000,
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle payment processing
    console.log("Processing payment:", { formData, paymentMethod, orderData })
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
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold mb-8 text-center">تکمیل خرید</h1>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Payment Form */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>اطلاعات تماس</CardTitle>
                  <CardDescription>اطلاعات خود را برای ارسال کانفیگ وارد کنید</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">نام و نام خانوادگی</Label>
                    <Input
                      id="name"
                      placeholder="نام کامل خود را وارد کنید"
                      value={formData.name}
                      onChange={(e) => handleInputChange("name", e.target.value)}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">ایمیل</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="example@email.com"
                      value={formData.email}
                      onChange={(e) => handleInputChange("email", e.target.value)}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">شماره تلفن</Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="09123456789"
                      value={formData.phone}
                      onChange={(e) => handleInputChange("phone", e.target.value)}
                      required
                    />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>روش پرداخت</CardTitle>
                  <CardDescription>روش پرداخت مورد نظر خود را انتخاب کنید</CardDescription>
                </CardHeader>
                <CardContent>
                  <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
                    <div className="space-y-3">
                      <div className="flex items-center space-x-3 space-x-reverse p-3 border rounded-lg">
                        <RadioGroupItem value="zarinpal" id="zarinpal" />
                        <Label
                          htmlFor="zarinpal"
                          className="flex items-center justify-end space-x-3 space-x-reverse cursor-pointer flex-1"
                        >
                          <div className="text-right mr-3">
                            <p className="font-medium">زرین پال</p>
                            <p className="text-sm text-muted-foreground">پرداخت امن با کارت بانکی</p>
                          </div>
                          <CreditCard className="h-5 w-5 text-green-600" />
                        </Label>
                      </div>

                      <div className="flex items-center space-x-3 space-x-reverse p-3 border rounded-lg">
                        <RadioGroupItem value="payir" id="payir" />
                        <Label
                          htmlFor="payir"
                          className="flex items-center justify-end space-x-3 space-x-reverse cursor-pointer flex-1"
                        >
                          <div className="text-right mr-3">
                            <p className="font-medium">پی</p>
                            <p className="text-sm text-muted-foreground">پرداخت سریع و آسان</p>
                          </div>
                          <Smartphone className="h-5 w-5 text-blue-600" />
                        </Label>
                      </div>

                      <div className="flex items-center space-x-3 space-x-reverse p-3 border rounded-lg">
                        <RadioGroupItem value="mellat" id="mellat" />
                        <Label
                          htmlFor="mellat"
                          className="flex items-center justify-end space-x-3 space-x-reverse cursor-pointer flex-1"
                        >
                          <div className="text-right mr-3">
                            <p className="font-medium">درگاه بانک ملت</p>
                            <p className="text-sm text-muted-foreground">پرداخت مستقیم بانکی</p>
                          </div>
                          <Building className="h-5 w-5 text-red-600" />
                        </Label>
                      </div>
                    </div>
                  </RadioGroup>
                </CardContent>
              </Card>
            </div>

            {/* Order Summary */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>خلاصه سفارش</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center space-x-3 space-x-reverse">
                    <div className="flex-1">
                      <h3 className="font-medium">{orderData.config.name}</h3>
                      <div className="flex items-center space-x-2 space-x-reverse mt-1">
                        <Badge variant="outline">{orderData.config.country}</Badge>
                        <Badge variant="secondary">{orderData.config.protocol}</Badge>
                      </div>
                    </div>
                    <div className="text-left">
                      <p className="font-medium">{orderData.config.price.toLocaleString("fa-IR")} تومان</p>
                      <p className="text-sm text-muted-foreground">تعداد: {orderData.quantity}</p>
                    </div>
                  </div>

                  <Separator />

                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>جمع کل</span>
                      <span>{orderData.subtotal.toLocaleString("fa-IR")} تومان</span>
                    </div>
                    <div className="flex justify-between">
                      <span>مالیات</span>
                      <span>{orderData.tax.toLocaleString("fa-IR")} تومان</span>
                    </div>
                    <Separator />
                    <div className="flex justify-between font-bold text-lg">
                      <span>مبلغ نهایی</span>
                      <span className="text-primary">{orderData.total.toLocaleString("fa-IR")} تومان</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>اطلاعات مهم</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-sm">
                  <div className="flex items-start space-x-2 space-x-reverse">
                    <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0"></div>
                    <p>کانفیگ بلافاصله پس از پرداخت موفق ارسال می شود</p>
                  </div>
                  <div className="flex items-start space-x-2 space-x-reverse">
                    <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0"></div>
                    <p>پشتیبانی 24 ساعته در خدمت شما</p>
                  </div>
                  <div className="flex items-start space-x-2 space-x-reverse">
                    <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0"></div>
                    <p>امکان بازگشت وجه تا 24 ساعت پس از خرید</p>
                  </div>
                </CardContent>
              </Card>

              <form onSubmit={handleSubmit}>
                <Button type="submit" className="w-full" size="lg">
                  پرداخت {orderData.total.toLocaleString("fa-IR")} تومان
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
