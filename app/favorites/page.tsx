"use client"

import { useCart } from "@/contexts/cart-context"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ProductCard } from "@/components/product-card"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Heart, ArrowRight, ShoppingBag } from "lucide-react"
import Link from "next/link"

export default function FavoritesPage() {
  const { state, dispatch } = useCart()

  const clearFavorites = () => {
    state.favorites.forEach((product) => {
      dispatch({ type: "TOGGLE_FAVORITE", product })
    })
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
          <span className="text-gray-900 font-medium">المفضلة</span>
        </nav>

        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">منتجاتي المفضلة</h1>
            <p className="text-gray-600">
              {state.favorites.length > 0
                ? `${state.favorites.length} منتج في قائمة المفضلة`
                : "لا توجد منتجات في قائمة المفضلة"}
            </p>
          </div>
          {state.favorites.length > 0 && (
            <Button
              variant="outline"
              onClick={clearFavorites}
              className="text-red-600 border-red-200 hover:bg-red-50 bg-transparent"
            >
              <Heart className="w-4 h-4 ml-2" />
              إزالة الكل
            </Button>
          )}
        </div>

        {state.favorites.length === 0 ? (
          <Card className="text-center py-16">
            <CardContent>
              <Heart className="w-24 h-24 text-gray-300 mx-auto mb-6" />
              <h2 className="text-2xl font-bold text-gray-900 mb-4">لا توجد منتجات مفضلة</h2>
              <p className="text-gray-600 mb-8 max-w-md mx-auto">
                لم تقم بإضافة أي منتجات إلى قائمة المفضلة بعد. ابدأ بتصفح منتجاتنا وأضف ما يعجبك إلى المفضلة.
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
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8">
              {state.favorites.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            {/* Recommendations */}
            <Card className="bg-gradient-to-r from-blue-50 to-orange-50 border-blue-200">
              <CardContent className="p-8 text-center">
                <ShoppingBag className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-2">اكتشف المزيد من المنتجات</h3>
                <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
                  تصفح مجموعتنا الكاملة من معدات الصيد عالية الجودة واكتشف منتجات جديدة قد تعجبك
                </p>
                <div className="flex flex-wrap justify-center gap-4">
                  <Button asChild variant="outline" className="bg-white">
                    <Link href="/#shop">جميع المنتجات</Link>
                  </Button>
                  <Button asChild className="bg-blue-600 hover:bg-blue-700">
                    <Link href="/cart">عرض السلة ({state.items.reduce((sum, item) => sum + item.quantity, 0)})</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </>
        )}
      </main>

      <Footer />
    </div>
  )
}
