import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"

export default function ContactPage() {
  const contactOptions = [
    {
      title: "General Inquiries",
      description: "Questions about our products, services, or company",
      contact: "info@siemens-energy.com",
      phone: "+49 89 636 00",
      category: "General",
    },
    {
      title: "Customer Support",
      description: "Technical support and service assistance",
      contact: "support@siemens-energy.com",
      phone: "+49 911 6505 6505",
      category: "Support",
    },
    {
      title: "Sales & Solutions",
      description: "Product inquiries and solution consultations",
      contact: "sales@siemens-energy.com",
      phone: "+49 89 636 32000",
      category: "Sales",
    },
    {
      title: "Media Relations",
      description: "Press inquiries and media requests",
      contact: "press@siemens-energy.com",
      phone: "+49 152 2283-5652",
      category: "Media",
    },
    {
      title: "Investor Relations",
      description: "Financial information and investor inquiries",
      contact: "investor.relations@siemens-energy.com",
      phone: "+49 89 636 33443",
      category: "Investor",
    },
    {
      title: "Careers",
      description: "Job opportunities and recruitment",
      contact: "careers@siemens-energy.com",
      phone: "+49 89 636 00",
      category: "HR",
    },
  ]

  const globalOffices = [
    {
      region: "Europe",
      offices: [
        {
          city: "Munich, Germany",
          address: "Otto-Hahn-Ring 6, 81739 Munich, Germany",
          type: "Headquarters",
        },
        {
          city: "Berlin, Germany",
          address: "Rohrdamm 85, 13629 Berlin, Germany",
          type: "Operations",
        },
        {
          city: "London, UK",
          address: "Sir William Siemens Square, Frimley, Surrey GU16 8QD, UK",
          type: "Regional Office",
        },
      ],
    },
    {
      region: "Americas",
      offices: [
        {
          city: "Orlando, USA",
          address: "4400 Alafaya Trail, Orlando, FL 32826, USA",
          type: "Regional Headquarters",
        },
        {
          city: "Houston, USA",
          address: "10740 Telge Road, Cypress, TX 77433, USA",
          type: "Operations",
        },
        {
          city: "São Paulo, Brazil",
          address: "Av. Mutinga, 3800, São Paulo, SP, Brazil",
          type: "Regional Office",
        },
      ],
    },
    {
      region: "Asia Pacific",
      offices: [
        {
          city: "Beijing, China",
          address: "No. 7 Wangjing Middle Ring South Road, Beijing 100102, China",
          type: "Regional Headquarters",
        },
        {
          city: "Tokyo, Japan",
          address: "ThinkPark Tower, 2-1-1 Osaki, Shinagawa-ku, Tokyo 141-6020, Japan",
          type: "Regional Office",
        },
        {
          city: "Singapore",
          address: "60 MacPherson Road, Singapore 348615",
          type: "Regional Office",
        },
      ],
    },
  ]

  return (
    <div className="min-h-screen">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-slate-50 to-blue-50 py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-5xl font-bold text-gray-900 mb-6 text-balance">Contact Us</h1>
              <p className="text-xl text-gray-600 mb-8 text-pretty">
                Get in touch with our global team of energy experts. We're here to help you with your energy transition
                needs.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-secondary hover:bg-secondary/90">
                  Start a Conversation
                </Button>
                <Button size="lg" variant="outline">
                  Find Local Office
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Options */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">How Can We Help You?</h2>
              <p className="text-lg text-gray-600">Choose the best way to reach our specialized teams</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {contactOptions.map((option, index) => (
                <Card key={index} className="group hover:shadow-lg transition-all hover:-translate-y-1">
                  <CardHeader>
                    <div className="flex items-center justify-between mb-2">
                      <Badge variant="outline">{option.category}</Badge>
                    </div>
                    <CardTitle className="text-xl group-hover:text-secondary transition-colors">
                      {option.title}
                    </CardTitle>
                    <CardDescription className="text-base">{option.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div>
                        <p className="text-sm font-medium text-gray-700">Email:</p>
                        <p className="text-sm text-secondary">{option.contact}</p>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-700">Phone:</p>
                        <p className="text-sm text-gray-600">{option.phone}</p>
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        className="w-full group-hover:bg-secondary group-hover:text-secondary-foreground bg-transparent"
                      >
                        Contact Now
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Form */}
        <section className="bg-gray-50 py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mx-auto">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Send Us a Message</h2>
                <p className="text-lg text-gray-600">Fill out the form below and we'll get back to you promptly</p>
              </div>

              <Card>
                <CardContent className="p-8">
                  <form className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">First Name *</label>
                        <input
                          type="text"
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-secondary"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Last Name *</label>
                        <input
                          type="text"
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-secondary"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Email Address *</label>
                      <input
                        type="email"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-secondary"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Company</label>
                      <input
                        type="text"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-secondary"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Subject *</label>
                      <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-secondary">
                        <option value="">Select a subject</option>
                        <option value="general">General Inquiry</option>
                        <option value="sales">Sales & Solutions</option>
                        <option value="support">Technical Support</option>
                        <option value="partnership">Partnership Opportunities</option>
                        <option value="media">Media Inquiry</option>
                        <option value="careers">Career Opportunities</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Message *</label>
                      <textarea
                        rows={5}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-secondary"
                        placeholder="Please describe your inquiry..."
                        required
                      ></textarea>
                    </div>

                    <div className="flex items-start">
                      <input type="checkbox" className="mt-1 mr-3" required />
                      <p className="text-sm text-gray-600">
                        I agree to the processing of my personal data and accept the{" "}
                        <Link href="/privacy-policy" className="text-secondary hover:underline">
                          Privacy Policy
                        </Link>
                        .
                      </p>
                    </div>

                    <Button type="submit" size="lg" className="w-full bg-secondary hover:bg-secondary/90">
                      Send Message
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Global Offices */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Global Presence</h2>
              <p className="text-lg text-gray-600">Find our offices worldwide - we're present in 90+ countries</p>
            </div>

            <div className="space-y-12">
              {globalOffices.map((region, index) => (
                <div key={index}>
                  <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">{region.region}</h3>
                  <div className="grid md:grid-cols-3 gap-6">
                    {region.offices.map((office, idx) => (
                      <Card key={idx} className="text-center">
                        <CardHeader>
                          <Badge
                            variant={office.type === "Headquarters" ? "default" : "outline"}
                            className="mx-auto mb-2"
                          >
                            {office.type}
                          </Badge>
                          <CardTitle className="text-lg">{office.city}</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <p className="text-sm text-gray-600 mb-4">{office.address}</p>
                          <Button variant="outline" size="sm" className="bg-transparent">
                            Get Directions
                          </Button>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Emergency Support */}
        <section className="bg-secondary text-secondary-foreground py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl font-bold mb-4">24/7 Emergency Support</h2>
              <p className="text-xl text-secondary-foreground/90 mb-8">
                Critical support for urgent technical issues and emergency situations
              </p>
              <div className="grid md:grid-cols-2 gap-8">
                <Card className="bg-secondary-foreground/10 border-secondary-foreground/20">
                  <CardHeader>
                    <CardTitle className="text-secondary-foreground">Emergency Hotline</CardTitle>
                    <CardDescription className="text-secondary-foreground/80">
                      For critical system failures and urgent support
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-2xl font-bold text-secondary-foreground mb-2">+49 911 6505 6505</p>
                    <p className="text-sm text-secondary-foreground/80">Available 24/7, 365 days a year</p>
                  </CardContent>
                </Card>

                <Card className="bg-secondary-foreground/10 border-secondary-foreground/20">
                  <CardHeader>
                    <CardTitle className="text-secondary-foreground">Online Support Portal</CardTitle>
                    <CardDescription className="text-secondary-foreground/80">
                      Access technical documentation and support resources
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button
                      variant="outline"
                      className="bg-transparent border-secondary-foreground/20 text-secondary-foreground hover:bg-secondary-foreground/10"
                    >
                      Access Support Portal
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
