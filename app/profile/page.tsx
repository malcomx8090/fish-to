"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { User, ArrowRight, Edit, Package, Heart, MapPin, Calendar, Truck, CheckCircle, Clock } from "lucide-react"
import Link from "next/link"

export default function ProfilePage() {
  // Mock user data
  const user = {
    name: "أحمد محمد علي",
    email: "ahmed@example.com",
    phone: "+20 123 456 789",
    joinDate: "يناير 2024",
    avatar: "/placeholder.svg?height=100&width=100",
    address: {
      street: "شارع النيل 123",
      city: "القاهرة",
      country: "مصر",
      postal: "12345",
    },
  }

  // Mock orders data
  const orders = [
    {
      id: "ORD-001",
      date: "2024-03-15",
      status: "delivered",
      total: 1250.0,
      items: 3,
      products: ["عود صيد كاربون فايبر", "ماكينة شيمانو", "طعم اصطناعي"],
    },
    {
      id: "ORD-002",
      date: "2024-03-10",
      status: "shipped",
      total: 890.0,
      items: 2,
      products: ["خيط صيد قوي", "سترة صيد"],
    },
    {
      id: "ORD-003",
      date: "2024-03-05",
      status: "processing",
      total: 450.0,
      items: 1,
      products: ["صندوق عدة صيد"],
    },
  ]

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "delivered":
        return <Badge className="bg-green-100 text-green-800">تم التسليم</Badge>
      case "shipped":
        return <Badge className="bg-blue-100 text-blue-800">في الطريق</Badge>
      case "processing":
        return <Badge className="bg-orange-100 text-orange-800">قيد المعالجة</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "delivered":
        return <CheckCircle className="w-4 h-4 text-green-600" />
      case "shipped":
        return <Truck className="w-4 h-4 text-blue-600" />
      case "processing":
        return <Clock className="w-4 h-4 text-orange-600" />
      default:
        return <Package className="w-4 h-4 text-gray-600" />
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="container mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-gray-600 mb-8">
          <Link href="/" className="hover:text-blue-600">
            الرئيسية
          </Link>
          <ArrowRight className="w-4 h-4" />
          <span className="text-gray-900 font-medium">حسابي</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Profile Sidebar */}
          <div className="lg:col-span-1">
            <Card>
              <CardContent className="p-6 text-center">
                <img
                  src={user.avatar || "/placeholder.svg"}
                  alt={user.name}
                  className="w-20 h-20 rounded-full mx-auto mb-4 object-cover"
                />
                <h2 className="text-xl font-bold text-gray-900 mb-1">{user.name}</h2>
                <p className="text-gray-600 mb-2">{user.email}</p>
                <div className="flex items-center justify-center gap-1 text-sm text-gray-500 mb-4">
                  <Calendar className="w-4 h-4" />
                  <span>عضو منذ {user.joinDate}</span>
                </div>
                <Button variant="outline" className="w-full bg-transparent">
                  <Edit className="w-4 h-4 ml-2" />
                  تعديل الملف الشخصي
                </Button>
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <Card className="mt-6">
              <CardContent className="p-6">
                <h3 className="font-semibold text-gray-900 mb-4">إحصائيات سريعة</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">إجمالي الطلبات</span>
                    <span className="font-medium">{orders.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">المنتجات المفضلة</span>
                    <span className="font-medium">12</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">إجمالي المشتريات</span>
                    <span className="font-medium text-blue-600">
                      {orders.reduce((sum, order) => sum + order.total, 0).toFixed(2)} ر.س
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <Tabs defaultValue="orders" className="w-full">
              <TabsList className="grid w-full grid-cols-3 bg-white">
                <TabsTrigger value="orders" className="flex items-center gap-2">
                  <Package className="w-4 h-4" />
                  طلباتي
                </TabsTrigger>
                <TabsTrigger value="profile" className="flex items-center gap-2">
                  <User className="w-4 h-4" />
                  البيانات الشخصية
                </TabsTrigger>
                <TabsTrigger value="favorites" className="flex items-center gap-2">
                  <Heart className="w-4 h-4" />
                  المفضلة
                </TabsTrigger>
              </TabsList>

              {/* Orders Tab */}
              <TabsContent value="orders" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Package className="w-5 h-5 text-blue-600" />
                      طلباتي الأخيرة
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {orders.map((order) => (
                        <div key={order.id} className="border border-gray-200 rounded-lg p-4">
                          <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center gap-3">
                              {getStatusIcon(order.status)}
                              <div>
                                <h4 className="font-semibold text-gray-900">طلب #{order.id}</h4>
                                <p className="text-sm text-gray-600">{order.date}</p>
                              </div>
                            </div>
                            <div className="text-left">
                              {getStatusBadge(order.status)}
                              <p className="text-lg font-bold text-blue-600 mt-1">{order.total.toFixed(2)} ر.س</p>
                            </div>
                          </div>
                          <div className="text-sm text-gray-600 mb-3">
                            {order.items} منتج: {order.products.join(", ")}
                          </div>
                          <div className="flex gap-2">
                            <Button size="sm" variant="outline" className="bg-transparent">
                              عرض التفاصيل
                            </Button>
                            {order.status === "delivered" && (
                              <Button size="sm" variant="outline" className="bg-transparent">
                                إعادة الطلب
                              </Button>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Profile Tab */}
              <TabsContent value="profile" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <User className="w-5 h-5 text-blue-600" />
                      البيانات الشخصية
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="name">الاسم الكامل</Label>
                        <Input id="name" defaultValue={user.name} className="mt-1" />
                      </div>
                      <div>
                        <Label htmlFor="email">البريد الإلكتروني</Label>
                        <Input id="email" type="email" defaultValue={user.email} className="mt-1" />
                      </div>
                      <div>
                        <Label htmlFor="phone">رقم الهاتف</Label>
                        <Input id="phone" defaultValue={user.phone} className="mt-1" />
                      </div>
                      <div>
                        <Label htmlFor="birthdate">تاريخ الميلاد</Label>
                        <Input id="birthdate" type="date" className="mt-1" />
                      </div>
                    </div>

                    <Separator />

                    <div>
                      <h4 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                        <MapPin className="w-4 h-4" />
                        عنوان الشحن
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="md:col-span-2">
                          <Label htmlFor="street">الشارع</Label>
                          <Input id="street" defaultValue={user.address.street} className="mt-1" />
                        </div>
                        <div>
                          <Label htmlFor="city">المدينة</Label>
                          <Input id="city" defaultValue={user.address.city} className="mt-1" />
                        </div>
                        <div>
                          <Label htmlFor="postal">الرمز البريدي</Label>
                          <Input id="postal" defaultValue={user.address.postal} className="mt-1" />
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <Button className="bg-blue-600 hover:bg-blue-700">حفظ التغييرات</Button>
                      <Button variant="outline" className="bg-transparent">
                        إلغاء
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Favorites Tab */}
              <TabsContent value="favorites">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Heart className="w-5 h-5 text-red-500" />
                      منتجاتي المفضلة
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center py-8">
                      <Heart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                      <h3 className="text-lg font-medium text-gray-900 mb-2">لا توجد منتجات مفضلة</h3>
                      <p className="text-gray-600 mb-4">ابدأ بإضافة منتجات إلى قائمة المفضلة</p>
                      <Button asChild className="bg-blue-600 hover:bg-blue-700">
                        <Link href="/favorites">
                          عرض المفضلة
                          <ArrowRight className="w-4 h-4 mr-2" />
                        </Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
