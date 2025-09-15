import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Calendar, ArrowRight } from "lucide-react"

const newsItems = [
  {
    date: "September 5, 2025",
    category: "Investment",
    title: "Energy Solutions invests €220 million in German transformer factory",
    description:
      "Major investment in manufacturing capabilities to support growing demand for renewable energy infrastructure and grid modernization projects.",
    image: "/placeholder-5rntu.png",
  },
  {
    date: "August 6, 2025",
    category: "Financial Results",
    title: "Strong quarterly results positions Energy Solutions towards upper guidance range",
    description:
      "Exceptional performance across all business segments drives confidence in full-year outlook and sustainable growth trajectory.",
    image: "/placeholder-ui7b8.png",
  },
  {
    date: "July 30, 2025",
    category: "Corporate News",
    title: "Dividend restriction lifted for FY 2025 following strong performance",
    description:
      "Improved financial position and operational excellence enable return to shareholder distributions ahead of schedule.",
    image: "/placeholder-zsv7e.png",
  },
]

export function NewsSection() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Latest News</h2>
            <p className="text-xl text-muted-foreground max-w-2xl">
              Stay updated with our latest developments, innovations, and industry insights
            </p>
          </div>
          <Button variant="outline" className="mt-6 md:mt-0 bg-transparent">
            More Press Releases
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {newsItems.map((item, index) => (
            <Card key={index} className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <div className="aspect-video overflow-hidden rounded-t-lg">
                <img
                  src={item.image || "/placeholder.svg"}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <CardHeader>
                <div className="flex items-center justify-between mb-2">
                  <Badge variant="secondary">{item.category}</Badge>
                  <div className="flex items-center text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4 mr-1" />
                    {item.date}
                  </div>
                </div>
                <CardTitle className="text-xl leading-tight group-hover:text-secondary transition-colors">
                  {item.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base mb-4">{item.description}</CardDescription>
                <Button variant="ghost" className="p-0 h-auto font-semibold text-secondary hover:text-secondary/80">
                  Read More
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
