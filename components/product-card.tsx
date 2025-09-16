"use client"

import type React from "react"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Heart, ShoppingCart, Star, Eye } from "lucide-react"
import { useCart, type Product } from "@/contexts/cart-context"
import Link from "next/link"

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const { state, dispatch } = useCart()

  const isFavorite = state.favorites.some((fav) => fav.id === product.id)
  const cartItem = state.items.find((item) => item.id === product.id)

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    dispatch({ type: "ADD_TO_CART", product })
  }

  const handleToggleFavorite = (e: React.MouseEvent) => {
    e.preventDefault()
    dispatch({ type: "TOGGLE_FAVORITE", product })
  }

  const discountPercentage = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0

  return (
    <Card className="group relative overflow-hidden hover:shadow-xl transition-all duration-300 bg-white border-gray-100">
      {/* Discount Badge */}
      {discountPercentage > 0 && (
        <Badge className="absolute top-3 left-3 z-10 bg-orange-500 hover:bg-orange-600 text-white">
          -{discountPercentage}%
        </Badge>
      )}

      {/* Stock Status */}
      {!product.inStock && (
        <Badge variant="destructive" className="absolute top-3 right-3 z-10">
          نفد المخزون
        </Badge>
      )}

      {/* Product Image */}
      <div className="relative overflow-hidden bg-gray-50">
        <img
          src={product.image || "/placeholder.svg"}
          alt={product.name}
          className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
        />

        {/* Overlay Actions */}
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2">
          <Button size="sm" variant="secondary" className="bg-white/90 hover:bg-white text-gray-900" asChild>
            <Link href={`/product/${product.id}`}>
              <Eye className="w-4 h-4 ml-1" />
              عرض سريع
            </Link>
          </Button>
        </div>

        {/* Favorite Button */}
        <Button
          size="sm"
          variant="ghost"
          className={`absolute top-3 right-3 p-2 rounded-full transition-all duration-200 ${
            isFavorite
              ? "bg-red-500 text-white hover:bg-red-600"
              : "bg-white/80 text-gray-600 hover:bg-white hover:text-red-500"
          }`}
          onClick={handleToggleFavorite}
        >
          <Heart className={`w-4 h-4 ${isFavorite ? "fill-current" : ""}`} />
        </Button>
      </div>

      <CardContent className="p-4">
        {/* Category */}
        <p className="text-sm text-blue-600 font-medium mb-1">{product.category}</p>

        {/* Product Name */}
        <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors">
          <Link href={`/product/${product.id}`}>{product.name}</Link>
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-1 mb-3">
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${
                  i < Math.floor(product.rating) ? "text-yellow-400 fill-current" : "text-gray-300"
                }`}
              />
            ))}
          </div>
          <span className="text-sm text-gray-600">({product.reviews})</span>
        </div>

        {/* Price */}
        <div className="flex items-center gap-2 mb-4">
          <span className="text-xl font-bold text-gray-900">{product.price} ر.س</span>
          {product.originalPrice && (
            <span className="text-sm text-gray-500 line-through">{product.originalPrice} ر.س</span>
          )}
        </div>

        {/* Add to Cart Button */}
        <Button
          className={`w-full transition-all duration-200 ${
            product.inStock
              ? "bg-blue-600 hover:bg-blue-700 text-white"
              : "bg-gray-300 text-gray-500 cursor-not-allowed"
          }`}
          onClick={handleAddToCart}
          disabled={!product.inStock}
        >
          {cartItem ? (
            <>
              <ShoppingCart className="w-4 h-4 ml-2" />
              في السلة ({cartItem.quantity})
            </>
          ) : (
            <>
              <ShoppingCart className="w-4 h-4 ml-2" />
              {product.inStock ? "أضف للسلة" : "غير متوفر"}
            </>
          )}
        </Button>
      </CardContent>
    </Card>
  )
}
