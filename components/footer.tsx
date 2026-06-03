import Link from "next/link"

export function Footer() {
  return (
    <footer className="bg-secondary/50 border-t">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2 space-x-reverse">
              <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-sm">V2</span>
              </div>
              <span className="font-bold text-xl">کانفیگ استور</span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              ارائه دهنده بهترین کانفیگ های V2rayNG با کیفیت بالا، سرعت عالی و پشتیبانی 24 ساعته
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-semibold">لینک های سریع</h3>
            <div className="space-y-2">
              <Link
                href="/configs"
                className="block text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                کانفیگ ها
              </Link>
              <Link href="/about" className="block text-sm text-muted-foreground hover:text-primary transition-colors">
                درباره ما
              </Link>
              <Link href="/faq" className="block text-sm text-muted-foreground hover:text-primary transition-colors">
                سوالات متداول
              </Link>
              <Link
                href="/contact"
                className="block text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                تماس با ما
              </Link>
            </div>
          </div>

          {/* Support */}
          <div className="space-y-4">
            <h3 className="font-semibold">پشتیبانی</h3>
            <div className="space-y-2">
              <Link
                href="/dashboard"
                className="block text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                پنل کاربری
              </Link>
              <Link href="/help" className="block text-sm text-muted-foreground hover:text-primary transition-colors">
                راهنما
              </Link>
              <Link
                href="/privacy"
                className="block text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                حریم خصوصی
              </Link>
              <Link href="/terms" className="block text-sm text-muted-foreground hover:text-primary transition-colors">
                قوانین و مقررات
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; 2024 کانفیگ استور. تمامی حقوق محفوظ است.</p>
        </div>
      </div>
    </footer>
  )
}
