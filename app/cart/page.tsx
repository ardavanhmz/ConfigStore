"use client"

import { useState } from "react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Input } from "@/components/ui/input"
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight, Tag } from "lucide-react"
import { useCart } from "@/hooks/use-cart"
import { useToast } from "@/hooks/use-toast"
import Link from "next/link"

export default function CartPage() {
  const { cart, removeItem, updateQuantity, clearCart } = useCart()
  const { toast } = useToast()
  const [couponCode, setCouponCode] = useState("")
  const [discount, setDiscount] = useState(0)

  const applyCoupon = () => {
    // Mock coupon validation
    const validCoupons = {
      WELCOME10: 10,
      SAVE20: 20,
      FIRST15: 15,
    }

    if (validCoupons[couponCode as keyof typeof validCoupons]) {
      const discountPercent = validCoupons[couponCode as keyof typeof validCoupons]
      setDiscount(discountPercent)
      toast({
        title: "کد تخفیف اعمال شد",
        description: `${discountPercent}% تخفیف اعمال شد`,
      })
    } else {
      toast({
        title: "کد تخفیف نامعتبر",
        description: "کد تخفیف وارد شده معتبر نیست",
        variant: "destructive",
      })
    }
  }

  const subtotal = cart.total
  const discountAmount = (subtotal * discount) / 100
  const tax = Math.round((subtotal - discountAmount) * 0.09) // 9% tax
  const total = subtotal - discountAmount + tax

  const handleClearCart = () => {
    clearCart()
    toast({
      title: "سبد خرید پاک شد",
      description: "تمام محصولات از سبد خرید حذف شدند",
    })
  }

  if (cart.items.length === 0) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="container mx-auto px-4 py-16">
          <div className="text-center max-w-md mx-auto">
            <ShoppingBag className="h-24 w-24 text-muted-foreground mx-auto mb-6" />
            <h1 className="text-2xl font-bold mb-4">سبد خرید شما خالی است</h1>
            <p className="text-muted-foreground mb-8">
              هنوز محصولی به سبد خرید اضافه نکرده اید. کانفیگ های ما را مشاهده کنید
            </p>
            <Link href="/configs">
              <Button size="lg">
                مشاهده کانفیگ ها
                <ArrowRight className="h-4 w-4 mr-2" />
              </Button>
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">سبد خرید</h1>
          <p className="text-muted-foreground">مرور و مدیریت محصولات انتخابی شما</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>محصولات ({cart.itemCount})</CardTitle>
                <Button variant="outline" size="sm" onClick={handleClearCart}>
                  <Trash2 className="h-4 w-4 ml-2" />
                  پاک کردن سبد
                </Button>
              </CardHeader>
              <CardContent className="space-y-4">
                {cart.items.map((item) => (
                  <div key={item.id} className="flex items-center space-x-4 space-x-reverse p-4 border rounded-lg">
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg">{item.name}</h3>
                      <div className="flex items-center space-x-2 space-x-reverse mt-2">
                        <Badge variant="outline">{item.country}</Badge>
                        <Badge variant="secondary">{item.protocol}</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mt-2">{item.description}</p>
                      <div className="flex items-center space-x-4 space-x-reverse mt-2 text-sm text-muted-foreground">
                        <span>سرعت: {item.speed}</span>
                        <span>کاربر: {item.users}</span>
                      </div>
                    </div>

                    <div className="flex items-center space-x-3 space-x-reverse">
                      <div className="flex items-center space-x-2 space-x-reverse border rounded-lg">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          disabled={item.quantity <= 1}
                        >
                          <Minus className="h-4 w-4" />
                        </Button>
                        <span className="w-12 text-center font-medium">{item.quantity}</span>
                        <Button variant="ghost" size="sm" onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                          <Plus className="h-4 w-4" />
                        </Button>
                      </div>

                      <div className="text-left min-w-[100px]">
                        <div className="font-bold text-lg">{(item.price * item.quantity).toLocaleString("fa-IR")}</div>
                        <div className="text-sm text-muted-foreground">تومان</div>
                      </div>

                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => removeItem(item.id)}
                        className="text-destructive hover:text-destructive"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Coupon Section */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 space-x-reverse">
                  <Tag className="h-5 w-5" />
                  <span>کد تخفیف</span>
                </CardTitle>
                <CardDescription>کد تخفیف خود را وارد کنید</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex space-x-2 space-x-reverse">
                  <Input
                    placeholder="کد تخفیف را وارد کنید"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                  />
                  <Button onClick={applyCoupon} disabled={!couponCode}>
                    اعمال
                  </Button>
                </div>
                {discount > 0 && (
                  <div className="mt-3 p-3 bg-green-50 dark:bg-green-950/20 rounded-lg">
                    <p className="text-sm text-green-600 dark:text-green-400">
                      کد تخفیف "{couponCode}" اعمال شد - {discount}% تخفیف
                    </p>
                  </div>
                )}
                <div className="mt-4">
                  <p className="text-sm text-muted-foreground mb-2">کدهای تخفیف نمونه:</p>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="outline" className="cursor-pointer" onClick={() => setCouponCode("WELCOME10")}>
                      WELCOME10 (10%)
                    </Badge>
                    <Badge variant="outline" className="cursor-pointer" onClick={() => setCouponCode("SAVE20")}>
                      SAVE20 (20%)
                    </Badge>
                    <Badge variant="outline" className="cursor-pointer" onClick={() => setCouponCode("FIRST15")}>
                      FIRST15 (15%)
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Order Summary */}
          <div className="space-y-6">
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle>خلاصه سفارش</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span>جمع کل ({cart.itemCount} محصول)</span>
                    <span>{subtotal.toLocaleString("fa-IR")} تومان</span>
                  </div>

                  {discount > 0 && (
                    <div className="flex justify-between text-green-600">
                      <span>تخفیف ({discount}%)</span>
                      <span>-{discountAmount.toLocaleString("fa-IR")} تومان</span>
                    </div>
                  )}

                  <div className="flex justify-between">
                    <span>مالیات (9%)</span>
                    <span>{tax.toLocaleString("fa-IR")} تومان</span>
                  </div>

                  <Separator />

                  <div className="flex justify-between font-bold text-lg">
                    <span>مبلغ نهایی</span>
                    <span className="text-primary">{total.toLocaleString("fa-IR")} تومان</span>
                  </div>
                </div>

                <div className="space-y-3 pt-4">
                  <Link href="/checkout" className="w-full">
                    <Button className="w-full" size="lg">
                      ادامه خرید
                      <ArrowRight className="h-4 w-4 mr-2" />
                    </Button>
                  </Link>
                  <Link href="/configs" className="w-full">
                    <Button variant="outline" className="w-full">
                      ادامه خرید
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>

            {/* Security Info */}
            <Card>
              <CardContent className="pt-6">
                <div className="space-y-3 text-sm">
                  <div className="flex items-start space-x-2 space-x-reverse">
                    <div className="w-2 h-2 rounded-full bg-green-500 mt-2 flex-shrink-0"></div>
                    <p>پرداخت امن با درگاه های معتبر</p>
                  </div>
                  <div className="flex items-start space-x-2 space-x-reverse">
                    <div className="w-2 h-2 rounded-full bg-green-500 mt-2 flex-shrink-0"></div>
                    <p>ارسال فوری کانفیگ پس از پرداخت</p>
                  </div>
                  <div className="flex items-start space-x-2 space-x-reverse">
                    <div className="w-2 h-2 rounded-full bg-green-500 mt-2 flex-shrink-0"></div>
                    <p>پشتیبانی 24 ساعته</p>
                  </div>
                  <div className="flex items-start space-x-2 space-x-reverse">
                    <div className="w-2 h-2 rounded-full bg-green-500 mt-2 flex-shrink-0"></div>
                    <p>ضمانت بازگشت وجه</p>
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
