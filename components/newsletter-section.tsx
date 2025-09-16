import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Mail, Gift, Bell, Users } from "lucide-react"

export function NewsletterSection() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <Card className="bg-primary text-primary-foreground overflow-hidden">
          <CardContent className="p-0">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
              <div className="p-8 lg:p-12">
                <div className="flex items-center gap-2 mb-6">
                  <Mail className="w-8 h-8" />
                  <h2 className="text-3xl md:text-4xl font-bold">انضم إلى مجتمع الصيادين</h2>
                </div>

                <p className="text-lg mb-8 opacity-90 text-balance">
                  احصل على أحدث العروض والنصائح والأخبار من عالم الصيد مباشرة في بريدك الإلكتروني
                </p>

                <div className="space-y-4 mb-8">
                  <div className="flex items-center gap-3">
                    <Gift className="w-5 h-5" />
                    <span>عروض حصرية للمشتركين</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Bell className="w-5 h-5" />
                    <span>إشعارات بأحدث المنتجات</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Users className="w-5 h-5" />
                    <span>نصائح من خبراء الصيد</span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <Input
                    type="email"
                    placeholder="أدخل بريدك الإلكتروني"
                    className="bg-white text-black border-0 flex-1"
                  />
                  <Button variant="secondary" size="lg" className="px-8">
                    اشترك الآن
                  </Button>
                </div>

                <p className="text-sm opacity-75 mt-4">بالاشتراك، أنت توافق على سياسة الخصوصية الخاصة بنا</p>
              </div>

              <div className="relative hidden lg:block">
                <img
                  src="/placeholder.svg?height=400&width=500"
                  alt="مجتمع الصيادين"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-primary/20" />
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16 text-center">
          <div>
            <div className="text-3xl font-bold text-primary mb-2">10,000+</div>
            <div className="text-muted-foreground">عضو نشط</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-primary mb-2">500+</div>
            <div className="text-muted-foreground">رحلة شهرياً</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-primary mb-2">1,000+</div>
            <div className="text-muted-foreground">منتج متوفر</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-primary mb-2">15+</div>
            <div className="text-muted-foreground">سنة خبرة</div>
          </div>
        </div>
      </div>
    </section>
  )
}
