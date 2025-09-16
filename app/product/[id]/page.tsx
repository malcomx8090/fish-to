"use client"

import { useCart, type Product } from "@/contexts/cart-context"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ProductCard } from "@/components/product-card"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
import {
  Star,
  Heart,
  ShoppingCart,
  ArrowRight,
  Plus,
  Minus,
  Truck,
  Shield,
  RotateCcw,
  MessageCircle,
  Share2,
  Zap,
} from "lucide-react"
import Link from "next/link"
import { useState } from "react"

// Mock product data - in real app this would come from API/database
const getProductById = (id: string): Product => {
  return {
    id: id,
    name: "عود صيد احترافي كاربون فايبر 3.6 متر",
    price: 450,
    originalPrice: 550,
    image: "/placeholder.svg?height=500&width=500",
    category: "أعواد الصيد",
    description:
      "عود صيد عالي الجودة مصنوع من الكاربون فايبر المتطور، مصمم للصيادين المحترفين الذين يبحثون عن الأداء العالي والمتانة الفائقة.",
    rating: 4.8,
    reviews: 124,
    inStock: true,
  }
}

// Mock related products
const relatedProducts: Product[] = [
  {
    id: "2",
    name: "ماكينة صيد شيمانو سترادك 4000",
    price: 890,
    originalPrice: 1050,
    image: "/placeholder.svg?height=300&width=300",
    category: "ماكينات الصيد",
    description: "ماكينة صيد متطورة من شيمانو",
    rating: 4.9,
    reviews: 89,
    inStock: true,
  },
  {
    id: "3",
    name: "طعم اصطناعي متعدد الألوان",
    price: 85,
    image: "/placeholder.svg?height=300&width=300",
    category: "طعوم الصيد",
    description: "طعم اصطناعي عالي الجودة",
    rating: 4.5,
    reviews: 67,
    inStock: true,
  },
  {
    id: "4",
    name: "خيط صيد قوي 0.35 ملم",
    price: 120,
    originalPrice: 150,
    image: "/placeholder.svg?height=300&width=300",
    category: "خيوط وخطافات",
    description: "خيط صيد عالي المقاومة",
    rating: 4.7,
    reviews: 156,
    inStock: true,
  },
]

export default function ProductDetailsPage({ params }: { params: { id: string } }) {
  const { state, dispatch } = useCart()
  const [quantity, setQuantity] = useState(1)
  const [selectedImage, setSelectedImage] = useState(0)

  const product = getProductById(params.id)
  const isFavorite = state.favorites.some((fav) => fav.id === product.id)
  const cartItem = state.items.find((item) => item.id === product.id)

  const productImages = [
    product.image,
    "/placeholder.svg?height=500&width=500",
    "/placeholder.svg?height=500&width=500",
    "/placeholder.svg?height=500&width=500",
  ]

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      dispatch({ type: "ADD_TO_CART", product })
    }
  }

  const handleToggleFavorite = () => {
    dispatch({ type: "TOGGLE_FAVORITE", product })
  }

  const discountPercentage = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0

  const specifications = [
    { label: "الطول", value: "3.6 متر" },
    { label: "المادة", value: "كاربون فايبر عالي الجودة" },
    { label: "الوزن", value: "180 جرام" },
    { label: "عدد القطع", value: "2 قطعة" },
    { label: "قوة التحمل", value: "10-30 رطل" },
    { label: "نوع الحلقات", value: "حلقات سيراميك" },
    { label: "المقبض", value: "فلين طبيعي مع EVA" },
    { label: "بلد المنشأ", value: "اليابان" },
  ]

  const reviews = [
    {
      id: 1,
      name: "محمد أحمد",
      rating: 5,
      date: "2024-03-10",
      comment: "عود ممتاز جداً، جودة عالية ومتانة فائقة. أنصح به بشدة للصيادين المحترفين.",
    },
    {
      id: 2,
      name: "علي حسن",
      rating: 4,
      date: "2024-03-05",
      comment: "منتج جيد جداً، لكن السعر مرتفع قليلاً. الجودة تستحق الثمن.",
    },
    {
      id: 3,
      name: "أحمد سالم",
      rating: 5,
      date: "2024-02-28",
      comment: "أفضل عود صيد استخدمته على الإطلاق. خفيف الوزن وقوي جداً.",
    },
  ]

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
          <Link href="/#shop" className="hover:text-blue-600">
            المتجر
          </Link>
          <ArrowRight className="w-4 h-4" />
          <Link href="/#shop" className="hover:text-blue-600">
            {product.category}
          </Link>
          <ArrowRight className="w-4 h-4" />
          <span className="text-gray-900 font-medium line-clamp-1">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Product Images */}
          <div className="space-y-4">
            <div className="relative bg-white rounded-lg overflow-hidden border border-gray-200">
              {discountPercentage > 0 && (
                <Badge className="absolute top-4 left-4 z-10 bg-orange-500 hover:bg-orange-600 text-white">
                  -{discountPercentage}%
                </Badge>
              )}
              <img
                src={productImages[selectedImage] || "/placeholder.svg"}
                alt={product.name}
                className="w-full h-96 object-cover"
              />
            </div>
            <div className="grid grid-cols-4 gap-2">
              {productImages.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`relative bg-white rounded-lg overflow-hidden border-2 transition-colors ${
                    selectedImage === index ? "border-blue-500" : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <img
                    src={image || "/placeholder.svg"}
                    alt={`${product.name} - صورة ${index + 1}`}
                    className="w-full h-20 object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <p className="text-blue-600 font-medium mb-2">{product.category}</p>
              <h1 className="text-3xl font-bold text-gray-900 mb-4 text-balance">{product.name}</h1>

              {/* Rating */}
              <div className="flex items-center gap-4 mb-4">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${
                        i < Math.floor(product.rating) ? "text-yellow-400 fill-current" : "text-gray-300"
                      }`}
                    />
                  ))}
                  <span className="text-lg font-medium text-gray-900 mr-2">{product.rating}</span>
                </div>
                <span className="text-gray-600">({product.reviews} تقييم)</span>
              </div>

              {/* Price */}
              <div className="flex items-center gap-4 mb-6">
                <span className="text-3xl font-bold text-blue-600">{product.price} ر.س</span>
                {product.originalPrice && (
                  <span className="text-xl text-gray-500 line-through">{product.originalPrice} ر.س</span>
                )}
              </div>

              {/* Stock Status */}
              <div className="mb-6">
                {product.inStock ? (
                  <Badge className="bg-green-100 text-green-800 text-sm px-3 py-1">
                    <Zap className="w-4 h-4 ml-1" />
                    متوفر في المخزون
                  </Badge>
                ) : (
                  <Badge variant="destructive" className="text-sm px-3 py-1">
                    نفد المخزون
                  </Badge>
                )}
              </div>
            </div>

            {/* Description */}
            <div>
              <p className="text-gray-700 leading-relaxed">{product.description}</p>
            </div>

            {/* Quantity & Actions */}
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <span className="font-medium text-gray-900">الكمية:</span>
                <div className="flex items-center gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    className="w-10 h-10 p-0 bg-transparent"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  >
                    <Minus className="w-4 h-4" />
                  </Button>
                  <span className="w-12 text-center font-medium text-lg">{quantity}</span>
                  <Button
                    size="sm"
                    variant="outline"
                    className="w-10 h-10 p-0 bg-transparent"
                    onClick={() => setQuantity(quantity + 1)}
                  >
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              <div className="flex gap-4">
                <Button
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-lg py-3"
                  onClick={handleAddToCart}
                  disabled={!product.inStock}
                >
                  <ShoppingCart className="w-5 h-5 ml-2" />
                  {cartItem ? `في السلة (${cartItem.quantity})` : "أضف للسلة"}
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className={`px-4 bg-transparent ${
                    isFavorite ? "text-red-500 border-red-200 hover:bg-red-50" : "hover:text-red-500"
                  }`}
                  onClick={handleToggleFavorite}
                >
                  <Heart className={`w-5 h-5 ${isFavorite ? "fill-current" : ""}`} />
                </Button>
                <Button variant="outline" size="lg" className="px-4 bg-transparent">
                  <Share2 className="w-5 h-5" />
                </Button>
              </div>
            </div>

            {/* Features */}
            <Card className="bg-blue-50 border-blue-200">
              <CardContent className="p-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <Truck className="w-4 h-4 text-blue-600" />
                    <span>شحن مجاني +500 ر.س</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Shield className="w-4 h-4 text-green-600" />
                    <span>ضمان سنة كاملة</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <RotateCcw className="w-4 h-4 text-orange-600" />
                    <span>إرجاع خلال 30 يوم</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Product Details Tabs */}
        <Card className="mb-16">
          <Tabs defaultValue="specs" className="w-full">
            <TabsList className="grid w-full grid-cols-3 bg-gray-100">
              <TabsTrigger value="specs">المواصفات</TabsTrigger>
              <TabsTrigger value="reviews">التقييمات ({product.reviews})</TabsTrigger>
              <TabsTrigger value="shipping">الشحن والإرجاع</TabsTrigger>
            </TabsList>

            <TabsContent value="specs" className="p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">المواصفات التقنية</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {specifications.map((spec, index) => (
                  <div key={index} className="flex justify-between py-2 border-b border-gray-100">
                    <span className="font-medium text-gray-900">{spec.label}</span>
                    <span className="text-gray-600">{spec.value}</span>
                  </div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="reviews" className="p-6">
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold text-gray-900">تقييمات العملاء</h3>
                  <Button variant="outline" className="bg-transparent">
                    <MessageCircle className="w-4 h-4 ml-2" />
                    اكتب تقييم
                  </Button>
                </div>

                <div className="space-y-4">
                  {reviews.map((review) => (
                    <div key={review.id} className="border-b border-gray-100 pb-4">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <span className="font-medium text-gray-900">{review.name}</span>
                          <div className="flex">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={`w-4 h-4 ${
                                  i < review.rating ? "text-yellow-400 fill-current" : "text-gray-300"
                                }`}
                              />
                            ))}
                          </div>
                        </div>
                        <span className="text-sm text-gray-500">{review.date}</span>
                      </div>
                      <p className="text-gray-700">{review.comment}</p>
                    </div>
                  ))}
                </div>
              </div>
            </TabsContent>

            <TabsContent value="shipping" className="p-6">
              <div className="space-y-6">
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">معلومات الشحن</h4>
                  <ul className="space-y-2 text-gray-700">
                    <li>• شحن مجاني للطلبات أكثر من 500 ر.س</li>
                    <li>• التوصيل خلال 2-5 أيام عمل</li>
                    <li>• إمكانية التوصيل السريع خلال 24 ساعة (رسوم إضافية)</li>
                    <li>• التوصيل متاح في جميع أنحاء المملكة</li>
                  </ul>
                </div>
                <Separator />
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">سياسة الإرجاع</h4>
                  <ul className="space-y-2 text-gray-700">
                    <li>• إمكانية الإرجاع خلال 30 يوم من تاريخ الشراء</li>
                    <li>• المنتج يجب أن يكون في حالته الأصلية</li>
                    <li>• استرداد كامل للمبلغ أو استبدال</li>
                    <li>• الإرجاع مجاني للمنتجات المعيبة</li>
                  </ul>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </Card>

        {/* Related Products */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-8">منتجات ذات صلة</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedProducts.map((relatedProduct) => (
              <ProductCard key={relatedProduct.id} product={relatedProduct} />
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
