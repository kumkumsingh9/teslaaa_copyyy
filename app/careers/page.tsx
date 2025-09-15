import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"

export default function CareersPage() {
  const benefits = [
    {
      title: "Career Growth & Development",
      description: "Expand your horizons with global teams, innovative projects, and continuous skill development",
      features: ["Learning programs", "Global collaboration", "Skill advancement", "Leadership opportunities"],
    },
    {
      title: "Flexible Work Culture & Well-being",
      description: "Balance your personal life with comprehensive benefits and flexible work arrangements",
      features: ["Time-off policies", "Paid holidays", "Parental leave", "Comprehensive benefits"],
    },
    {
      title: "Supportive Work Environment",
      description: "Thrive in an inclusive culture that encourages collaboration and free exchange of ideas",
      features: ["Inclusive communities", "Diversity support", "Collaborative culture", "Open communication"],
    },
  ]

  const jobCategories = [
    { title: "Engineering", count: "450+ positions", description: "Design the future of energy technology" },
    { title: "Manufacturing", count: "320+ positions", description: "Build world-class energy solutions" },
    { title: "Field Service", count: "280+ positions", description: "Support customers worldwide" },
    { title: "Information Technology", count: "150+ positions", description: "Drive digital transformation" },
    { title: "Corporate Functions", count: "200+ positions", description: "Enable business excellence" },
    { title: "Research & Development", count: "180+ positions", description: "Innovate for tomorrow's energy" },
  ]

  const stories = [
    {
      title: "Meet Joachim, 3-time dad and devoted engineer of a green-fuel future",
      date: "January 28, 2025",
      readTime: "3 min read",
      excerpt: "Engineering career journey to innovation and growth in sustainable energy solutions.",
      author: "Kerstin Schirmer",
    },
    {
      title: "Jump in with both feet – in manufacturing career",
      date: "January 28, 2025",
      readTime: "2 min read",
      excerpt: "Discover opportunities in gas turbine manufacturing and production excellence.",
      author: "Susanne Weissmann",
    },
    {
      title: "A young professional's path to leadership",
      date: "August 9, 2024",
      readTime: "4 min read",
      excerpt: "Meet Stefanie Dirrigl, Head of Pricing at Grid Technologies, sharing her leadership journey.",
      author: "Anke Streithof",
    },
  ]

  return (
    <div className="min-h-screen">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-green-600 to-blue-600 text-white py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-5xl font-bold mb-6 text-balance">Working at Siemens Energy</h1>
              <p className="text-xl mb-8 text-green-100 text-pretty">
                Join our global team of 100,000 employees dedicated to energizing society and shaping the future of the
                energy sector
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-white text-green-600 hover:bg-gray-100">
                  Explore Job Openings
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white text-white hover:bg-white hover:text-green-600 bg-transparent"
                >
                  Learn About Our Culture
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Mission Statement */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Ready to Make a Difference?</h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                At Siemens Energy, we aim to energize society and shape the future of the energy sector. We believe in
                driving energy efficiency, harnessing renewable energy and advocating for green energy solutions. If
                you're eager to make a meaningful impact through a fulfilling career, you've arrived at the right
                destination.
              </p>
            </div>
          </div>
        </section>

        {/* Job Categories */}
        <section className="bg-gray-50 py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Explore Career Opportunities</h2>
              <p className="text-lg text-gray-600">Find your path in the energy transition</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {jobCategories.map((category, index) => (
                <Card key={index} className="group hover:shadow-lg transition-all hover:-translate-y-1">
                  <CardHeader>
                    <CardTitle className="text-xl group-hover:text-secondary transition-colors">
                      {category.title}
                    </CardTitle>
                    <CardDescription>
                      <Badge variant="outline" className="mb-2">
                        {category.count}
                      </Badge>
                      <br />
                      {category.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button
                      variant="outline"
                      className="w-full group-hover:bg-secondary group-hover:text-secondary-foreground bg-transparent"
                    >
                      View Positions
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Choose Siemens Energy?</h2>
              <p className="text-lg text-gray-600">Discover the benefits we offer to help you thrive</p>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
              {benefits.map((benefit, index) => (
                <Card key={index} className="h-full">
                  <CardHeader>
                    <CardTitle className="text-xl">{benefit.title}</CardTitle>
                    <CardDescription className="text-base">{benefit.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {benefit.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center text-sm text-gray-600">
                          <div className="w-2 h-2 bg-secondary rounded-full mr-3"></div>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Culture & Values */}
        <section className="bg-secondary text-secondary-foreground py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold mb-4">Our Culture & Values</h2>
                <p className="text-xl text-secondary-foreground/90">
                  Step into our inclusive environment where diversity drives innovation
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                <div className="text-center">
                  <h3 className="text-2xl font-bold mb-4">Diversity & Inclusion</h3>
                  <p className="text-secondary-foreground/90 mb-4">
                    Siemens Energy champions diversity, uniting almost 100,000 employees of all genders, ages,
                    ethnicities, sexual orientations, and abilities in an atmosphere of equality and belonging.
                  </p>
                  <Button
                    variant="outline"
                    className="bg-transparent border-secondary-foreground/20 text-secondary-foreground hover:bg-secondary-foreground/10"
                  >
                    Learn About Equality
                  </Button>
                </div>
                <div className="text-center">
                  <h3 className="text-2xl font-bold mb-4">Sustainability Commitment</h3>
                  <p className="text-secondary-foreground/90 mb-4">
                    Sustainability is at the heart of our strategy, guiding our contributions toward a successful energy
                    transition and reflecting our commitment to a greener future.
                  </p>
                  <Button
                    variant="outline"
                    className="bg-transparent border-secondary-foreground/20 text-secondary-foreground hover:bg-secondary-foreground/10"
                  >
                    Explore Sustainability
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Employee Stories */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Stories from Our Team</h2>
              <p className="text-lg text-gray-600">
                Discover unfiltered perspectives from team members who share the real scoop on our culture
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {stories.map((story, index) => (
                <Card key={index} className="group hover:shadow-lg transition-all hover:-translate-y-1">
                  <CardHeader>
                    <div className="flex items-center gap-2 mb-2 text-sm text-gray-500">
                      <span>{story.date}</span>
                      <span>•</span>
                      <span>{story.readTime}</span>
                    </div>
                    <CardTitle className="text-lg group-hover:text-secondary transition-colors line-clamp-2">
                      {story.title}
                    </CardTitle>
                    <CardDescription className="text-sm">by {story.author}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 text-sm mb-4 line-clamp-3">{story.excerpt}</p>
                    <Button
                      variant="outline"
                      size="sm"
                      className="group-hover:bg-secondary group-hover:text-secondary-foreground bg-transparent"
                    >
                      Read Story
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="text-center mt-8">
              <Link href="/careers/stories">
                <Button variant="outline" size="lg">
                  View All Employee Stories
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Awards & Recognition */}
        <section className="bg-gray-50 py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Award-Winning Workplace</h2>
              <p className="text-lg text-gray-600">
                We are thrilled to be nominated as a Best Place to Work by Glassdoor
              </p>
            </div>

            <div className="max-w-2xl mx-auto text-center">
              <div className="bg-white p-8 rounded-lg shadow-sm">
                <h3 className="text-xl font-bold mb-4">Glassdoor Recognition</h3>
                <p className="text-gray-600 mb-6">
                  This prestigious nomination is a testament to our exceptional workplace culture and the incredible
                  team that makes our success possible every day.
                </p>
                <Button className="bg-secondary hover:bg-secondary/90">Check Our Glassdoor Reviews</Button>
              </div>
            </div>
          </div>
        </section>

        {/* Siemens Gamesa CTA */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Passionate About Renewables?</h2>
              <p className="text-lg text-gray-600 mb-8">
                Siemens Gamesa is part of Siemens Energy. Discover career opportunities in wind energy and renewable
                solutions.
              </p>
              <Button size="lg" variant="outline">
                Explore Siemens Gamesa Careers
              </Button>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="bg-gray-900 text-white py-16">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-4">Start Your Career at Siemens Energy</h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Join us in our mission to create a sustainable, reliable and affordable energy future. Whether you're an
              engineer, technician, or business professional, we have opportunities for you.
            </p>
            <Button size="lg" className="bg-secondary hover:bg-secondary/90">
              Explore Job Openings & Apply Now
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
