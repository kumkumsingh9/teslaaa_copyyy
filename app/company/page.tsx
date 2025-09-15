import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"

export default function CompanyPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-slate-50 to-blue-50 py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-5xl font-bold text-gray-900 mb-6 text-balance">Company Information</h1>
              <p className="text-xl text-gray-600 mb-8 text-pretty">
                Learn more about Siemens Energy, our leadership, governance, and commitment to sustainable energy
                solutions
              </p>
            </div>
          </div>
        </section>

        {/* Main Navigation Cards */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <Card className="group hover:shadow-lg transition-all hover:-translate-y-1">
                <CardHeader>
                  <CardTitle className="text-xl group-hover:text-secondary transition-colors">About Us</CardTitle>
                  <CardDescription>Our mission, values, and global impact in the energy sector</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-4">
                    Discover our 150+ year heritage, global presence across 90+ countries, and commitment to energizing
                    society.
                  </p>
                  <Link href="/company/about">
                    <Button
                      variant="outline"
                      className="w-full group-hover:bg-secondary group-hover:text-secondary-foreground bg-transparent"
                    >
                      Learn About Us
                    </Button>
                  </Link>
                </CardContent>
              </Card>

              <Card className="group hover:shadow-lg transition-all hover:-translate-y-1">
                <CardHeader>
                  <CardTitle className="text-xl group-hover:text-secondary transition-colors">Leadership</CardTitle>
                  <CardDescription>Meet our executive team and board of directors</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-4">
                    Get to know the leaders driving our energy transition strategy and global operations.
                  </p>
                  <Link href="/company/leadership">
                    <Button
                      variant="outline"
                      className="w-full group-hover:bg-secondary group-hover:text-secondary-foreground bg-transparent"
                    >
                      Meet Leadership
                    </Button>
                  </Link>
                </CardContent>
              </Card>

              <Card className="group hover:shadow-lg transition-all hover:-translate-y-1">
                <CardHeader>
                  <CardTitle className="text-xl group-hover:text-secondary transition-colors">
                    Investor Relations
                  </CardTitle>
                  <CardDescription>Financial information and investor resources</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-4">
                    Access financial reports, investor presentations, and shareholder information.
                  </p>
                  <Link href="/company/investor-relations">
                    <Button
                      variant="outline"
                      className="w-full group-hover:bg-secondary group-hover:text-secondary-foreground bg-transparent"
                    >
                      Investor Info
                    </Button>
                  </Link>
                </CardContent>
              </Card>

              <Card className="group hover:shadow-lg transition-all hover:-translate-y-1">
                <CardHeader>
                  <CardTitle className="text-xl group-hover:text-secondary transition-colors">Sustainability</CardTitle>
                  <CardDescription>Our commitment to environmental and social responsibility</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-4">
                    Learn about our sustainability initiatives, ESG commitments, and environmental impact.
                  </p>
                  <Link href="/company/sustainability">
                    <Button
                      variant="outline"
                      className="w-full group-hover:bg-secondary group-hover:text-secondary-foreground bg-transparent"
                    >
                      View Sustainability
                    </Button>
                  </Link>
                </CardContent>
              </Card>

              <Card className="group hover:shadow-lg transition-all hover:-translate-y-1">
                <CardHeader>
                  <CardTitle className="text-xl group-hover:text-secondary transition-colors">
                    Innovation & R&D
                  </CardTitle>
                  <CardDescription>Research and development driving energy innovation</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-4">
                    Explore our €1B+ annual investment in research and development of energy technologies.
                  </p>
                  <Link href="/company/innovation">
                    <Button
                      variant="outline"
                      className="w-full group-hover:bg-secondary group-hover:text-secondary-foreground bg-transparent"
                    >
                      Explore Innovation
                    </Button>
                  </Link>
                </CardContent>
              </Card>

              <Card className="group hover:shadow-lg transition-all hover:-translate-y-1 bg-secondary text-secondary-foreground">
                <CardHeader>
                  <CardTitle className="text-xl">Corporate Governance</CardTitle>
                  <CardDescription className="text-secondary-foreground/80">
                    Transparency, ethics, and responsible business practices
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-secondary-foreground/90 mb-4">
                    Our commitment to highest standards of corporate governance and business ethics.
                  </p>
                  <Link href="/company/governance">
                    <Button
                      variant="outline"
                      className="w-full bg-transparent border-secondary-foreground/20 text-secondary-foreground hover:bg-secondary-foreground/10"
                    >
                      View Governance
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Quick Facts */}
        <section className="bg-gray-50 py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Siemens Energy at a Glance</h2>
              <p className="text-lg text-gray-600">Key facts about our global energy technology company</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
              <div className="text-center">
                <div className="text-3xl font-bold text-secondary mb-2">1847</div>
                <div className="text-gray-600">Founded</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-secondary mb-2">100,000+</div>
                <div className="text-gray-600">Employees</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-secondary mb-2">90+</div>
                <div className="text-gray-600">Countries</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-secondary mb-2">€33B</div>
                <div className="text-gray-600">Annual Revenue</div>
              </div>
            </div>

            <div className="text-center">
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                As a global leader in energy technology, we are committed to making sustainable, reliable, and
                affordable energy a reality for everyone. Our diverse team of experts works across the entire energy
                value chain to accelerate the world's transition to a sustainable energy future.
              </p>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-gray-900 text-white py-16">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-4">Join Our Mission</h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Be part of the team that's energizing society and driving the global energy transition
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/careers">
                <Button size="lg" className="bg-secondary hover:bg-secondary/90">
                  Explore Careers
                </Button>
              </Link>
              <Link href="/contact">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white text-white hover:bg-white hover:text-gray-900 bg-transparent"
                >
                  Contact Us
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
