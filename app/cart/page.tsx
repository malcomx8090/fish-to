"use client"

import { useCart } from "@/contexts/cart-context"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Plus, Minus, Trash2, ShoppingBag, ArrowRight, Truck, Shield, RotateCcw } from "lucide-react"
import Link from "next/link"

export default function CartPage() {
  const { state, dispatch } = useCart()

  const updateQuantity = (productId: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      dispatch({ type: "REMOVE_FROM_CART", productId })
    } else {
      dispatch({ type: "UPDATE_QUANTITY", productId, quantity: newQuantity })
    }
  }

  const removeItem = (productId: string) => {
    dispatch({ type: "REMOVE_FROM_CART", productId })
  }

  const clearCart = () => {
    dispatch({ type: "CLEAR_CART" })
  }

  const totalItems = state.items.reduce((sum, item) => sum + item.quantity, 0)
  const subtotal = state.items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const shipping = subtotal > 500 ? 0 : 50
  const tax = subtotal * 0.14 // 14% VAT
  const total = subtotal + shipping + tax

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
          <span className="text-gray-900 font-medium">سلة التسوق</span>
        </nav>

        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">سلة التسوق</h1>
            <p className="text-gray-600">{totalItems > 0 ? `${totalItems} منتج في سلتك` : "سلة التسوق فارغة"}</p>
          </div>
          {state.items.length > 0 && (
            <Button
              variant="outline"
              onClick={clearCart}
              className="text-red-600 border-red-200 hover:bg-red-50 bg-transparent"
            >
              <Trash2 className="w-4 h-4 ml-2" />
              إفراغ السلة
            </Button>
          )}
        </div>

        {state.items.length === 0 ? (
          <Card className="text-center py-16">
            <CardContent>
              <ShoppingBag className="w-24 h-24 text-gray-300 mx-auto mb-6" />
              <h2 className="text-2xl font-bold text-gray-900 mb-4">سلة التسوق فارغة</h2>
              <p className="text-gray-600 mb-8 max-w-md mx-auto">
                لم تقم بإضافة أي منتجات إلى سلة التسوق بعد. ابدأ بتصفح منتجاتنا المميزة.
              </p>
              <Button asChild className="bg-blue-600 hover:bg-blue-700">
                <Link href="/#shop">
                  تصفح المنتجات
                  <ArrowRight className="w-4 h-4 mr-2" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {state.items.map((item) => (
                <Card key={item.id} className="overflow-hidden">
                  <CardContent className="p-6">
                    <div className="flex gap-4">
                      <img
                        src={item.image || "/placeholder.svg"}
                        alt={item.name}
                        className="w-24 h-24 object-cover rounded-lg"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <h3 className="font-semibold text-gray-900 line-clamp-2 mb-1">{item.name}</h3>
                            <p className="text-sm text-blue-600">{item.category}</p>
                            {item.inStock ? (
                              <Badge className="bg-green-100 text-green-800 mt-1">متوفر</Badge>
                            ) : (
                              <Badge variant="destructive" className="mt-1">
                                غير متوفر
                              </Badge>
                            )}
                          </div>
                          <Button
                            size="sm"
                            variant="ghost"
                            className="text-red-500 hover:text-red-700 hover:bg-red-50"
                            onClick={() => removeItem(item.id)}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>

                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <Button
                              size="sm"
                              variant="outline"
                              className="w-8 h-8 p-0 bg-transparent"
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            >
                              <Minus className="w-3 h-3" />
                            </Button>
                            <span className="w-12 text-center font-medium">{item.quantity}</span>
                            <Button
                              size="sm"
                              variant="outline"
                              className="w-8 h-8 p-0 bg-transparent"
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            >
                              <Plus className="w-3 h-3" />
                            </Button>
                          </div>
                          <div className="text-left">
                            <div className="font-bold text-lg text-gray-900">
                              {(item.price * item.quantity).toFixed(2)} ر.س
                            </div>
                            <div className="text-sm text-gray-500">{item.price} ر.س للقطعة</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Order Summary */}
            <div className="space-y-6">
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">ملخص الطلب</h3>

                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-600">المجموع الفرعي ({totalItems} منتج)</span>
                      <span className="font-medium">{subtotal.toFixed(2)} ر.س</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">الشحن</span>
                      <span className="font-medium">
                        {shipping === 0 ? <span className="text-green-600">مجاني</span> : `${shipping} ر.س`}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">ضريبة القيمة المضافة (14%)</span>
                      <span className="font-medium">{tax.toFixed(2)} ر.س</span>
                    </div>
                    <Separator />
                    <div className="flex justify-between text-lg font-bold">
                      <span>المجموع الكلي</span>
                      <span className="text-blue-600">{total.toFixed(2)} ر.س</span>
                    </div>
                  </div>

                  {shipping > 0 && (
                    <div className="mt-4 p-3 bg-orange-50 rounded-lg">
                      <p className="text-sm text-orange-800">
                        أضف {(500 - subtotal).toFixed(2)} ر.س أخرى للحصول على شحن مجاني!
                      </p>
                    </div>
                  )}

                  <Button className="w-full mt-6 bg-blue-600 hover:bg-blue-700 text-lg py-3">
                    متابعة إلى الدفع
                    <ArrowRight className="w-5 h-5 mr-2" />
                  </Button>
                </CardContent>
              </Card>

              {/* Features */}
              <Card>
                <CardContent className="p-6">
                  <h4 className="font-semibold text-gray-900 mb-4">مميزات التسوق معنا</h4>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <Truck className="w-5 h-5 text-blue-600" />
                      <span className="text-sm text-gray-600">شحن سريع ومجاني للطلبات أكثر من 500 ر.س</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Shield className="w-5 h-5 text-green-600" />
                      <span className="text-sm text-gray-600">ضمان الجودة على جميع المنتجات</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <RotateCcw className="w-5 h-5 text-orange-600" />
                      <span className="text-sm text-gray-600">إمكانية الإرجاع خلال 30 يوم</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  )
}
