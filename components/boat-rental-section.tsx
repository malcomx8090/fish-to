import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Users, Fuel, Anchor, Clock } from "lucide-react"

export function BoatRentalSection() {
  const boats = [
    {
      name: "قارب الصيد الكلاسيكي",
      capacity: "4-6 أشخاص",
      length: "8 متر",
      price: "500 جنيه/يوم",
      image: "/placeholder.svg?height=300&width=400",
      features: ["محرك 40 حصان", "معدات أمان", "صندوق ثلج", "مظلة"],
      fuelIncluded: false,
    },
    {
      name: "قارب الرحلات العائلية",
      capacity: "8-10 أشخاص",
      length: "12 متر",
      price: "800 جنيه/يوم",
      image: "/placeholder.svg?height=300&width=400",
      features: ["محرك 75 حصان", "كابينة مريحة", "حمام", "مطبخ صغير", "نظام صوتي"],
      fuelIncluded: true,
      popular: true,
    },
    {
      name: "يخت الصيد الفاخر",
      capacity: "6-8 أشخاص",
      length: "15 متر",
      price: "1500 جنيه/يوم",
      image: "/placeholder.svg?height=300&width=400",
      features: ["محرك مزدوج", "كابينة فاخرة", "مطبخ كامل", "غرفة نوم", "طاقم مدرب"],
      fuelIncluded: true,
    },
  ]

  return (
    <section id="boats" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">استئجار القوارب</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-balance">
            اختر القارب المناسب لرحلتك من مجموعتنا المتنوعة من القوارب المجهزة بأحدث المعدات
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {boats.map((boat, index) => (
            <Card
              key={index}
              className={`group hover:shadow-xl transition-all duration-300 overflow-hidden ${boat.popular ? "ring-2 ring-accent" : ""}`}
            >
              {boat.popular && (
                <Badge className="absolute top-4 right-4 z-10 bg-accent text-accent-foreground">الأكثر طلباً</Badge>
              )}

              <div className="relative overflow-hidden">
                <img
                  src={boat.image || "/placeholder.svg"}
                  alt={boat.name}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute bottom-4 left-4 bg-black/70 text-white px-3 py-1 rounded-full text-lg font-bold">
                  {boat.price}
                </div>
              </div>

              <CardHeader>
                <CardTitle className="text-xl text-balance">{boat.name}</CardTitle>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Users className="w-4 h-4" />
                    <span>{boat.capacity}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Anchor className="w-4 h-4" />
                    <span>{boat.length}</span>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                <div className="space-y-2">
                  {boat.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-primary rounded-full" />
                      <span className="text-sm">{feature}</span>
                    </div>
                  ))}
                </div>

                {boat.fuelIncluded && (
                  <div className="flex items-center gap-2 text-green-600">
                    <Fuel className="w-4 h-4" />
                    <span className="text-sm font-medium">الوقود مشمول</span>
                  </div>
                )}

                <Button className="w-full">
                  احجز الآن
                  <Clock className="w-4 h-4 mr-2" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-12 bg-card rounded-lg p-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div>
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-lg font-semibold mb-2">حجز مرن</h3>
              <p className="text-sm text-muted-foreground">إمكانية الحجز لساعات أو أيام حسب احتياجك</p>
            </div>
            <div>
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-lg font-semibold mb-2">طاقم مدرب</h3>
              <p className="text-sm text-muted-foreground">طاقم محترف لضمان سلامتك ونجاح رحلتك</p>
            </div>
            <div>
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Anchor className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-lg font-semibold mb-2">معدات شاملة</h3>
              <p className="text-sm text-muted-foreground">جميع معدات الأمان والصيد مشمولة</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
