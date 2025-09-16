import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Calendar, User, ArrowLeft, BookOpen } from "lucide-react"

export function BlogSection() {
  const articles = [
    {
      title: "أفضل أوقات الصيد في البحر الأحمر",
      excerpt: "دليل شامل لأفضل الأوقات والمواسم للصيد في البحر الأحمر مع نصائح من الخبراء",
      image: "/placeholder.svg?height=200&width=300",
      author: "كابتن أحمد",
      date: "15 ديسمبر 2024",
      category: "نصائح الصيد",
      readTime: "5 دقائق",
    },
    {
      title: "كيفية اختيار العدة المناسبة للمبتدئين",
      excerpt: "نصائح مهمة للمبتدئين في عالم الصيد لاختيار المعدات المناسبة وتجنب الأخطاء الشائعة",
      image: "/placeholder.svg?height=200&width=300",
      author: "محمد الخبير",
      date: "12 ديسمبر 2024",
      category: "للمبتدئين",
      readTime: "7 دقائق",
    },
    {
      title: "تقنيات الصيد الحديثة والتكنولوجيا",
      excerpt: "استكشف أحدث التقنيات في عالم الصيد وكيف تساعدك التكنولوجيا في تحسين نتائجك",
      image: "/placeholder.svg?height=200&width=300",
      author: "د. سارة البحري",
      date: "10 ديسمبر 2024",
      category: "تقنيات",
      readTime: "6 دقائق",
    },
    {
      title: "أسرار الطعوم الطبيعية والاصطناعية",
      excerpt: "تعرف على أفضل أنواع الطعوم ومتى تستخدم كل نوع لضمان صيد ناجح",
      image: "/placeholder.svg?height=200&width=300",
      author: "كابتن خالد",
      date: "8 ديسمبر 2024",
      category: "طعوم",
      readTime: "4 دقائق",
    },
    {
      title: "رحلات الصيد العائلية: نصائح للنجاح",
      excerpt: "كيف تخطط لرحلة صيد عائلية ممتعة وآمنة مع نصائح لإشراك الأطفال",
      image: "/placeholder.svg?height=200&width=300",
      author: "أم محمد",
      date: "5 ديسمبر 2024",
      category: "عائلي",
      readTime: "5 دقائق",
    },
    {
      title: "الحفاظ على البيئة البحرية أثناء الصيد",
      excerpt: "أهمية الصيد المستدام وكيف نحافظ على البيئة البحرية للأجيال القادمة",
      image: "/placeholder.svg?height=200&width=300",
      author: "د. أحمد البيئي",
      date: "3 ديسمبر 2024",
      category: "بيئة",
      readTime: "8 دقائق",
    },
  ]

  return (
    <section id="blog" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">مدونة ونصائح الصيد</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-balance">
            تعلم من خبراء الصيد واكتشف أحدث التقنيات والنصائح لتحسين مهاراتك
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((article, index) => (
            <Card key={index} className="group hover:shadow-xl transition-all duration-300 overflow-hidden">
              <div className="relative overflow-hidden">
                <img
                  src={article.image || "/placeholder.svg"}
                  alt={article.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <Badge className="absolute top-4 right-4 bg-accent text-accent-foreground">{article.category}</Badge>
              </div>

              <CardHeader>
                <CardTitle className="text-lg leading-tight text-balance group-hover:text-primary transition-colors">
                  {article.title}
                </CardTitle>
                <p className="text-sm text-muted-foreground text-balance">{article.excerpt}</p>
              </CardHeader>

              <CardContent>
                <div className="flex items-center justify-between text-xs text-muted-foreground mb-4">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1">
                      <User className="w-3 h-3" />
                      <span>{article.author}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      <span>{article.date}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <BookOpen className="w-3 h-3" />
                    <span>{article.readTime}</span>
                  </div>
                </div>

                <Button variant="outline" className="w-full group bg-transparent">
                  اقرأ المقال
                  <ArrowLeft className="w-4 h-4 mr-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button size="lg">
            عرض جميع المقالات
            <BookOpen className="w-5 h-5 mr-2" />
          </Button>
        </div>
      </div>
    </section>
  )
}
