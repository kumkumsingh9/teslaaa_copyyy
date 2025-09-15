import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function SupportPage() {
  const supportServices = [
    {
      title: "Technical Support",
      description: "Expert technical assistance for all Siemens Energy products and systems",
      features: ["24/7 emergency support", "Remote diagnostics", "On-site service", "Spare parts supply"],
      category: "Technical",
    },
    {
      title: "Digital Services",
      description: "Advanced digital solutions for monitoring, optimization, and predictive maintenance",
      features: ["Performance monitoring", "Predictive analytics", "Digital twins", "Cybersecurity"],
      category: "Digital",
    },
    {
      title: "Training & Education",
      description: "Comprehensive training programs for operators, technicians, and engineers",
      features: ["Operator training", "Technical courses", "Certification programs", "Online learning"],
      category: "Training",
    },
    {
      title: "Consulting Services",
      description: "Strategic consulting for energy transition and operational optimization",
      features: ["Energy transition planning", "Performance optimization", "Asset management", "Compliance support"],
      category: "Consulting",
    },
  ]

  const supportChannels = [
    {
      title: "Phone Support",
      description: "Direct access to our technical experts",
      contact: "+49 911 6505 6505",
      availability: "24/7 Emergency | Business Hours General",
      icon: "📞",
    },
    {
      title: "Email Support",
      description: "Detailed technical inquiries and documentation",
      contact: "support@siemens-energy.com",
      availability: "Response within 24 hours",
      icon: "✉️",
    },
    {
      title: "Online Portal",
      description: "Self-service support and knowledge base",
      contact: "support.siemens-energy.com",
      availability: "Available 24/7",
      icon: "🌐",
    },
    {
      title: "On-Site Service",
      description: "Field service engineers at your location",
      contact: "Schedule through support portal",
      availability: "Global coverage",
      icon: "🔧",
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
              <h1 className="text-5xl font-bold mb-6 text-balance">Customer Support</h1>
              <p className="text-xl mb-8 text-blue-100 text-pretty">
                Comprehensive support services to keep your energy systems running at peak performance
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100">
                  Contact Support Now
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white text-white hover:bg-white hover:text-blue-600 bg-transparent"
                >
                  Access Support Portal
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Support Services */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Support Services</h2>
              <p className="text-lg text-gray-600">
                Comprehensive support solutions designed to maximize your system performance and uptime
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {supportServices.map((service, index) => (
                <Card key={index} className="group hover:shadow-lg transition-all hover:-translate-y-1">
                  <CardHeader>
                    <div className="flex items-center justify-between mb-2">
                      <Badge variant="outline">{service.category}</Badge>
                    </div>
                    <CardTitle className="text-xl group-hover:text-secondary transition-colors">
                      {service.title}
                    </CardTitle>
                    <CardDescription className="text-base">{service.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 mb-4">
                      {service.features.map((feature, idx) => (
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

        {/* Support Channels */}
        <section className="bg-gray-50 py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">How to Reach Us</h2>
              <p className="text-lg text-gray-600">Multiple ways to get the support you need, when you need it</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {supportChannels.map((channel, index) => (
                <Card key={index} className="text-center group hover:shadow-lg transition-all hover:-translate-y-1">
                  <CardHeader>
                    <div className="text-4xl mb-3">{channel.icon}</div>
                    <CardTitle className="text-lg group-hover:text-secondary transition-colors">
                      {channel.title}
                    </CardTitle>
                    <CardDescription className="text-sm">{channel.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <p className="text-sm font-medium text-secondary">{channel.contact}</p>
                      <p className="text-xs text-gray-500">{channel.availability}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Emergency Support */}
        <section className="bg-red-600 text-white py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl font-bold mb-4">Emergency Support</h2>
              <p className="text-xl text-red-100 mb-8">
                Critical system failures require immediate attention. Our emergency support team is available 24/7.
              </p>
              <div className="bg-white/10 rounded-lg p-8 mb-8">
                <h3 className="text-2xl font-bold mb-4">Emergency Hotline</h3>
                <p className="text-4xl font-bold mb-2">+49 911 6505 6505</p>
                <p className="text-red-100">Available 24 hours a day, 365 days a year</p>
              </div>
              <div className="grid md:grid-cols-3 gap-6 text-sm">
                <div>
                  <h4 className="font-semibold mb-2">When to Call</h4>
                  <p className="text-red-100">System failures, safety issues, critical outages</p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Response Time</h4>
                  <p className="text-red-100">Immediate acknowledgment, rapid deployment</p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Global Coverage</h4>
                  <p className="text-red-100">Local support teams in 90+ countries</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Knowledge Base */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Self-Service Resources</h2>
              <p className="text-lg text-gray-600">Find answers quickly with our comprehensive knowledge base</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <Card className="text-center">
                <CardHeader>
                  <CardTitle className="text-xl">Documentation</CardTitle>
                  <CardDescription>Technical manuals, user guides, and specifications</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button variant="outline" className="bg-transparent">
                    Browse Documentation
                  </Button>
                </CardContent>
              </Card>

              <Card className="text-center">
                <CardHeader>
                  <CardTitle className="text-xl">Video Tutorials</CardTitle>
                  <CardDescription>Step-by-step video guides for common procedures</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button variant="outline" className="bg-transparent">
                    Watch Tutorials
                  </Button>
                </CardContent>
              </Card>

              <Card className="text-center bg-secondary text-secondary-foreground">
                <CardHeader>
                  <CardTitle className="text-xl">FAQ</CardTitle>
                  <CardDescription className="text-secondary-foreground/80">
                    Frequently asked questions and solutions
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button
                    variant="outline"
                    className="bg-transparent border-secondary-foreground/20 text-secondary-foreground hover:bg-secondary-foreground/10"
                  >
                    View FAQ
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Service Levels */}
        <section className="bg-secondary text-secondary-foreground py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Service Level Agreements</h2>
              <p className="text-xl text-secondary-foreground/90">
                Tailored support packages to meet your specific needs
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <Card className="bg-secondary-foreground/10 border-secondary-foreground/20">
                <CardHeader>
                  <CardTitle className="text-secondary-foreground">Basic Support</CardTitle>
                  <CardDescription className="text-secondary-foreground/80">
                    Essential support for standard operations
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-secondary-foreground/90 mb-4">
                    <li>• Business hours support</li>
                    <li>• Email and phone support</li>
                    <li>• Standard response times</li>
                    <li>• Basic documentation access</li>
                  </ul>
                  <Button
                    variant="outline"
                    className="w-full bg-transparent border-secondary-foreground/20 text-secondary-foreground hover:bg-secondary-foreground/10"
                  >
                    Learn More
                  </Button>
                </CardContent>
              </Card>

              <Card className="bg-secondary-foreground/10 border-secondary-foreground/20">
                <CardHeader>
                  <CardTitle className="text-secondary-foreground">Premium Support</CardTitle>
                  <CardDescription className="text-secondary-foreground/80">
                    Enhanced support with faster response times
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-secondary-foreground/90 mb-4">
                    <li>• Extended hours support</li>
                    <li>• Priority response</li>
                    <li>• Remote diagnostics</li>
                    <li>• Dedicated support manager</li>
                  </ul>
                  <Button
                    variant="outline"
                    className="w-full bg-transparent border-secondary-foreground/20 text-secondary-foreground hover:bg-secondary-foreground/10"
                  >
                    Learn More
                  </Button>
                </CardContent>
              </Card>

              <Card className="bg-secondary-foreground/10 border-secondary-foreground/20">
                <CardHeader>
                  <CardTitle className="text-secondary-foreground">Enterprise Support</CardTitle>
                  <CardDescription className="text-secondary-foreground/80">
                    Comprehensive 24/7 support for critical systems
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-secondary-foreground/90 mb-4">
                    <li>• 24/7 support coverage</li>
                    <li>• Guaranteed response times</li>
                    <li>• On-site service included</li>
                    <li>• Proactive monitoring</li>
                  </ul>
                  <Button
                    variant="outline"
                    className="w-full bg-transparent border-secondary-foreground/20 text-secondary-foreground hover:bg-secondary-foreground/10"
                  >
                    Learn More
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Need Support Right Now?</h2>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Don't wait - get the expert support you need to keep your energy systems running smoothly
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-secondary hover:bg-secondary/90">
                Contact Support Team
              </Button>
              <Button size="lg" variant="outline">
                Access Support Portal
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
