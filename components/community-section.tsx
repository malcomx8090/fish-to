import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Star, Quote } from "lucide-react"

export function CommunitySection() {
  const testimonials = [
    {
      name: "أحمد محمد",
      location: "القاهرة",
      rating: 5,
      comment: "تجربة رائعة! الطاقم محترف والمعدات عالية الجودة. صدت أكبر سمكة في حياتي!",
      image: "/placeholder.svg?height=60&width=60",
      trip: "رحلة البحر الأحمر",
    },
    {
      name: "فاطمة علي",
      location: "الإسكندرية",
      rating: 5,
      comment: "رحلة عائلية ممتازة. الأطفال استمتعوا كثيراً والخدمة كانت مثالية.",
      image: "/placeholder.svg?height=60&width=60",
      trip: "رحلة يوم كامل",
    },
    {
      name: "محمود حسن",
      location: "أسوان",
      rating: 5,
      comment: "أفضل متجر لمعدات الصيد في مصر. جودة عالية وأسعار معقولة.",
      image: "/placeholder.svg?height=60&width=60",
      trip: "عميل المتجر",
    },
    {
      name: "سارة أحمد",
      location: "الغردقة",
      rating: 5,
      comment: "اليخت الفاخر كان حلم! خدمة من الدرجة الأولى وإطلالات خلابة.",
      image: "/placeholder.svg?height=60&width=60",
      trip: "رحلة VIP",
    },
    {
      name: "خالد عبدالله",
      location: "شرم الشيخ",
      rating: 5,
      comment: "دليل أماكن الصيد مفيد جداً. وجدت أفضل المواقع بسهولة.",
      image: "/placeholder.svg?height=60&width=60",
      trip: "استخدام الدليل",
    },
    {
      name: "نورا محمد",
      location: "السويس",
      rating: 5,
      comment: "تجربة لا تُنسى مع الأصدقاء. سنعود بالتأكيد!",
      image: "/placeholder.svg?height=60&width=60",
      trip: "رحلة جماعية",
    },
  ]

  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">مجتمع الصيادين</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-balance">
            اكتشف تجارب عملائنا وانضم إلى مجتمع من أكثر من 10,000 صياد راضٍ عن خدماتنا
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Avatar>
                    <AvatarImage src={testimonial.image || "/placeholder.svg"} alt={testimonial.name} />
                    <AvatarFallback>
                      {testimonial.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h4 className="font-semibold">{testimonial.name}</h4>
                    <p className="text-sm text-muted-foreground">{testimonial.location}</p>
                  </div>
                </div>

                <div className="flex items-center gap-1 mb-3">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>

                <div className="relative">
                  <Quote className="w-6 h-6 text-muted-foreground/30 absolute -top-2 -right-2" />
                  <p className="text-sm text-balance mb-3 relative z-10">{testimonial.comment}</p>
                </div>

                <div className="text-xs text-muted-foreground border-t pt-3">{testimonial.trip}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="bg-primary text-primary-foreground rounded-lg p-8 text-center">
          <h3 className="text-2xl font-bold mb-4">شارك تجربتك معنا</h3>
          <p className="mb-6 opacity-90">
            هل استمتعت برحلتك أو منتجاتنا؟ شاركنا صورك وتجربتك على وسائل التواصل الاجتماعي
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <div className="bg-white/10 px-4 py-2 rounded-full text-sm">#FishingHubAbo3lm</div>
            <div className="bg-white/10 px-4 py-2 rounded-full text-sm">#صيد_مصر</div>
            <div className="bg-white/10 px-4 py-2 rounded-full text-sm">#رحلات_بحرية</div>
          </div>
        </div>
      </div>
    </section>
  )
}
