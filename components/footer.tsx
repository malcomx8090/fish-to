import { Button } from "@/components/ui/button"
import { Facebook, Instagram, Twitter, Youtube, Phone, Mail, MapPin, MessageCircle } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-2xl font-bold mb-6">Fishing Hub Abo3lm</h3>
            <p className="mb-6 opacity-90 text-balance">
              منصة متكاملة لعالم الصيد والرحلات البحرية. نحن نجمع بين شغف الصيد وحب المغامرة البحرية.
            </p>
            <div className="flex gap-4">
              <Button size="sm" variant="secondary" className="p-2">
                <Facebook className="w-4 h-4" />
              </Button>
              <Button size="sm" variant="secondary" className="p-2">
                <Instagram className="w-4 h-4" />
              </Button>
              <Button size="sm" variant="secondary" className="p-2">
                <Twitter className="w-4 h-4" />
              </Button>
              <Button size="sm" variant="secondary" className="p-2">
                <Youtube className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6">روابط سريعة</h4>
            <ul className="space-y-3">
              <li>
                <a href="#about" className="opacity-90 hover:opacity-100 transition-opacity">
                  من نحن
                </a>
              </li>
              <li>
                <a href="#shop" className="opacity-90 hover:opacity-100 transition-opacity">
                  المتجر
                </a>
              </li>
              <li>
                <a href="#trips" className="opacity-90 hover:opacity-100 transition-opacity">
                  الرحلات
                </a>
              </li>
              <li>
                <a href="#spots" className="opacity-90 hover:opacity-100 transition-opacity">
                  أماكن الصيد
                </a>
              </li>
              <li>
                <a href="#boats" className="opacity-90 hover:opacity-100 transition-opacity">
                  استئجار القوارب
                </a>
              </li>
              <li>
                <a href="#blog" className="opacity-90 hover:opacity-100 transition-opacity">
                  المدونة
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-6">خدماتنا</h4>
            <ul className="space-y-3">
              <li className="opacity-90">بيع معدات الصيد</li>
              <li className="opacity-90">رحلات الصيد المنظمة</li>
              <li className="opacity-90">استئجار القوارب</li>
              <li className="opacity-90">دليل أماكن الصيد</li>
              <li className="opacity-90">التدريب والإرشاد</li>
              <li className="opacity-90">الصيانة والإصلاح</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-6">تواصل معنا</h4>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5" />
                <span className="opacity-90">+20 123 456 789</span>
              </div>
              <div className="flex items-center gap-3">
                <MessageCircle className="w-5 h-5" />
                <span className="opacity-90">+20 100 123 456</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5" />
                <span className="opacity-90">info@fishinghub.com</span>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 mt-1" />
                <span className="opacity-90">الغردقة، البحر الأحمر، مصر</span>
              </div>
            </div>

            <div className="mt-6">
              <h5 className="font-medium mb-3">ساعات العمل</h5>
              <p className="text-sm opacity-90">السبت - الخميس: 8:00 ص - 8:00 م</p>
              <p className="text-sm opacity-90">الجمعة: 2:00 م - 8:00 م</p>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm opacity-75">© 2024 Fishing Hub Abo3lm. جميع الحقوق محفوظة.</p>
            <div className="flex gap-6 text-sm">
              <a href="#" className="opacity-75 hover:opacity-100 transition-opacity">
                سياسة الخصوصية
              </a>
              <a href="#" className="opacity-75 hover:opacity-100 transition-opacity">
                الشروط والأحكام
              </a>
              <a href="#" className="opacity-75 hover:opacity-100 transition-opacity">
                سياسة الإرجاع
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
