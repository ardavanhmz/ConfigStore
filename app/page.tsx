import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Shield, Zap, Clock, Users, Star, CheckCircle, MessageSquare, Download, Smartphone, Apple } from "lucide-react"
import Link from "next/link"
import { AddToCartButton } from "@/components/add-to-cart-button"

export default function HomePage() {
  const features = [
    {
      icon: <Zap className="h-8 w-8 text-primary" />,
      title: "سرعت بالا",
      description: "کانفیگ های ما با سرعت بالا و بدون محدودیت ترافیک",
    },
    {
      icon: <Shield className="h-8 w-8 text-primary" />,
      title: "امنیت کامل",
      description: "رمزگذاری قوی و حفاظت کامل از اطلاعات شما",
    },
    {
      icon: <Clock className="h-8 w-8 text-primary" />,
      title: "آپتایم 99.9%",
      description: "سرورهای پایدار با کمترین زمان قطعی",
    },
    {
      icon: <Users className="h-8 w-8 text-primary" />,
      title: "پشتیبانی 24/7",
      description: "تیم پشتیبانی ما همیشه در خدمت شما",
    },
  ]

  const testimonials = [
    {
      name: "علی احمدی",
      rating: 5,
      comment: "کیفیت عالی و سرعت فوق العاده. بهترین کانفیگ هایی که تا حالا استفاده کردم.",
    },
    {
      name: "مریم رضایی",
      rating: 5,
      comment: "پشتیبانی فوق العاده و کانفیگ های پایدار. کاملاً راضی هستم.",
    },
    {
      name: "محمد کریمی",
      rating: 5,
      comment: "قیمت مناسب و کیفیت بالا. حتماً به دوستانم پیشنهاد می دهم.",
    },
  ]

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="relative py-20 px-4 bg-gradient-to-br from-primary/5 to-secondary/20">
        <div className="container mx-auto text-center">
          <Badge className="mb-4" variant="secondary">
            جدیدترین کانفیگ های V2rayNG
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
            بهترین کانفیگ های V2rayNG
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
            دسترسی آزاد و امن به اینترنت با کانفیگ های پرسرعت، پایدار و قابل اعتماد ما
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/configs">
              <Button size="lg" className="text-lg px-8">
                مشاهده کانفیگ ها
              </Button>
            </Link>
            <Link href="/about">
              <Button size="lg" variant="outline" className="text-lg px-8">
                درباره ما
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">چرا ما را انتخاب کنید؟</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              ما بهترین خدمات V2rayNG را با کیفیت بالا و قیمت مناسب ارائه می دهیم
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="mx-auto mb-4 p-3 rounded-full bg-primary/10 w-fit">{feature.icon}</div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* App Download Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-primary/10 to-secondary/30">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">دانلود اپلیکیشن V2rayNG</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              اپلیکیشن V2rayNG را دانلود کنید و از کانفیگ های ما استفاده کنید
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center max-w-4xl mx-auto">
            {/* App Store Button */}
            <Button
              size="lg"
              variant="outline"
              className="h-16 px-8 bg-gray-400 text-gray-600 hover:bg-gray-400 border-gray-400 cursor-not-allowed"
              disabled
            >
              <div className="flex items-center space-x-4 space-x-reverse">
                <Apple className="h-8 w-8" />
                <div className="text-right">
                  <div className="text-lg font-semibold">به زودی</div>
                </div>
              </div>
            </Button>

            {/* Google Play Button */}
            <Button
              size="lg"
              variant="outline"
              className="h-16 px-8 bg-gray-400 text-gray-600 hover:bg-gray-400 border-gray-400 cursor-not-allowed"
              disabled
            >
              <div className="flex items-center space-x-4 space-x-reverse mx-4 px-2">
                <Smartphone className="h-8 w-8" />
                <div className="text-right">
                  <div className="text-lg font-semibold">به زودی</div>
                </div>
              </div>
            </Button>

            {/* Direct Download Button with Modal */}
            <Dialog>
              <DialogTrigger asChild>
                <Button
                  size="lg"
                  variant="outline"
                  className="h-16 px-8 bg-primary text-primary-foreground hover:bg-primary/90 border-primary"
                >
                  <div className="flex items-center space-x-4 space-x-reverse">
                    <Download className="h-8 w-8" />
                    <div className="text-right">
                      <div className="text-xs opacity-80">دانلود</div>
                      <div className="text-lg font-semibold">مستقیم</div>
                    </div>
                  </div>
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-md">
                <DialogHeader>
                  <DialogTitle className="text-center">انتخاب پلتفرم</DialogTitle>
                  <DialogDescription className="text-center">لطفاً پلتفرم مورد نظر خود را انتخاب کنید</DialogDescription>
                </DialogHeader>
                <div className="flex flex-col gap-4 py-4">
                  <Button size="lg" variant="outline" className="h-14 justify-start" asChild>
                    <a href="/downloads/v2rayng-ios.ipa" download>
                      <Apple className="h-6 w-6 ml-3" />
                      <div className="text-right">
                        <div className="font-semibold">iOS</div>
                        <div className="text-sm text-muted-foreground">برای آیفون و آیپد</div>
                      </div>
                    </a>
                  </Button>
                  <Button size="lg" variant="outline" className="h-14 justify-start" asChild>
                    <a href="/downloads/v2rayng-android.apk" download>
                      <Smartphone className="h-6 w-6 ml-3" />
                      <div className="text-right">
                        <div className="font-semibold">Android</div>
                        <div className="text-sm text-muted-foreground">برای گوشی های اندروید</div>
                      </div>
                    </a>
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          <div className="text-center mt-8">
            <p className="text-sm text-muted-foreground">نسخه جدید: v1.8.19 | آخرین بروزرسانی: ۱۵ دی ۱۴۰۳</p>
          </div>
        </div>
      </section>

      {/* Popular Configs Preview */}
      <section className="py-20 px-4 bg-secondary/20">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">محبوب ترین کانفیگ ها</h2>
            <p className="text-muted-foreground text-lg">کانفیگ های پرفروش و محبوب کاربران</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "کانفیگ پریمیم آلمان", price: "50,000", speed: "100 Mbps", users: "1 کاربر" },
              { name: "کانفیگ ویژه هلند", price: "75,000", speed: "200 Mbps", users: "2 کاربر" },
              { name: "کانفیگ فوق العاده آمریکا", price: "100,000", speed: "500 Mbps", users: "5 کاربر" },
            ].map((config, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="text-xl">{config.name}</CardTitle>
                  <CardDescription>
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-2xl font-bold text-primary">{config.price} تومان</span>
                      <Badge variant="secondary">محبوب</Badge>
                    </div>
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center space-x-2 space-x-reverse">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span className="text-sm">سرعت: {config.speed}</span>
                  </div>
                  <div className="flex items-center space-x-2 space-x-reverse">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span className="text-sm">تعداد کاربر: {config.users}</span>
                  </div>
                  <div className="flex items-center space-x-2 space-x-reverse">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span className="text-sm">پشتیبانی 24 ساعته</span>
                  </div>
                  <AddToCartButton
                    config={{
                      id: index + 1,
                      name: config.name,
                      price: Number.parseInt(config.price.replace(",", "")),
                      country: "آلمان", // You can make this dynamic
                      protocol: "VMess",
                      speed: config.speed,
                      users: Number.parseInt(config.users.split(" ")[0]),
                      description: `کانفیگ پرسرعت ${config.name}`,
                    }}
                    className="w-full mt-4"
                  />
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link href="/configs">
              <Button size="lg" variant="outline">
                مشاهده همه کانفیگ ها
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">نظرات مشتریان</h2>
            <p className="text-muted-foreground text-lg">آنچه مشتریان ما درباره خدماتمان می گویند</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center space-x-2 space-x-reverse">
                    <div className="flex">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                    <span className="font-semibold">{testimonial.name}</span>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground italic">"{testimonial.comment}"</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Add the "مشاهده همه نظرات" button here */}
          <div className="text-center mt-12">
            <Link href="/comments">
              <Button size="lg" variant="outline" className="px-8">
                <MessageSquare className="h-5 w-5 ml-2" />
                مشاهده همه نظرات
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
