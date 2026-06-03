"use client"

import { useState } from "react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { Search, ChevronDown, ChevronUp, HelpCircle } from "lucide-react"
import { useAIAssistant } from "@/components/ai-assistant/ai-assistant-provider"

export default function FAQPage() {
  const { open } = useAIAssistant()
  const [searchTerm, setSearchTerm] = useState("")
  const [openItems, setOpenItems] = useState<{ [key: number]: boolean }>({})

  const faqCategories = [
    {
      title: "سوالات عمومی",
      icon: "🔍",
      questions: [
        {
          question: "V2rayNG چیست و چگونه کار می کند؟",
          answer:
            "V2rayNG یک کلاینت رایگان و متن باز برای پروتکل V2Ray است که به شما امکان دسترسی امن و مخفی به اینترنت را می دهد. این برنامه با استفاده از تکنولوژی های پیشرفته رمزگذاری، ترافیک شما را از طریق سرورهای پروکسی هدایت می کند.",
        },
        {
          question: "آیا استفاده از V2rayNG قانونی است؟",
          answer:
            "استفاده از V2rayNG برای حفاظت از حریم خصوصی و امنیت آنلاین کاملاً قانونی است. با این حال، توصیه می کنیم از آن فقط برای اهداف قانونی و مشروع استفاده کنید.",
        },
        {
          question: "چه تفاوتی بین VMess و VLess وجود دارد؟",
          answer:
            "VMess پروتکل اصلی V2Ray با رمزگذاری کامل است، در حالی که VLess نسخه سبک تر با کمترین رمزگذاری برای سرعت بیشتر طراحی شده است. VLess معمولاً سریع تر است اما VMess امنیت بیشتری ارائه می دهد.",
        },
      ],
    },
    {
      title: "خرید و پرداخت",
      icon: "💳",
      questions: [
        {
          question: "چه روش های پرداختی پذیرفته می شود؟",
          answer:
            "ما از درگاه های پرداخت معتبر ایرانی مانند زرین پال، پی و درگاه بانک ملت پشتیبانی می کنیم. همچنین امکان پرداخت با کارت های عضو شتاب وجود دارد.",
        },
        {
          question: "آیا امکان بازگشت وجه وجود دارد؟",
          answer:
            "بله، در صورت عدم رضایت از خدمات، تا 24 ساعت پس از خرید امکان بازگشت وجه وجود دارد. برای این کار کافی است با پشتیبانی تماس بگیرید.",
        },
        {
          question: "چگونه می توانم فاکتور خرید خود را دریافت کنم؟",
          answer:
            "پس از تکمیل خرید، فاکتور به ایمیل شما ارسال می شود. همچنین می توانید از پنل کاربری خود فاکتورها را مشاهده و دانلود کنید.",
        },
      ],
    },
    {
      title: "نصب و راه اندازی",
      icon: "⚙️",
      questions: [
        {
          question: "چگونه V2rayNG را نصب کنم؟",
          answer:
            "برای اندروید: از Google Play Store یا GitHub دانلود کنید. برای iOS: از App Store برنامه های مشابه مانند Shadowrocket استفاده کنید. برای ویندوز: از V2rayN استفاده کنید.",
        },
        {
          question: "چگونه کانفیگ را وارد برنامه کنم؟",
          answer:
            "دو روش وجود دارد: 1) QR Code را اسکن کنید 2) فایل JSON را دانلود کرده و در برنامه import کنید. راهنمای کامل در پنل کاربری موجود است.",
        },
        {
          question: "چرا کانفیگ من متصل نمی شود؟",
          answer:
            "ابتدا اتصال اینترنت خود را بررسی کنید. سپس تنظیمات کانفیگ را مجدداً وارد کنید. اگر مشکل ادامه داشت، با پشتیبانی تماس بگیرید.",
        },
      ],
    },
    {
      title: "مشکلات فنی",
      icon: "🔧",
      questions: [
        {
          question: "سرعت اینترنت من کند شده، چه کار کنم؟",
          answer:
            "ابتدا سرور دیگری را امتحان کنید. تنظیمات DNS را به 8.8.8.8 تغییر دهید. اگر مشکل ادامه داشت، ممکن است سرور تحت فشار باشد و باید منتظر بمانید یا سرور جدید خریداری کنید.",
        },
        {
          question: "چرا برخی سایت ها باز نمی شوند؟",
          answer:
            "ممکن است تنظیمات Routing نیاز به تغییر داشته باشد. در تنظیمات برنامه، حالت Global را فعال کنید. همچنین DNS را تغییر دهید.",
        },
        {
          question: "کانفیگ من منقضی شده، چه کار کنم؟",
          answer:
            "برای تمدید کانفیگ، وارد پنل کاربری شوید و روی گزینه تمدید کلیک کنید. همچنین می توانید کانفیگ جدید خریداری کنید.",
        },
      ],
    },
    {
      title: "امنیت و حریم خصوصی",
      icon: "🔒",
      questions: [
        {
          question: "آیا اطلاعات من امن است؟",
          answer:
            "بله، ما هیچ گونه لاگ فعالیت کاربران را ذخیره نمی کنیم. تمام ترافیک با رمزگذاری AES-256 محافظت می شود و سرورهای ما در کشورهای امن قرار دارند.",
        },
        {
          question: "آیا می توانم همزمان از چند دستگاه استفاده کنم؟",
          answer:
            "بسته به نوع کانفیگ خریداری شده، امکان استفاده همزمان از 1 تا 5 دستگاه وجود دارد. این اطلاعات در صفحه محصول مشخص شده است.",
        },
        {
          question: "چگونه از امنیت کانفیگ خود اطمینان حاصل کنم؟",
          answer:
            "همیشه از منابع رسمی دانلود کنید، رمز عبور قوی استفاده کنید، و کانفیگ خود را با دیگران به اشتراک نگذارید. همچنین به روزرسانی های برنامه را نصب کنید.",
        },
      ],
    },
  ]

  const toggleItem = (categoryIndex: number, questionIndex: number) => {
    const key = categoryIndex * 1000 + questionIndex
    setOpenItems((prev) => ({
      ...prev,
      [key]: !prev[key],
    }))
  }

  const filteredFAQs = faqCategories
    .map((category) => ({
      ...category,
      questions: category.questions.filter(
        (q) =>
          q.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
          q.answer.toLowerCase().includes(searchTerm.toLowerCase()),
      ),
    }))
    .filter((category) => category.questions.length > 0)

  return (
    <div className="min-h-screen">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <Badge className="mb-4" variant="secondary">
            سوالات متداول
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">پاسخ سوالات شما</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            پاسخ سوالات رایج درباره خدمات ما را در اینجا بیابید
          </p>
        </div>

        {/* Search */}
        <div className="max-w-2xl mx-auto mb-12">
          <div className="relative">
            <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder="جستجو در سوالات..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pr-10 text-lg py-6"
            />
          </div>
        </div>

        {/* FAQ Categories */}
        <div className="space-y-8">
          {filteredFAQs.map((category, categoryIndex) => (
            <Card key={categoryIndex}>
              <CardHeader>
                <CardTitle className="flex items-center space-x-3 space-x-reverse text-xl">
                  <span className="text-2xl">{category.icon}</span>
                  <span>{category.title}</span>
                  <Badge variant="secondary">{category.questions.length}</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {category.questions.map((faq, questionIndex) => {
                  const key = categoryIndex * 1000 + questionIndex
                  const isOpen = openItems[key]

                  return (
                    <Collapsible key={questionIndex}>
                      <CollapsibleTrigger
                        className="flex items-center justify-between w-full p-4 text-right rounded-lg border hover:bg-secondary/50 transition-colors"
                        onClick={() => toggleItem(categoryIndex, questionIndex)}
                      >
                        <span className="font-medium text-lg">{faq.question}</span>
                        {isOpen ? (
                          <ChevronUp className="h-5 w-5 text-muted-foreground" />
                        ) : (
                          <ChevronDown className="h-5 w-5 text-muted-foreground" />
                        )}
                      </CollapsibleTrigger>
                      <CollapsibleContent className="px-4 pb-4">
                        <div className="pt-4 text-muted-foreground leading-relaxed">{faq.answer}</div>
                      </CollapsibleContent>
                    </Collapsible>
                  )
                })}
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredFAQs.length === 0 && (
          <div className="text-center py-12">
            <HelpCircle className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">سوالی یافت نشد</h3>
            <p className="text-muted-foreground mb-6">متأسفانه سوالی با این عبارت جستجو یافت نشد</p>
            <Button variant="outline" onClick={() => setSearchTerm("")}>
              مشاهده همه سوالات
            </Button>
          </div>
        )}

        {/* Contact CTA */}
        <div className="mt-16">
          <Card className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground">
            <CardContent className="p-8 text-center">
              <h2 className="text-2xl font-bold mb-4">سوال شما پاسخ داده نشد؟</h2>
              <p className="mb-6 opacity-90">تیم پشتیبانی ما آماده پاسخگویی به سوالات شما است</p>
              <div className="flex justify-center gap-4">
                <Button
                  variant="outline"
                  className="bg-white text-primary hover:bg-gray-100"
                  onClick={() => window.location.href = '/contact'}
                >
                  تماس با پشتیبانی
                </Button>
                <Button
                  variant="outline"
                  className="bg-white text-primary hover:bg-gray-100"
                  onClick={open}
                >
                  چت آنلاین
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <Footer />
    </div>
  )
}
