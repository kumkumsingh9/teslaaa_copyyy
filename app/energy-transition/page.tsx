import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"

export default function EnergyTransitionPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-green-50 to-blue-50 py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-5xl font-bold text-gray-900 mb-6 text-balance">Driving the Energy Transition</h1>
              <p className="text-xl text-gray-600 mb-8 text-pretty">
                Discover strategies, solutions, and technologies to move the energy transition forward towards a
                sustainable, zero-carbon world
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-secondary hover:bg-secondary/90">
                  Explore Strategies
                </Button>
                <Button size="lg" variant="outline">
                  Download White Paper
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Challenge Overview */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">The Global Challenge</h2>
                <p className="text-lg text-gray-600">
                  The energy transition is one of the most pressing global challenges of our time
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-8 mb-12">
                <div className="text-center">
                  <div className="text-4xl font-bold text-red-500 mb-2">37.7B</div>
                  <div className="text-gray-600">Metric tons of CO₂ emissions in 2023</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-orange-500 mb-2">2.4°C</div>
                  <div className="text-gray-600">Predicted temperature rise by 2100</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-green-500 mb-2">2°C</div>
                  <div className="text-gray-600">Target limit for global warming</div>
                </div>
              </div>

              <div className="bg-white rounded-lg p-8 shadow-sm border">
                <p className="text-lg text-gray-700 leading-relaxed">
                  The energy transition requires a shift towards more sustainable low-carbon alternatives. At 37.7
                  billion metric tons, global energy-related CO₂ emissions reached a new record in 2023. Without
                  significant action, we're on track for a 2.4°C temperature rise by the end of the century.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="bg-gray-50 py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Benefits of Energy Transition</h2>
                <p className="text-lg text-gray-600">
                  A successful energy transition brings significant benefits to environment, economy, and quality of
                  life
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-3">
                      <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                      Economic Growth
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600">
                      New jobs and economic opportunities in renewable energy, clean technology, and sustainable
                      industries.
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-3">
                      <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                      Sustainable Development
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600">
                      Long-term sustainable development that meets present needs without compromising future
                      generations.
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-3">
                      <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                      Health & Environment
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600">
                      Reduced pollution and increased health benefits through cleaner air and reduced environmental
                      impact.
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-3">
                      <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                      Cost Reduction
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600">
                      Lower energy bills and industrial costs through efficient renewable energy systems and
                      technologies.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Strategies Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Five Energy Transition Strategies</h2>
              <p className="text-lg text-gray-600 mb-8">
                Critical focus areas that serve as essential pillars to support and drive the energy transition
              </p>
              <Link href="/energy-transition/strategies">
                <Button size="lg" className="bg-secondary hover:bg-secondary/90">
                  Explore Energy Transition Strategies
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Solutions Section */}
        <section className="bg-secondary text-secondary-foreground py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl font-bold mb-4">Energy Transition Solutions</h2>
              <p className="text-xl mb-8 text-secondary-foreground/90">
                Comprehensive products, solutions, and services helping customers make progress every day
              </p>
              <div className="grid md:grid-cols-3 gap-6 mb-8">
                <div className="text-center">
                  <h3 className="font-semibold mb-2">Energy Efficiency</h3>
                  <p className="text-sm text-secondary-foreground/80">Optimized systems for maximum efficiency</p>
                </div>
                <div className="text-center">
                  <h3 className="font-semibold mb-2">Low-Carbon Generation</h3>
                  <p className="text-sm text-secondary-foreground/80">Clean power and heat generation</p>
                </div>
                <div className="text-center">
                  <h3 className="font-semibold mb-2">Grid Modernization</h3>
                  <p className="text-sm text-secondary-foreground/80">
                    Transmission grids with minimized carbon footprint
                  </p>
                </div>
              </div>
              <Link href="/products-services/solutions-usecase">
                <Button
                  size="lg"
                  variant="outline"
                  className="bg-transparent border-secondary-foreground/20 text-secondary-foreground hover:bg-secondary-foreground/10"
                >
                  Explore Energy Transition Solutions
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Innovation Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Innovating Together</h2>
                <p className="text-lg text-gray-600">
                  More than 107 countries accounting for 82% of greenhouse gases have adopted net-zero pledges
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-xl font-semibold mb-4">Global Collaboration</h3>
                  <p className="text-gray-600 mb-4">
                    The energy transition is an immense task requiring collaboration across industries, governments, and
                    communities. We're working with countless companies worldwide to innovate energy transition
                    technologies.
                  </p>
                  <ul className="space-y-2 text-gray-600">
                    <li>• Marine sector decarbonization</li>
                    <li>• Hydrogen production facilities</li>
                    <li>• eFuels development</li>
                    <li>• Heavy industry solutions</li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-4">Investment & Financing</h3>
                  <p className="text-gray-600 mb-4">
                    In 2023, around €3 trillion was invested in energy globally, with €2 trillion directed towards clean
                    energy. Bridging the investment gap is crucial for achieving successful energy transition.
                  </p>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-semibold mb-2">New White Paper</h4>
                    <p className="text-sm text-gray-600 mb-3">
                      "Financing the energy transition: Meeting a rapidly evolving electricity demand"
                    </p>
                    <Button variant="outline" size="sm">
                      Download White Paper
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Consulting CTA */}
        <section className="bg-gray-900 text-white py-16">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-4">Energy Transition Consulting</h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Get expert guidance tailored to your specific energy transition needs and challenges
            </p>
            <Link href="/products-services/service-offerings">
              <Button size="lg" className="bg-secondary hover:bg-secondary/90">
                Discover Our Consulting Services
              </Button>
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
