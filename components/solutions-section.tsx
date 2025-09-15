import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Wind, Zap, Battery, Factory, ArrowRight } from "lucide-react"

const solutions = [
  {
    icon: Wind,
    title: "Renewable Energy",
    description: "Advanced wind, solar, and hydroelectric power generation systems for sustainable energy production.",
    features: ["Wind Turbines", "Solar Panels", "Hydroelectric Systems"],
    image: "/placeholder-0ugsw.png",
  },
  {
    icon: Zap,
    title: "Smart Grid Technology",
    description: "Intelligent grid infrastructure that optimizes energy distribution and enhances reliability.",
    features: ["Grid Automation", "Smart Meters", "Load Management"],
    image: "/placeholder-oj0t0.png",
  },
  {
    icon: Battery,
    title: "Energy Storage",
    description: "Cutting-edge battery and storage solutions for grid stability and renewable energy integration.",
    features: ["Battery Systems", "Grid Storage", "Backup Power"],
    image: "/large-scale-battery-storage.png",
  },
  {
    icon: Factory,
    title: "Industrial Solutions",
    description: "Comprehensive energy solutions tailored for manufacturing and industrial applications.",
    features: ["Process Optimization", "Energy Efficiency", "Automation"],
    image: "/placeholder-qof14.png",
  },
]

export function SolutionsSection() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-balance">
            Comprehensive Energy Solutions
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            We support companies and countries to reduce emissions across the energy landscape — for a more reliable,
            affordable and sustainable energy system.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {solutions.map((solution, index) => {
            const Icon = solution.icon
            return (
              <Card key={index} className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                <div className="aspect-video overflow-hidden rounded-t-lg">
                  <img
                    src={solution.image || "/placeholder.svg"}
                    alt={solution.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 bg-secondary/10 rounded-lg">
                      <Icon className="h-6 w-6 text-secondary" />
                    </div>
                    <CardTitle className="text-xl">{solution.title}</CardTitle>
                  </div>
                  <CardDescription className="text-base">{solution.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 mb-4">
                    {solution.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center text-sm text-muted-foreground">
                        <div className="w-1.5 h-1.5 bg-secondary rounded-full mr-3" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button
                    variant="ghost"
                    className="w-full group-hover:bg-secondary group-hover:text-secondary-foreground transition-colors"
                  >
                    Learn More
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            )
          })}
        </div>

        <div className="text-center">
          <Button size="lg" className="bg-primary hover:bg-primary/90">
            Discover All Solutions
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
  )
}
