import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { MapPin, Thermometer, Fish, Star } from "lucide-react"

export function FishingSpotsSection() {
  const spots = [
    {
      name: "البحر الأحمر - الغردقة",
      location: "الغردقة، مصر",
      temperature: "24-28°م",
      fishTypes: ["التونة", "الدراك", "الهامور"],
      rating: 4.9,
      image: "/placeholder.svg?height=300&width=400",
      bestSeason: "أكتوبر - أبريل",
      difficulty: "متوسط",
    },
    {
      name: "بحيرة ناصر",
      location: "أسوان، مصر",
      temperature: "22-30°م",
      fishTypes: ["البلطي النيلي", "القرموط", "البياض"],
      rating: 4.7,
      image: "/placeholder.svg?height=300&width=400",
      bestSeason: "نوفمبر - مارس",
      difficulty: "سهل",
    },
    {
      name: "خليج السويس",
      location: "السويس، مصر",
      temperature: "20-26°م",
      fishTypes: ["الدنيس", "الوقار", "السردين"],
      rating: 4.6,
      image: "/placeholder.svg?height=300&width=400",
      bestSeason: "سبتمبر - مايو",
      difficulty: "متقدم",
    },
  ]

  return (
    <section id="spots" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">أفضل أماكن الصيد</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-balance">
            اكتشف أجمل المواقع للصيد في مصر مع دليلنا المصور والخرائط التفاعلية
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {spots.map((spot, index) => (
            <Card key={index} className="group hover:shadow-xl transition-all duration-300 overflow-hidden">
              <div className="relative overflow-hidden">
                <img
                  src={spot.image || "/placeholder.svg"}
                  alt={spot.name}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 right-4 bg-black/70 text-white px-2 py-1 rounded-full flex items-center gap-1">
                  <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                  <span className="text-sm">{spot.rating}</span>
                </div>
                <Badge className="absolute bottom-4 right-4 bg-accent text-accent-foreground">{spot.difficulty}</Badge>
              </div>

              <CardHeader>
                <CardTitle className="text-xl text-balance">{spot.name}</CardTitle>
                <div className="flex items-center gap-1 text-muted-foreground">
                  <MapPin className="w-4 h-4" />
                  <span className="text-sm">{spot.location}</span>
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                <div className="flex items-center gap-2">
                  <Thermometer className="w-4 h-4 text-primary" />
                  <span className="text-sm">درجة الحرارة: {spot.temperature}</span>
                </div>

                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Fish className="w-4 h-4 text-primary" />
                    <span className="text-sm font-medium">أنواع الأسماك:</span>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {spot.fishTypes.map((fish, fishIndex) => (
                      <Badge key={fishIndex} variant="outline" className="text-xs">
                        {fish}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="text-sm text-muted-foreground">
                  <strong>أفضل موسم:</strong> {spot.bestSeason}
                </div>

                <Button className="w-full">
                  عرض التفاصيل
                  <MapPin className="w-4 h-4 mr-2" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="bg-card rounded-lg p-8 text-center">
          <h3 className="text-2xl font-bold mb-4">خريطة تفاعلية</h3>
          <p className="text-muted-foreground mb-6">
            استكشف جميع مواقع الصيد على خريطتنا التفاعلية واحصل على معلومات مفصلة عن كل موقع
          </p>
          <Button size="lg">
            عرض الخريطة التفاعلية
            <MapPin className="w-5 h-5 mr-2" />
          </Button>
        </div>
      </div>
    </section>
  )
}
