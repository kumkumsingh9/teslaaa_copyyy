import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Users, Target, Award, Globe, ArrowRight } from "lucide-react"

const stats = [
  { label: "Countries Served", value: "90+", icon: Globe },
  { label: "Team Members", value: "120,000+", icon: Users },
  { label: "Years of Experience", value: "175+", icon: Award },
  { label: "Projects Completed", value: "10,000+", icon: Target },
]

const values = [
  {
    title: "Innovation",
    description: "Pioneering cutting-edge technologies that shape the future of energy",
    icon: "🚀",
  },
  {
    title: "Sustainability",
    description: "Committed to environmental responsibility and sustainable practices",
    icon: "🌱",
  },
  {
    title: "Excellence",
    description: "Delivering superior quality and performance in everything we do",
    icon: "⭐",
  },
  {
    title: "Partnership",
    description: "Building lasting relationships with clients, communities, and stakeholders",
    icon: "🤝",
  },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        {/* Managing Director Message Section */}
        <section className="py-20 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div className="flex justify-center">
                <img
                  src="/placeholder-user.jpg"
                  alt="Managing Director"
                  className="rounded-xl shadow-lg border-4 border-blue-700 max-w-md w-full"
                  style={{ minHeight: "350px", objectFit: "cover" }}
                />
              </div>
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-4">Message from the Managing Director</h2>
                <hr className="mb-6 w-24 border-blue-700" />
                <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                  Driving innovation for over five decades, we've evolved from our 1972 origins to become a powerhouse in transformer manufacturing. We engineer Power Transformers up to 200 MVA, 220 kV Class and, through our sister concern, specialize in Inverter Duty Transformers (IDTs) up to 20 MVA.<br /><br />
                  We have also established a sister concern focused exclusively on Inverter Duty Transformers (IDTs), currently producing up to 20 MVA.
                </p>
                <p className="text-lg text-blue-700 font-semibold mb-4">Visit Tesla Power Ltd</p>
                <p className="text-xl font-bold">JAIDEEP JAIN</p>
                <p className="text-md text-muted-foreground">MD – Tesla Transformers Group</p>
              </div>
            </div>
          </div>
        </section>

        {/* Mission & Vision Section */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="border-4 border-blue-700 rounded-xl p-8 bg-white shadow-md">
                <h2 className="text-3xl font-bold text-blue-700 text-center mb-2">OUR MISSION</h2>
                <hr className="mb-6 w-24 mx-auto border-blue-700" />
                <p className="text-lg text-center text-muted-foreground">
                  Our mission is to profitably meet the needs of our customers through Focused, Innovative, High Quality products accompanied by the best customer service in our industry while being recognized as a trusted, reliable supplier and employer achieving steady growth by retaining our customers and discovering new business opportunities
                </p>
              </div>
              <div className="border-4 border-blue-700 rounded-xl p-8 bg-white shadow-md">
                <h2 className="text-3xl font-bold text-blue-700 text-center mb-2">OUR VISION</h2>
                <hr className="mb-6 w-24 mx-auto border-blue-700" />
                <p className="text-lg text-center text-muted-foreground">
                  Our vision is to become a world class Organization and to manufacture world class equipment's with total focus on customer satisfaction.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
