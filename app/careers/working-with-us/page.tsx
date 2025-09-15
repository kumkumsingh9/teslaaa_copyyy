import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"

export default function WorkingWithUsPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-slate-50 to-blue-50 py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-5xl font-bold text-gray-900 mb-6 text-balance">Working With Us</h1>
              <p className="text-xl text-gray-600 mb-8 text-pretty">
                Learn more about our culture, people, and work environment at Siemens Energy
              </p>
              <Link href="/careers">
                <Button size="lg" className="bg-secondary hover:bg-secondary/90">
                  Back to Careers
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Culture Overview */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-gray-900 mb-6">Your Future at Siemens Energy</h2>
                <p className="text-lg text-gray-600 leading-relaxed">
                  Step into the world of Siemens Energy with unfiltered perspectives from team members who share the
                  real scoop on our culture and our people. Their candid stories may spark your imagination and offer a
                  view into the exciting opportunities that could unfold for you.
                </p>
              </div>

              <div className="bg-secondary text-secondary-foreground rounded-lg p-8 text-center mb-12">
                <h3 className="text-2xl font-bold mb-4">Every Career is Unique</h3>
                <p className="text-lg text-secondary-foreground/90">
                  From the precision of manufacturing to the innovation of engineering, the dedication of field service,
                  the breakthroughs in IT, and the strategic vision of corporate roles - every path is integral to our
                  collective success.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Department Highlights */}
        <section className="bg-gray-50 py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Diverse Career Paths</h2>
              <p className="text-lg text-gray-600">
                Explore opportunities across different departments and backgrounds
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <Card className="text-center">
                <CardHeader>
                  <CardTitle className="text-xl">Manufacturing Excellence</CardTitle>
                  <CardDescription>Precision and quality in energy production</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 text-sm">
                    Build world-class energy solutions with cutting-edge manufacturing processes and quality standards.
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center">
                <CardHeader>
                  <CardTitle className="text-xl">Engineering Innovation</CardTitle>
                  <CardDescription>Design the future of energy technology</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 text-sm">
                    Lead breakthrough innovations in renewable energy, grid technology, and sustainable solutions.
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center">
                <CardHeader>
                  <CardTitle className="text-xl">Field Service</CardTitle>
                  <CardDescription>Support customers worldwide</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 text-sm">
                    Provide dedicated service and maintenance for energy systems across the globe.
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center">
                <CardHeader>
                  <CardTitle className="text-xl">Information Technology</CardTitle>
                  <CardDescription>Drive digital transformation</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 text-sm">
                    Enable digital solutions and breakthrough technologies for the energy sector.
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center">
                <CardHeader>
                  <CardTitle className="text-xl">Corporate Functions</CardTitle>
                  <CardDescription>Enable business excellence</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 text-sm">
                    Support strategic vision and operational excellence across all business areas.
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center bg-secondary text-secondary-foreground">
                <CardHeader>
                  <CardTitle className="text-xl">Research & Development</CardTitle>
                  <CardDescription className="text-secondary-foreground/80">
                    Innovate for tomorrow's energy
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-secondary-foreground/90 text-sm">
                    Pioneer next-generation energy technologies and sustainable solutions.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Work Environment */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Work Environment</h2>
                <p className="text-lg text-gray-600">What makes Siemens Energy a great place to work</p>
              </div>

              <div className="grid md:grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                    <div className="w-8 h-8 bg-secondary-foreground rounded-full"></div>
                  </div>
                  <h3 className="text-xl font-bold mb-3">Global Collaboration</h3>
                  <p className="text-gray-600">
                    Work with diverse teams across 90+ countries, bringing together different perspectives and
                    expertise.
                  </p>
                </div>

                <div className="text-center">
                  <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                    <div className="w-8 h-8 bg-secondary-foreground rounded-full"></div>
                  </div>
                  <h3 className="text-xl font-bold mb-3">Innovation Focus</h3>
                  <p className="text-gray-600">
                    Lead innovative projects and continuously improve your skills in a rapidly evolving marketplace.
                  </p>
                </div>

                <div className="text-center">
                  <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                    <div className="w-8 h-8 bg-secondary-foreground rounded-full"></div>
                  </div>
                  <h3 className="text-xl font-bold mb-3">Supportive Culture</h3>
                  <p className="text-gray-600">
                    Engage with communities and support systems that help you thrive in every aspect of your life.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Values Deep Dive */}
        <section className="bg-gray-900 text-white py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold mb-4">Our Core Values</h2>
                <p className="text-xl text-gray-300">The principles that guide everything we do</p>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-2xl font-bold mb-4">Diversity & Inclusion</h3>
                  <p className="text-gray-300 mb-4">
                    We champion diversity, uniting almost 100,000 employees of all genders, ages, ethnicities, sexual
                    orientations, and abilities. In an atmosphere of equality and belonging, our team's shared passion
                    and energy are dedicated to shaping the energy systems of the future.
                  </p>
                  <Button
                    variant="outline"
                    className="border-white text-white hover:bg-white hover:text-gray-900 bg-transparent"
                  >
                    Learn About Equality
                  </Button>
                </div>

                <div>
                  <h3 className="text-2xl font-bold mb-4">Sustainability Commitment</h3>
                  <p className="text-gray-300 mb-4">
                    Sustainability is at the heart of our strategy, guiding our contributions toward a successful energy
                    transition. We take pride in the strides we've made in all sustainability facets, reflecting our
                    commitment to a greener and more responsible future.
                  </p>
                  <Button
                    variant="outline"
                    className="border-white text-white hover:bg-white hover:text-gray-900 bg-transparent"
                  >
                    Explore Sustainability
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Legal Notice */}
        <section className="py-8 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <p className="text-sm text-gray-600">
                <strong>Note:</strong> Siemens Energy pursues the goal of an inclusive corporate culture and follows all
                applicable laws. To the extent any statements, goals, policies, or practices conflict with US
                anti-discrimination laws, the US entity will follow US law. Siemens Energy, Inc. does not make
                employment decisions based on protected categories.
              </p>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Ready to Join Our Team?</h2>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Become part of our global mission to energize society and create a sustainable energy future
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-secondary hover:bg-secondary/90">
                Explore Job Openings
              </Button>
              <Button size="lg" variant="outline">
                Read Employee Stories
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
