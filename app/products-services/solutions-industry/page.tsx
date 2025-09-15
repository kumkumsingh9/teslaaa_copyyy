import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"

export default function SolutionsByIndustryPage() {
  const industries = [
    {
      title: "Renewables",
      description: "Wind, solar, and renewable energy solutions for sustainable power generation",
      href: "/products-services/solutions-industry/renewable-energy",
      category: "Clean Energy",
    },
    {
      title: "Power and Heat Generation",
      description: "Efficient power plants and combined heat and power solutions",
      href: "/products-services/solutions-industry/power-generation",
      category: "Power Generation",
    },
    {
      title: "Power Transmission",
      description: "Grid infrastructure and transmission solutions for reliable power delivery",
      href: "/products-services/solutions-industry/power-transmission",
      category: "Grid Infrastructure",
    },
    {
      title: "Oil and Gas",
      description: "Safe, efficient and reliable operation solutions for oil and gas industry",
      href: "/products-services/solutions-industry/oil-gas",
      category: "Energy Industry",
    },
    {
      title: "Marine",
      description: "Maritime energy solutions for shipping and offshore applications",
      href: "/products-services/solutions-industry/marine",
      category: "Maritime",
    },
    {
      title: "Data Center Power",
      description: "Reliable power solutions for critical data center operations",
      href: "/products-services/solutions-industry/data-center",
      category: "Digital Infrastructure",
    },
    {
      title: "LNG Gas Turbines",
      description: "Specialized gas turbines for liquefied natural gas applications",
      href: "/products-services/solutions-industry/lng-gas-turbines",
      category: "Specialized Solutions",
    },
    {
      title: "Offshore Fixed Gas Turbines",
      description: "Robust gas turbines for fixed offshore platforms",
      href: "/products-services/solutions-industry/offshore-fixed-gas-turbines",
      category: "Offshore Solutions",
    },
    {
      title: "Offshore Floating Gas Turbines",
      description: "Advanced gas turbines for floating offshore installations",
      href: "/products-services/solutions-industry/offshore-floating-gas-turbines",
      category: "Offshore Solutions",
    },
    {
      title: "Onshore Production Gas Turbines",
      description: "Efficient gas turbines for onshore production facilities",
      href: "/products-services/solutions-industry/on-production-gas-turbines",
      category: "Onshore Solutions",
    },
    {
      title: "Onshore Pipeline Gas Turbines",
      description: "Reliable gas turbines for pipeline compression applications",
      href: "/products-services/solutions-industry/onshore-pipeline-gas-turbines",
      category: "Pipeline Solutions",
    },
    {
      title: "Refining Petrochemical Gas Turbines",
      description: "Specialized turbines for refining and petrochemical processes",
      href: "/products-services/solutions-industry/refining-petrochemical-gas-turbines",
      category: "Process Industry",
    },
    {
      title: "Pulp and Paper",
      description: "Energy solutions for pulp and paper manufacturing industry",
      href: "/products-services/solutions-industry/fiber-industry",
      category: "Manufacturing",
    },
  ]

  const categories = [
    "All",
    "Clean Energy",
    "Power Generation",
    "Grid Infrastructure",
    "Energy Industry",
    "Maritime",
    "Digital Infrastructure",
    "Specialized Solutions",
    "Offshore Solutions",
    "Onshore Solutions",
    "Pipeline Solutions",
    "Process Industry",
    "Manufacturing",
  ]

  return (
    <div className="min-h-screen">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-blue-600 to-green-600 text-white py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-5xl font-bold mb-6 text-balance">Energy Solutions by Industry</h1>
              <p className="text-xl mb-8 text-blue-100 text-pretty">
                We support companies and countries to reduce emissions across the energy landscape – for a more
                reliable, affordable, and sustainable energy system
              </p>
              <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100">
                Contact Our Industrial Energy Experts
              </Button>
            </div>
          </div>
        </section>

        {/* Overview Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-gray-900 mb-6">Driving the Energy Transition</h2>
                <p className="text-lg text-gray-600 leading-relaxed">
                  The energy landscape is transitioning towards a more sustainable, reliable, and efficient energy
                  system while meeting the growing global demand for energy. This involves integrating renewable energy
                  sources, modernizing power grids, enhancing energy efficiency, and reducing greenhouse gas emissions.
                </p>
              </div>

              <div className="bg-gray-50 rounded-lg p-8 text-center">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Your Partner in Energy Transition</h3>
                <p className="text-lg text-gray-600">
                  At Siemens Energy we work closely with our customers in many different industries to drive the energy
                  transition, step by step, with our rich history of innovative technology, extensive energy experience
                  and ambitious strategy to drive the decarbonization of global energy systems.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Filter Section */}
        <section className="py-8 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Filter by Category</h3>
            </div>
            <div className="flex flex-wrap gap-2 justify-center">
              {categories.map((category) => (
                <button
                  key={category}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    category === "All"
                      ? "bg-secondary text-secondary-foreground"
                      : "bg-white text-gray-600 hover:bg-secondary hover:text-secondary-foreground border"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Industries Grid */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Select Your Industry</h2>
              <p className="text-lg text-gray-600">
                Explore tailored energy solutions for your specific industry needs
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {industries.map((industry, index) => (
                <Card key={index} className="group hover:shadow-lg transition-all hover:-translate-y-1">
                  <CardHeader>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-medium text-secondary bg-secondary/10 px-2 py-1 rounded">
                        {industry.category}
                      </span>
                    </div>
                    <CardTitle className="text-xl group-hover:text-secondary transition-colors">
                      {industry.title}
                    </CardTitle>
                    <CardDescription className="text-base">{industry.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Link href={industry.href}>
                      <Button
                        variant="outline"
                        className="w-full group-hover:bg-secondary group-hover:text-secondary-foreground bg-transparent"
                      >
                        Explore Solutions
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Case Study */}
        <section className="bg-secondary text-secondary-foreground py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold mb-4">Energy Transition in Action</h2>
                <p className="text-xl text-secondary-foreground/90">
                  Real-world success stories from our industry partnerships
                </p>
              </div>

              <Card className="bg-secondary-foreground/10 border-secondary-foreground/20">
                <CardHeader>
                  <CardTitle className="text-2xl text-secondary-foreground">
                    Shanghai Orient Champion Paper: Decarbonization Trailblazer
                  </CardTitle>
                  <CardDescription className="text-secondary-foreground/80 text-base">
                    Leading tissue paper manufacturer in the Chinese market
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-3 gap-6 mb-6">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-secondary-foreground mb-2">60%</div>
                      <div className="text-sm text-secondary-foreground/80">Carbon Footprint Reduction</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-secondary-foreground mb-2">20%</div>
                      <div className="text-sm text-secondary-foreground/80">Power Cost Reduction</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-secondary-foreground mb-2">+</div>
                      <div className="text-sm text-secondary-foreground/80">Increased Energy Efficiency</div>
                    </div>
                  </div>
                  <p className="text-secondary-foreground/90 mb-6">
                    Shanghai Orient Champion Paper made the switch from off-site coal-fired to on-site gas-fired power
                    generation. As a result, energy efficiency increased, the carbon footprint shrank by 60 percent, and
                    power costs dropped by a fifth.
                  </p>
                  <Button
                    variant="outline"
                    className="bg-transparent border-secondary-foreground/20 text-secondary-foreground hover:bg-secondary-foreground/10"
                  >
                    Read Full Case Study
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Need Expert Guidance?</h2>
                <p className="text-lg text-gray-600">
                  Contact our industrial energy experts for personalized solutions
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                <Card>
                  <CardHeader>
                    <CardTitle>Industrial Energy Experts</CardTitle>
                    <CardDescription>Get specialized advice for your industry</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <p className="text-sm">
                        <strong>Email:</strong> industrial.energy@siemens-energy.com
                      </p>
                      <Button className="w-full bg-secondary hover:bg-secondary/90">Contact Experts</Button>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Customer Support</CardTitle>
                    <CardDescription>General inquiries and support</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <p className="text-sm">
                        <strong>Phone:</strong> +49 911 6505 6505
                      </p>
                      <p className="text-sm">
                        <strong>Email:</strong> support@siemens-energy.com
                      </p>
                      <Button variant="outline" className="w-full bg-transparent">
                        Contact Support
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-gray-900 text-white py-16">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-4">Ready to Transform Your Industry?</h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Partner with us to drive the energy transition in your industry with proven solutions and expert support
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-secondary hover:bg-secondary/90">
                Schedule Consultation
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-gray-900 bg-transparent"
              >
                Download Industry Guide
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
