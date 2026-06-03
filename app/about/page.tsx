import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Shield, Zap, Clock, Users, Award, Globe, Heart, Target } from "lucide-react"

export default function AboutPage() {
  const stats = [
    { label: "مشتریان راضی", value: "10,000+", icon: <Users className="h-6 w-6" /> },
    { label: "سرور فعال", value: "50+", icon: <Globe className="h-6 w-6" /> },
    { label: "آپتایم", value: "99.9%", icon: <Clock className="h-6 w-6" /> },
    { label: "سال تجربه", value: "5+", icon: <Award className="h-6 w-6" /> },
  ]

  const values = [
    {
      icon: <Shield className="h-8 w-8 text-primary" />,
      title: "امنیت و حریم خصوصی",
      description: "حفاظت کامل از اطلاعات شخصی و فعالیت های آنلاین شما با بالاترین استانداردهای امنیتی",
    },
    {
      icon: <Zap className="h-8 w-8 text-primary" />,
      title: "سرعت و کارایی",
      description: "ارائه سریع ترین کانفیگ ها با بهینه سازی مداوم برای بهترین تجربه کاربری",
    },
    {
      icon: <Heart className="h-8 w-8 text-primary" />,
      title: "پشتیبانی مشتری محور",
      description: "تیم پشتیبانی حرفه ای ما 24 ساعته آماده کمک و راهنمایی شما هستند",
    },
    {
      icon: <Target className="h-8 w-8 text-primary" />,
      title: "کیفیت بالا",
      description: "تعهد به ارائه بهترین خدمات با کیفیت بی نظیر و قابلیت اطمینان بالا",
    },
  ]

  const team = [
    {
      name: "محمد احمدی",
      role: "مدیر فنی",
      description: "متخصص شبکه با بیش از 8 سال تجربه در زمینه VPN و امنیت شبکه",
    },
    {
      name: "فاطمه رضایی",
      role: "مدیر پشتیبانی",
      description: "مسئول تیم پشتیبانی و تضمین رضایت مشتریان با 6 سال تجربه",
    },
    {
      name: "علی کریمی",
      role: "مدیر توسعه",
      description: "توسعه دهنده نرم افزار و مسئول بهبود مداوم سیستم ها",
    },
  ]

  return (
    <div className="min-h-screen">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <Badge className="mb-4" variant="secondary">
            درباره کانفیگ استور
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">ما کیستیم؟</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            کانفیگ استور با هدف ارائه بهترین خدمات V2rayNG و تضمین دسترسی آزاد و امن به اینترنت تأسیس شده است. ما با
            تکیه بر تجربه چندین ساله و تیم متخصص، بهترین کانفیگ ها را با کیفیت بالا و قیمت مناسب ارائه می دهیم.
          </p>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => (
            <Card key={index} className="text-center">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-2">
                  <div className="text-3xl font-bold">{stat.value}</div>
                  <div className="text-primary">{stat.icon}</div>
                </div>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Mission Section */}
        <div className="mb-16">
          <Card className="bg-gradient-to-br from-primary/5 to-secondary/20">
            <CardContent className="p-8 md:p-12">
              <div className="text-center">
                <h2 className="text-3xl font-bold mb-6">ماموریت ما</h2>
                <p className="text-lg text-muted-foreground leading-relaxed max-w-4xl mx-auto">
                  ماموریت ما ارائه دسترسی آزاد، امن و پایدار به اینترنت برای همه کاربران ایرانی است. ما معتقدیم که هر
                  فردی حق دسترسی بدون محدودیت به اطلاعات و خدمات آنلاین را دارد. با ارائه کانفیگ های با کیفیت و پشتیبانی
                  حرفه ای، تلاش می کنیم تا این حق را برای همگان فراهم کنیم.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Values Section */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">ارزش های ما</h2>
            <p className="text-muted-foreground text-lg">اصول و ارزش هایی که ما را در مسیر خدمت رسانی هدایت می کنند</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center space-x-3 space-x-reverse">
                    <div className="p-2 rounded-lg bg-primary/10">{value.icon}</div>
                    <CardTitle className="text-xl">{value.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Team Section */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">تیم ما</h2>
            <p className="text-muted-foreground text-lg">متخصصان با تجربه ای که روزانه برای بهبود خدمات تلاش می کنند</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-primary/60 mx-auto mb-4 flex items-center justify-center">
                    <span className="text-2xl font-bold text-primary-foreground">
                      {member.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </span>
                  </div>
                  <CardTitle className="text-xl">{member.name}</CardTitle>
                  <CardDescription className="text-primary font-medium">{member.role}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm leading-relaxed">{member.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Why Choose Us */}
        <div className="mb-16">
          <Card className="bg-secondary/20">
            <CardContent className="p-8 md:p-12">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold mb-4">چرا کانفیگ استور؟</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="w-12 h-12 rounded-full bg-green-100 dark:bg-green-900/20 mx-auto mb-3 flex items-center justify-center">
                    <Shield className="h-6 w-6 text-green-600" />
                  </div>
                  <h3 className="font-semibold mb-2">امنیت تضمینی</h3>
                  <p className="text-sm text-muted-foreground">رمزگذاری پیشرفته و حفاظت کامل از اطلاعات</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-900/20 mx-auto mb-3 flex items-center justify-center">
                    <Zap className="h-6 w-6 text-blue-600" />
                  </div>
                  <h3 className="font-semibold mb-2">سرعت بالا</h3>
                  <p className="text-sm text-muted-foreground">بهترین سرعت با سرورهای بهینه شده</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 rounded-full bg-orange-100 dark:bg-orange-900/20 mx-auto mb-3 flex items-center justify-center">
                    <Clock className="h-6 w-6 text-orange-600" />
                  </div>
                  <h3 className="font-semibold mb-2">پشتیبانی 24/7</h3>
                  <p className="text-sm text-muted-foreground">همیشه در کنار شما هستیم</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Contact CTA */}
        <div className="text-center">
          <Card className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground">
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-4">سوالی دارید؟</h2>
              <p className="mb-6 opacity-90">تیم ما آماده پاسخگویی به سوالات شما و ارائه بهترین راهنمایی ها است</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-md bg-background text-foreground px-6 py-2 text-sm font-medium hover:bg-background/90 transition-colors"
                >
                  تماس با ما
                </a>
                <a
                  href="/faq"
                  className="inline-flex items-center justify-center rounded-md border border-primary-foreground/20 px-6 py-2 text-sm font-medium hover:bg-primary-foreground/10 transition-colors"
                >
                  سوالات متداول
                </a>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <Footer />
    </div>
  )
}
