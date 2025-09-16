import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Clock, Users, Star, Calendar } from "lucide-react"

export function TripsSection() {
  const trips = [
    {
      title: "رحلة نصف يوم",
      duration: "4 ساعات",
      capacity: "6 أشخاص",
      price: "800 جنيه",
      rating: 4.8,
      image: "/placeholder.svg?height=300&width=400",
      features: ["معدات الصيد", "مرشد خبير", "مشروبات", "وجبة خفيفة"],
      popular: false,
    },
    {
      title: "رحلة يوم كامل",
      duration: "8 ساعات",
      capacity: "8 أشخاص",
      price: "1500 جنيه",
      rating: 4.9,
      image: "/placeholder.svg?height=300&width=400",
      features: ["معدات الصيد", "مرشد خبير", "وجبة غداء", "مشروبات", "تصوير"],
      popular: true,
    },
    {
      title: "رحلة VIP",
      duration: "6 ساعات",
      capacity: "4 أشخاص",
      price: "2500 جنيه",
      rating: 5.0,
      image: "/placeholder.svg?height=300&width=400",
      features: ["يخت فاخر", "طاقم خاص", "وجبات فاخرة", "مشروبات مميزة", "خدمة شخصية"],
      popular: false,
    },
  ]

  return (
    <section id="trips" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">رحلات الصيد</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-balance">
            اختر من بين باقاتنا المتنوعة واستمتع بتجربة صيد لا تُنسى في أجمل المواقع البحرية
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {trips.map((trip, index) => (
            <Card
              key={index}
              className={`relative group hover:shadow-xl transition-all duration-300 overflow-hidden ${trip.popular ? "ring-2 ring-accent" : ""}`}
            >
              {trip.popular && (
                <Badge className="absolute top-4 right-4 z-10 bg-accent text-accent-foreground">الأكثر شعبية</Badge>
              )}

              <div className="relative overflow-hidden">
                <img
                  src={trip.image || "/placeholder.svg"}
                  alt={trip.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute bottom-4 left-4 bg-black/70 text-white px-3 py-1 rounded-full text-lg font-bold">
                  {trip.price}
                </div>
              </div>

              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-xl">{trip.title}</CardTitle>
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm font-medium">{trip.rating}</span>
                  </div>
                </div>

                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    <span>{trip.duration}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="w-4 h-4" />
                    <span>{trip.capacity}</span>
                  </div>
                </div>
              </CardHeader>

              <CardContent>
                <div className="space-y-3 mb-6">
                  {trip.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-primary rounded-full" />
                      <span className="text-sm">{feature}</span>
                    </div>
                  ))}
                </div>

                <Button className="w-full">
                  احجز الآن
                  <Calendar className="w-4 h-4 mr-2" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
