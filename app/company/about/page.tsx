import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-gray-900 to-blue-900 text-white py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-5xl font-bold mb-6 text-balance">About Siemens Energy</h1>
              <p className="text-xl mb-8 text-blue-100 text-pretty">
                We are a global leader in energy technology, supporting companies and countries to reduce emissions
                while making energy reliable, affordable, and sustainable
              </p>
              <Button size="lg" className="bg-secondary hover:bg-secondary/90">
                Download Company Presentation
              </Button>
            </div>
          </div>
        </section>

        {/* Mission Statement */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Mission</h2>
                <p className="text-xl text-gray-600 leading-relaxed">
                  The energy transition is the greatest challenge our generation faces. How do we reduce emissions while
                  also increasing energy supply? It is an uphill battle. And there is no silver bullet. But finding
                  solutions has always been in our DNA.
                </p>
              </div>

              <div className="bg-secondary text-secondary-foreground rounded-lg p-8 text-center">
                <h3 className="text-2xl font-bold mb-4">Let's Energize Society</h3>
                <p className="text-lg text-secondary-foreground/90">
                  Our mission is to support companies and countries with what they need to reduce greenhouse gas
                  emissions and make energy reliable, affordable, and more sustainable.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Key Stats */}
        <section className="bg-gray-50 py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Global Impact</h2>
              <p className="text-lg text-gray-600">More than 150 years of engineering excellence</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="text-4xl font-bold text-secondary mb-2">1/6</div>
                <div className="text-gray-600">Of global electricity generation is based on our technology</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-secondary mb-2">100,000</div>
                <div className="text-gray-600">Employees work as a team to energize society</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-secondary mb-2">90+</div>
                <div className="text-gray-600">Countries where we are present</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-secondary mb-2">€1B+</div>
                <div className="text-gray-600">Investment in research and development</div>
              </div>
            </div>
          </div>
        </section>

        {/* Core Values */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">What Drives Us</h2>
                <p className="text-lg text-gray-600">Four pillars that define our approach to the energy transition</p>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                <Card className="group hover:shadow-lg transition-all hover:-translate-y-1">
                  <CardHeader>
                    <CardTitle className="text-xl group-hover:text-secondary transition-colors">
                      Decarbonization through Technology
                    </CardTitle>
                    <CardDescription>Accelerating the energy transition with innovative solutions</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 mb-4">
                      We put all our energy into working with customers and partners to build sustainable energy systems
                      along the entire value chain.
                    </p>
                    <Button
                      variant="outline"
                      className="group-hover:bg-secondary group-hover:text-secondary-foreground bg-transparent"
                    >
                      Learn More
                    </Button>
                  </CardContent>
                </Card>

                <Card className="group hover:shadow-lg transition-all hover:-translate-y-1">
                  <CardHeader>
                    <CardTitle className="text-xl group-hover:text-secondary transition-colors">
                      People with Responsibility
                    </CardTitle>
                    <CardDescription>Leveraging expertise and drive of every employee</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 mb-4">
                      With a common goal to master the challenges of the energy transition, we leverage the drive, power
                      and expertise of every employee.
                    </p>
                    <Button
                      variant="outline"
                      className="group-hover:bg-secondary group-hover:text-secondary-foreground bg-transparent"
                    >
                      Learn More
                    </Button>
                  </CardContent>
                </Card>

                <Card className="group hover:shadow-lg transition-all hover:-translate-y-1">
                  <CardHeader>
                    <CardTitle className="text-xl group-hover:text-secondary transition-colors">
                      Innovation and Partnerships
                    </CardTitle>
                    <CardDescription>Joining forces to innovate sustainable solutions</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 mb-4">
                      We join forces to innovate tomorrow's sustainable energy solutions through strategic partnerships
                      and collaborative innovation.
                    </p>
                    <Button
                      variant="outline"
                      className="group-hover:bg-secondary group-hover:text-secondary-foreground bg-transparent"
                    >
                      Learn More
                    </Button>
                  </CardContent>
                </Card>

                <Card className="group hover:shadow-lg transition-all hover:-translate-y-1">
                  <CardHeader>
                    <CardTitle className="text-xl group-hover:text-secondary transition-colors">
                      Profitability as Foundation
                    </CardTitle>
                    <CardDescription>Building stable business for resilient energy systems</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 mb-4">
                      To create resilient energy systems for society, we need to be a stable and profitable business
                      that can invest in the future.
                    </p>
                    <Button
                      variant="outline"
                      className="group-hover:bg-secondary group-hover:text-secondary-foreground bg-transparent"
                    >
                      Learn More
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Heritage Section */}
        <section className="bg-gray-900 text-white py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl font-bold mb-6">150+ Years of Innovation</h2>
              <p className="text-xl text-gray-300 mb-8">
                For more than 150 years our engineers have been spearheading the electrification of the world. Today we
                are a team of 100,000 sharing the same passion, vision and values.
              </p>
              <p className="text-lg text-gray-400 mb-8">
                Our diversity makes us strong and helps us to find answers together with our partners. Located in 90
                countries, Siemens Energy operates across the whole energy landscape.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-secondary hover:bg-secondary/90">
                  Our History
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white text-white hover:bg-white hover:text-gray-900 bg-transparent"
                >
                  Leadership Team
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Global Presence */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Global Energy Landscape</h2>
              <p className="text-lg text-gray-600 mb-8">
                From conventional to renewable power, from grid technology to storage to electrifying complex industrial
                processes
              </p>

              <div className="grid md:grid-cols-3 gap-6">
                <div className="text-center p-6 bg-gray-50 rounded-lg">
                  <h3 className="font-semibold mb-2">Power Generation</h3>
                  <p className="text-sm text-gray-600">Conventional and renewable power solutions</p>
                </div>
                <div className="text-center p-6 bg-gray-50 rounded-lg">
                  <h3 className="font-semibold mb-2">Grid Technology</h3>
                  <p className="text-sm text-gray-600">Transmission and distribution infrastructure</p>
                </div>
                <div className="text-center p-6 bg-gray-50 rounded-lg">
                  <h3 className="font-semibold mb-2">Industrial Processes</h3>
                  <p className="text-sm text-gray-600">Electrifying complex industrial applications</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
