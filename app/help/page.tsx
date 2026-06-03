import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Badge } from "@/components/ui/badge"
import { QuickHelpCard } from "@/components/ai-assistant/quick-help-card"
import { HelpSuggestions } from "@/components/ai-assistant/help-suggestions"

export default function HelpPage() {
  return (
    <div className="min-h-screen">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <Badge className="mb-4" variant="secondary">
            مرکز راهنمایی
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">چطور می‌تونیم کمکتون کنیم؟</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            دستیار هوشمند ما آماده پاسخگویی به سوالات شما و ارائه راهنمایی‌های تخصصی است
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* AI Assistant Card */}
          <QuickHelpCard />

          {/* Help Suggestions */}
          <HelpSuggestions />
        </div>
      </div>

      <Footer />
    </div>
  )
}
