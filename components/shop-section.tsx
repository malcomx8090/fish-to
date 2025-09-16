import { ProductCard } from "./product-card"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import type { Product } from "@/contexts/cart-context"

export function ShopSection() {
  // Sample products data
  const featuredProducts: Product[] = [
    {
      id: "1",
      name: "عود صيد احترافي كاربون فايبر 3.6 متر",
      price: 450,
      originalPrice: 550,
      image: "/placeholder.svg?height=300&width=300",
      category: "أعواد الصيد",
      description: "عود صيد عالي الجودة مصنوع من الكاربون فايبر",
      rating: 4.8,
      reviews: 124,
      inStock: true,
    },
    {
      id: "2",
      name: "ماكينة صيد شيمانو سترادك 4000",
      price: 890,
      originalPrice: 1050,
      image: "/placeholder.svg?height=300&width=300",
      category: "ماكينات الصيد",
      description: "ماكينة صيد متطورة من شيمانو للصيد الاحترافي",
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
      description: "طعم اصطناعي عالي الجودة لجذب الأسماك",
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
      description: "خيط صيد عالي المقاومة للأسماك الكبيرة",
      rating: 4.7,
      reviews: 156,
      inStock: false,
    },
    {
      id: "5",
      name: "سترة صيد مقاومة للماء",
      price: 320,
      image: "/placeholder.svg?height=300&width=300",
      category: "ملابس الصيد",
      description: "سترة عملية مقاومة للماء مع جيوب متعددة",
      rating: 4.6,
      reviews: 43,
      inStock: true,
    },
    {
      id: "6",
      name: "صندوق عدة صيد منظم",
      price: 180,
      image: "/placeholder.svg?height=300&width=300",
      category: "إكسسوارات",
      description: "صندوق منظم لحفظ جميع أدوات الصيد",
      rating: 4.4,
      reviews: 92,
      inStock: true,
    },
  ]

  return (
    <section id="shop" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance text-gray-900">متجرنا الإلكتروني</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto text-balance">
            اكتشف مجموعتنا الواسعة من معدات الصيد عالية الجودة من أفضل العلامات التجارية العالمية
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="text-center">
          <Button size="lg" className="px-8 bg-blue-600 hover:bg-blue-700 text-white">
            عرض جميع المنتجات
            <ArrowLeft className="w-5 h-5 mr-2" />
          </Button>
        </div>
      </div>
    </section>
  )
}
