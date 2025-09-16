import { Card, CardContent } from "@/components/ui/card"
import { Target, Users, Award, Compass } from "lucide-react"

export function AboutSection() {
  const features = [
    {
      icon: Target,
      title: "رؤيتنا",
      description: "جعل الصيد ليس مجرد هواية بل أسلوب حياة متكامل",
    },
    {
      icon: Users,
      title: "مجتمعنا",
      description: "أكثر من 10,000 صياد يثقون في خدماتنا ومنتجاتنا",
    },
    {
      icon: Award,
      title: "خبرتنا",
      description: "أكثر من 15 عاماً في عالم الصيد والرحلات البحرية",
    },
    {
      icon: Compass,
      title: "مهمتنا",
      description: "توفير أفضل المعدات وأجمل التجارب البحرية",
    },
  ]

  return (
    <section id="about" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">من نحن</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-balance">
            Fishing Hub Abo3lm ليس مجرد متجر، بل منصة متكاملة تجمع بين شغف الصيد وحب المغامرة البحرية. نحن نؤمن أن كل
            رحلة صيد هي قصة جديدة تستحق أن تُروى.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground text-balance">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
