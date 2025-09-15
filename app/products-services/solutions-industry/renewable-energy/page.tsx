import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"

export default function RenewableEnergyPage() {
  const solutions = [
    {
      title: "Offshore Wind",
      description: "Advanced wind turbines and grid connection solutions for offshore wind farms",
      features: ["High-capacity turbines", "Grid integration", "Maintenance services", "Digital monitoring"],
    },
    {
      title: "Onshore Wind",
      description: "Efficient wind energy solutions for land-based wind power generation",
      features: ["Flexible turbine designs", "Grid connection", "Service & maintenance", "Performance optimization"],
    },
    {
      title: "Solar Power Integration",
      description: "Grid integration and storage solutions for solar power plants",
      features: ["Grid stabilization", "Energy storage", "Power conversion", "Smart grid technology"],
    },
    {
      title: "Hybrid Power Plants",
      description: "Combined renewable and conventional power generation systems",
      features: ["Wind-solar hybrid", "Storage integration", "Grid stability", "Flexible operation"],
    },
  ]

  return (
    <div className="min-h-screen">
      <Header />
      <main>
        {/* Breadcrumb */}
        <section className="py-4 bg-gray-50">
          <div className="container mx-auto px-4">
            <nav className="text-sm text-gray-600">
              <Link href="/products-services" className="hover:text-secondary">
                Products & Services
              </Link>
              <span className="mx-2">›</span>
              <Link href="/products-services/solutions-industry" className="hover:text-secondary">
                Solutions by Industry
              </Link>
              <span className="mx-2">›</span>
              <span className="text-gray-900">Renewable Energy</span>
            </nav>
          </div>
        </section>

        {/* Hero Section */}
        <section className="bg-gradient-to-br from-green-600 to-blue-600 text-white py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <Badge className="mb-4 bg-white text-green-600">Clean Energy</Badge>
              <h1 className="text-5xl font-bold mb-6 text-balance">Renewable Energy Solutions</h1>
              <p className="text-xl mb-8 text-green-100 text-pretty">
                Comprehensive wind, solar, and renewable energy solutions for sustainable power generation and grid
                integration
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-white text-green-600 hover:bg-gray-100">
                  Explore Wind Solutions
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white text-white hover:bg-white hover:text-green-600 bg-transparent"
                >
                  Contact Renewable Experts
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Solutions Grid */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Renewable Energy Solutions</h2>
              <p className="text-lg text-gray-600">
                From offshore wind farms to hybrid power plants, we provide complete renewable energy solutions
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {solutions.map((solution, index) => (
                <Card key={index} className="group hover:shadow-lg transition-all hover:-translate-y-1">
                  <CardHeader>
                    <CardTitle className="text-xl group-hover:text-secondary transition-colors">
                      {solution.title}
                    </CardTitle>
                    <CardDescription className="text-base">{solution.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 mb-4">
                      {solution.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center text-sm text-gray-600">
                          <div className="w-2 h-2 bg-secondary rounded-full mr-3"></div>
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <Button
                      variant="outline"
                      className="w-full group-hover:bg-secondary group-hover:text-secondary-foreground bg-transparent"
                    >
                      Learn More
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Siemens Gamesa Section */}
        <section className="bg-secondary text-secondary-foreground py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl font-bold mb-4">Siemens Gamesa Wind Power</h2>
              <p className="text-xl text-secondary-foreground/90 mb-8">
                Our wind power subsidiary makes Siemens Energy a global market leader for renewable energies
              </p>
              <div className="grid md:grid-cols-3 gap-6 mb-8">
                <div className="text-center">
                  <div className="text-3xl font-bold mb-2">130+ GW</div>
                  <div className="text-secondary-foreground/80">Installed Capacity Worldwide</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold mb-2">90+</div>
                  <div className="text-secondary-foreground/80">Countries with Installations</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold mb-2">25+</div>
                  <div className="text-secondary-foreground/80">Years of Experience</div>
                </div>
              </div>
              <Button
                variant="outline"
                size="lg"
                className="bg-transparent border-secondary-foreground/20 text-secondary-foreground hover:bg-secondary-foreground/10"
              >
                Explore Siemens Gamesa
              </Button>
            </div>
          </div>
        </section>

        {/* Technology Focus */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Advanced Renewable Technologies</h2>
                <p className="text-lg text-gray-600">
                  Cutting-edge innovations driving the renewable energy transition
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-2xl font-bold mb-4">Grid Integration</h3>
                  <p className="text-gray-600 mb-4">
                    Advanced grid integration technologies ensure stable and reliable renewable energy delivery to the
                    power grid, managing variability and maintaining grid stability.
                  </p>
                  <ul className="space-y-2 text-gray-600">
                    <li>• Smart grid connectivity</li>
                    <li>• Power quality management</li>
                    <li>• Grid stabilization services</li>
                    <li>• Real-time monitoring</li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-4">Energy Storage</h3>
                  <p className="text-gray-600 mb-4">
                    Integrated energy storage solutions maximize renewable energy utilization and provide grid services
                    for enhanced system reliability and flexibility.
                  </p>
                  <ul className="space-y-2 text-gray-600">
                    <li>• Battery energy storage systems</li>
                    <li>• Grid-scale storage solutions</li>
                    <li>• Frequency regulation</li>
                    <li>• Peak shaving capabilities</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-gray-900 text-white py-16">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-4">Ready to Go Renewable?</h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Partner with us to develop comprehensive renewable energy solutions tailored to your needs
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-secondary hover:bg-secondary/90">
                Contact Renewable Experts
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-gray-900 bg-transparent"
              >
                Download Renewable Guide
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
