import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function EnergyTransitionStrategiesPage() {
  const strategies = [
    {
      title: "Transform Conventional Power",
      description: "Modernizing existing power infrastructure for cleaner, more efficient operation",
      details: [
        "Gas turbine efficiency improvements",
        "Hydrogen-ready power plants",
        "Carbon capture and storage",
        "Flexible operation capabilities",
      ],
      color: "bg-blue-500",
    },
    {
      title: "Scale Renewable Energy",
      description: "Accelerating deployment of wind, solar, and other renewable energy sources",
      details: [
        "Offshore wind development",
        "Solar power integration",
        "Energy storage solutions",
        "Grid stability technologies",
      ],
      color: "bg-green-500",
    },
    {
      title: "Electrify Industries",
      description: "Supporting industrial sectors in transitioning to electric-powered processes",
      details: [
        "Industrial heat pumps",
        "Electric process heating",
        "Energy efficiency optimization",
        "Demand response systems",
      ],
      color: "bg-purple-500",
    },
    {
      title: "Develop Green Molecules",
      description: "Creating sustainable fuels and chemicals for hard-to-electrify sectors",
      details: [
        "Green hydrogen production",
        "Synthetic fuel development",
        "Ammonia and methanol",
        "Carbon-to-value technologies",
      ],
      color: "bg-teal-500",
    },
    {
      title: "Strengthen Energy Infrastructure",
      description: "Building resilient grids and transmission systems for the energy transition",
      details: ["Smart grid technologies", "HVDC transmission", "Grid flexibility solutions", "Cybersecurity measures"],
      color: "bg-orange-500",
    },
  ]

  return (
    <div className="min-h-screen">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-blue-600 to-green-600 text-white py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-5xl font-bold mb-6 text-balance">Energy Transition Strategies</h1>
              <p className="text-xl mb-8 text-blue-100 text-pretty">
                Five critical focus areas that serve as essential pillars to support and drive the global energy
                transition
              </p>
              <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100">
                Download Strategy Guide
              </Button>
            </div>
          </div>
        </section>

        {/* Strategies Grid */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Five Strategic Pillars</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                These interconnected strategies work together to create a comprehensive approach to energy transition
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-8 mb-16">
              {strategies.map((strategy, index) => (
                <Card key={index} className="group hover:shadow-lg transition-all hover:-translate-y-1">
                  <CardHeader>
                    <div className="flex items-center gap-4 mb-2">
                      <div className={`w-4 h-4 rounded-full ${strategy.color}`}></div>
                      <CardTitle className="text-xl group-hover:text-secondary transition-colors">
                        {strategy.title}
                      </CardTitle>
                    </div>
                    <CardDescription className="text-base">{strategy.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 mb-4">
                      {strategy.details.map((detail, idx) => (
                        <li key={idx} className="flex items-center text-sm text-gray-600">
                          <div className="w-2 h-2 bg-secondary rounded-full mr-3"></div>
                          {detail}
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

            {/* Integration Message */}
            <div className="bg-gray-50 rounded-lg p-8 text-center">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Integrated Approach</h3>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                These five strategies are not standalone solutions but interconnected approaches that work together.
                Success in the energy transition requires coordinated action across all these areas, tailored to
                regional needs and capabilities.
              </p>
            </div>
          </div>
        </section>

        {/* Case Studies */}
        <section className="bg-secondary text-secondary-foreground py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Strategy in Action</h2>
              <p className="text-xl text-secondary-foreground/90">
                Real-world examples of our energy transition strategies being implemented globally
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <Card className="bg-secondary-foreground/10 border-secondary-foreground/20">
                <CardHeader>
                  <CardTitle className="text-secondary-foreground">Hydrogen in Alabama</CardTitle>
                  <CardDescription className="text-secondary-foreground/80">
                    Testing 38% hydrogen blend in gas turbines
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-secondary-foreground/90">
                    At Constellation's natural gas plant in Hillabee, Alabama, successful testing of safe operation on a
                    38% hydrogen blend demonstrates the potential for transforming conventional power.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-secondary-foreground/10 border-secondary-foreground/20">
                <CardHeader>
                  <CardTitle className="text-secondary-foreground">Berlin Electrolyzer</CardTitle>
                  <CardDescription className="text-secondary-foreground/80">
                    World's first automated gigawatt facility
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-secondary-foreground/90">
                    The gigawatt electrolyzer plant in Berlin is the first in the world to be highly automated with
                    robotics and digitalization, advancing green molecule production.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-secondary-foreground/10 border-secondary-foreground/20">
                <CardHeader>
                  <CardTitle className="text-secondary-foreground">Denmark eMethanol</CardTitle>
                  <CardDescription className="text-secondary-foreground/80">
                    First large-scale commercial facility
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-secondary-foreground/90">
                    The world's first large-scale commercial eMethanol production facility being built in Kassø,
                    Denmark, showcases innovation in sustainable fuel development.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Ready to Implement These Strategies?</h2>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Our experts can help you develop and implement the right energy transition strategy for your organization
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-secondary hover:bg-secondary/90">
                Schedule Consultation
              </Button>
              <Button size="lg" variant="outline">
                Download Resources
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
