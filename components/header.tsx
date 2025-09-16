"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Menu,
  Phone,
  Mail,
  ShoppingCart,
  Heart,
  Search,
  User,
  ChevronDown,
  Fish,
  Anchor,
  Waves,
  MapPin,
  BookOpen,
  Users,
} from "lucide-react"
import { useState } from "react"
import { useCart } from "@/contexts/cart-context"
import Link from "next/link"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)

  const { state, dispatch } = useCart()
  const totalItems = state.items.reduce((sum, item) => sum + item.quantity, 0)
  const totalFavorites = state.favorites.length

  const toggleCart = () => {
    dispatch({ type: "TOGGLE_CART" })
  }

  const categories = [
    {
      name: "معدات الصيد",
      icon: Fish,
      items: ["صنارات الصيد", "بكرات الصيد", "خيوط الصيد", "خطاطيف", "طعوم صناعية", "شباك الصيد"],
    },
    {
      name: "الرحلات البحرية",
      icon: Anchor,
      items: ["رحلات يومية", "رحلات متعددة الأيام", "رحلات خاصة", "رحلات جماعية", "رحلات تعليمية"],
    },
    {
      name: "أماكن الصيد",
      icon: MapPin,
      items: ["البحر الأحمر", "البحر المتوسط", "النيل", "البحيرات", "الخلجان"],
    },
    {
      name: "القوارب",
      icon: Waves,
      items: ["استئجار قوارب", "قوارب صيد", "يخوت", "قوارب سريعة", "قوارب تقليدية"],
    },
  ]

  return (
    <header className="bg-white shadow-lg sticky top-0 z-50 border-b-2 border-blue-100">
      {/* Top Bar */}
      <div className="bg-blue-600 text-white py-2">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <span>+20 000 000 000</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <span>info@fishinghub.com</span>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <span>شحن مجاني للطلبات أكثر من 300 جنيه</span>
              <Button variant="ghost" size="sm" className="text-white hover:text-blue-200 hover:bg-blue-700">
                English
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-orange-500 rounded-full flex items-center justify-center">
              <Fish className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="text-2xl font-bold text-blue-600">Fishing Hub</div>
              <div className="text-sm text-orange-500 font-medium">أبو علم للصيد</div>
            </div>
          </Link>

          {/* Search Bar */}
          <div className="hidden lg:flex flex-1 max-w-xl mx-8">
            <div className="relative w-full">
              <input
                type="text"
                placeholder="ابحث عن المنتجات والرحلات..."
                className="w-full px-4 py-3 pr-12 border-2 border-blue-200 rounded-full focus:border-orange-400 focus:outline-none text-right"
              />
              <Button
                size="sm"
                className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-orange-500 hover:bg-orange-600"
              >
                <Search className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-4">
            {/* User Account */}
            <Button
              variant="ghost"
              size="sm"
              className="hidden md:flex items-center gap-2 text-blue-600 hover:text-orange-500"
              asChild
            >
              <Link href="/profile">
                <User className="w-5 h-5" />
                <span>حسابي</span>
              </Link>
            </Button>

            {/* Favorites */}
            <Button variant="ghost" size="sm" className="relative text-blue-600 hover:text-orange-500" asChild>
              <Link href="/favorites">
                <Heart className="w-5 h-5" />
                {totalFavorites > 0 && (
                  <Badge className="absolute -top-2 -right-2 bg-orange-500 text-white text-xs px-1.5 py-0.5 rounded-full">
                    {totalFavorites}
                  </Badge>
                )}
              </Link>
            </Button>

            {/* Cart */}
            <Button
              variant="ghost"
              size="sm"
              className="relative text-blue-600 hover:text-orange-500"
              onClick={toggleCart}
            >
              <ShoppingCart className="w-5 h-5" />
              {totalItems > 0 && (
                <Badge className="absolute -top-2 -right-2 bg-orange-500 text-white text-xs px-1.5 py-0.5 rounded-full">
                  {totalItems}
                </Badge>
              )}
            </Button>

            {/* Mobile Menu */}
            <Button
              variant="ghost"
              size="sm"
              className="md:hidden text-blue-600"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <Menu className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="bg-blue-50 border-t border-blue-100">
        <div className="container mx-auto px-4">
          <nav className="hidden md:flex items-center justify-center gap-8 py-3">
            {categories.map((category) => (
              <div
                key={category.name}
                className="relative"
                onMouseEnter={() => setActiveDropdown(category.name)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <button className="flex items-center gap-2 px-4 py-2 text-blue-700 hover:text-orange-500 font-medium transition-colors">
                  <category.icon className="w-4 h-4" />
                  <span>{category.name}</span>
                  <ChevronDown className="w-4 h-4" />
                </button>

                {/* Dropdown */}
                {activeDropdown === category.name && (
                  <div className="absolute top-full right-0 mt-1 w-64 bg-white rounded-lg shadow-xl border border-blue-100 py-2 z-50">
                    {category.items.map((item) => (
                      <a
                        key={item}
                        href="#"
                        className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-orange-500 transition-colors text-right"
                      >
                        {item}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {/* Additional Links */}
            <a
              href="#community"
              className="flex items-center gap-2 px-4 py-2 text-blue-700 hover:text-orange-500 font-medium transition-colors"
            >
              <Users className="w-4 h-4" />
              <span>المجتمع</span>
            </a>
            <a
              href="#blog"
              className="flex items-center gap-2 px-4 py-2 text-blue-700 hover:text-orange-500 font-medium transition-colors"
            >
              <BookOpen className="w-4 h-4" />
              <span>المدونة</span>
            </a>
          </nav>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-blue-100">
          <div className="container mx-auto px-4 py-4">
            {/* Mobile Search */}
            <div className="mb-4">
              <div className="relative">
                <input
                  type="text"
                  placeholder="ابحث..."
                  className="w-full px-4 py-2 pr-10 border border-blue-200 rounded-lg focus:border-orange-400 focus:outline-none text-right"
                />
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              </div>
            </div>

            {/* Mobile Categories */}
            <div className="space-y-2">
              {categories.map((category) => (
                <div key={category.name} className="border-b border-blue-100 pb-2">
                  <div className="flex items-center gap-2 font-medium text-blue-700 mb-2">
                    <category.icon className="w-4 h-4" />
                    <span>{category.name}</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 pr-6">
                    {category.items.map((item) => (
                      <a key={item} href="#" className="text-sm text-gray-600 hover:text-orange-500">
                        {item}
                      </a>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
