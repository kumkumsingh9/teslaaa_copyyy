import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"

export default function ProductsServicesPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-slate-50 to-blue-50 py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-5xl font-bold text-gray-900 mb-6 text-balance">Products and Services</h1>
              <p className="text-xl text-gray-600 mb-8 text-pretty">
                Comprehensive solutions designed to support your energy transition journey and industrial
                decarbonization goals
              </p>
            </div>
          </div>
        </section>

        {/* Main Services Grid */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <Card className="group hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="text-xl">Solutions for Industry</CardTitle>
                  <CardDescription>Offerings designed to support your industrial decarbonization</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-4">
                    Explore comprehensive solutions tailored for various industries to achieve sustainable energy goals.
                  </p>
                  <Link href="/products-services/solutions-industry">
                    <Button
                      variant="outline"
                      className="w-full group-hover:bg-secondary group-hover:text-secondary-foreground bg-transparent"
                    >
                      Explore Solutions
                    </Button>
                  </Link>
                </CardContent>
              </Card>

              <Card className="group hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="text-xl">Use Case Solutions</CardTitle>
                  <CardDescription>Solutions for applications you need to master the energy transition</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-4">
                    Discover targeted solutions for specific energy transition challenges and applications.
                  </p>
                  <Link href="/products-services/solutions-usecase">
                    <Button
                      variant="outline"
                      className="w-full group-hover:bg-secondary group-hover:text-secondary-foreground bg-transparent"
                    >
                      Discover Solutions
                    </Button>
                  </Link>
                </CardContent>
              </Card>

              <Card className="group hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="text-xl">Product Offerings</CardTitle>
                  <CardDescription>
                    Product offerings designed to support your energy transition journey
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-4">
                    Get to know our comprehensive range of energy technology products and equipment.
                  </p>
                  <Link href="/products-services/product-offerings">
                    <Button
                      variant="outline"
                      className="w-full group-hover:bg-secondary group-hover:text-secondary-foreground bg-transparent"
                    >
                      View Products
                    </Button>
                  </Link>
                </CardContent>
              </Card>

              <Card className="group hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="text-xl">Service Offerings</CardTitle>
                  <CardDescription>Find the ideal service solution tailored to your needs</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-4">
                    Comprehensive service solutions to optimize performance and extend equipment life.
                  </p>
                  <Link href="/products-services/service-offerings">
                    <Button
                      variant="outline"
                      className="w-full group-hover:bg-secondary group-hover:text-secondary-foreground bg-transparent"
                    >
                      Find Services
                    </Button>
                  </Link>
                </CardContent>
              </Card>

              <Card className="group hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="text-xl">Training Programs</CardTitle>
                  <CardDescription>Leverage your expertise and maximize energy technology potential</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-4">
                    Professional training programs to enhance skills and knowledge in energy technologies.
                  </p>
                  <Link href="/products-services/training">
                    <Button
                      variant="outline"
                      className="w-full group-hover:bg-secondary group-hover:text-secondary-foreground bg-transparent"
                    >
                      View Training
                    </Button>
                  </Link>
                </CardContent>
              </Card>

              <Card className="group hover:shadow-lg transition-shadow bg-secondary text-secondary-foreground">
                <CardHeader>
                  <CardTitle className="text-xl">Custom Solutions</CardTitle>
                  <CardDescription className="text-secondary-foreground/80">
                    Tailored solutions for unique energy challenges
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-secondary-foreground/90 mb-4">
                    Work with our experts to develop custom solutions for your specific energy requirements.
                  </p>
                  <Button
                    variant="outline"
                    className="w-full bg-transparent border-secondary-foreground/20 text-secondary-foreground hover:bg-secondary-foreground/10"
                  >
                    Contact Experts
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-gray-900 text-white py-16">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-4">Ready to Transform Your Energy Future?</h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Connect with our experts to find the perfect solution for your energy transition needs
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-secondary hover:bg-secondary/90">
                Contact Sales
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-gray-900 bg-transparent"
              >
                Request Quote
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
