import { Button } from "@/components/ui/button"
import { ArrowLeft, Waves, Fish } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('/placeholder.svg?height=1080&width=1920')`,
        }}
      >
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
        <div className="flex items-center justify-center gap-2 mb-6">
          <Fish className="w-8 h-8 text-accent" />
          <Waves className="w-8 h-8 text-accent" />
        </div>

        <h1 className="text-5xl md:text-7xl font-bold mb-6 text-balance">
          رحلتك لعالم الصيد
          <span className="block text-accent">تبدأ من هنا</span>
        </h1>

        <p className="text-xl md:text-2xl mb-8 text-balance opacity-90">
          منصة متكاملة لعالم الصيد والرحلات البحرية - اكتشف أفضل المعدات واحجز رحلتك القادمة
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg" className="text-lg px-8 py-6 bg-primary hover:bg-primary/90">
            تسوق المعدات
            <ArrowLeft className="w-5 h-5 mr-2" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="text-lg px-8 py-6 border-white text-white hover:bg-white hover:text-primary bg-transparent"
          >
            احجز رحلتك
            <ArrowLeft className="w-5 h-5 mr-2" />
          </Button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white rounded-full mt-2 animate-pulse" />
        </div>
      </div>
    </section>
  )
}
