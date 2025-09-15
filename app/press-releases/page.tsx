import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"

export default function PressReleasesPage() {
  const pressReleases = [
    {
      title: "Strong quarterly results positions Siemens Energy towards the upper end of the full-year guidance range",
      date: "August 6, 2025",
      location: "Munich",
      category: "Financial Results",
      excerpt:
        "With the highest quarterly order intake ever, Siemens Energy continues strong performance with €16.6bn in orders and 64.6% growth.",
      slug: "strong-quarterly-results-q3-2025",
    },
    {
      title: "Dividend restriction already lifted for FY 2025",
      date: "July 30, 2025",
      location: "Berlin",
      category: "Corporate News",
      excerpt:
        "Ad-hoc release: Siemens Energy announces early lifting of dividend restrictions following successful financial performance.",
      slug: "dividend-restriction-lifted-2025",
    },
    {
      title: "Energy business in India successfully listed",
      date: "June 19, 2025",
      location: "Mumbai",
      category: "Business Development",
      excerpt:
        "Siemens Energy's Indian operations successfully complete public listing, marking significant milestone in regional expansion.",
      slug: "india-business-listed-2025",
    },
    {
      title: "Siemens Energy secures investment grade rating from Moody's",
      date: "June 17, 2025",
      location: "Berlin",
      category: "Financial News",
      excerpt:
        "Credit rating agency Moody's upgrades Siemens Energy to investment grade, reflecting strong financial performance and outlook.",
      slug: "moodys-investment-grade-rating",
    },
    {
      title: "Siemens Energy replaces federal guarantee with new bank facility",
      date: "June 5, 2025",
      location: "Berlin",
      category: "Financial News",
      excerpt:
        "Company successfully transitions from federal guarantee to independent bank facility, demonstrating financial strength.",
      slug: "federal-guarantee-replacement",
    },
    {
      title: "Siemens Energy's Electrolyzer Awarded to Decarbonize Semiconductor Sector in Japan",
      date: "July 2, 2025",
      location: "Tokyo",
      category: "Technology",
      excerpt:
        "Major electrolyzer contract awarded for semiconductor industry decarbonization project in Japan, advancing green hydrogen adoption.",
      slug: "electrolyzer-japan-semiconductor",
    },
  ]

  const categories = [
    "All",
    "Financial Results",
    "Corporate News",
    "Business Development",
    "Financial News",
    "Technology",
  ]

  return (
    <div className="min-h-screen">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-gray-900 to-blue-900 text-white py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-5xl font-bold mb-6 text-balance">Press Hub</h1>
              <p className="text-xl mb-8 text-blue-100 text-pretty">
                Latest news, announcements, and updates from Siemens Energy
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-secondary hover:bg-secondary/90">
                  Subscribe to Updates
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white text-white hover:bg-white hover:text-gray-900 bg-transparent"
                >
                  Media Kit
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Filter Section */}
        <section className="py-8 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="flex flex-wrap gap-2 justify-center">
              {categories.map((category) => (
                <Badge
                  key={category}
                  variant={category === "All" ? "default" : "outline"}
                  className="cursor-pointer hover:bg-secondary hover:text-secondary-foreground"
                >
                  {category}
                </Badge>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Press Release */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-8">
                <Badge className="mb-4">Featured</Badge>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Latest News</h2>
              </div>

              <Card className="mb-12 border-2 border-secondary/20">
                <CardHeader>
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <Badge variant="secondary">Financial Results</Badge>
                    <span className="text-sm text-gray-500">August 6, 2025 • Munich</span>
                  </div>
                  <CardTitle className="text-2xl">
                    Strong quarterly results positions Siemens Energy towards the upper end of the full-year guidance
                    range
                  </CardTitle>
                  <CardDescription className="text-base">
                    With the highest quarterly order intake ever, Siemens Energy continues strong performance with
                    €16.6bn in orders and 64.6% growth on a comparable basis.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-3 gap-4 mb-6">
                    <div className="text-center p-4 bg-gray-50 rounded-lg">
                      <div className="text-2xl font-bold text-secondary">€16.6B</div>
                      <div className="text-sm text-gray-600">Order Intake</div>
                    </div>
                    <div className="text-center p-4 bg-gray-50 rounded-lg">
                      <div className="text-2xl font-bold text-secondary">64.6%</div>
                      <div className="text-sm text-gray-600">Growth Rate</div>
                    </div>
                    <div className="text-center p-4 bg-gray-50 rounded-lg">
                      <div className="text-2xl font-bold text-secondary">€136B</div>
                      <div className="text-sm text-gray-600">Order Backlog</div>
                    </div>
                  </div>
                  <Link href="/press-releases/strong-quarterly-results-q3-2025">
                    <Button className="bg-secondary hover:bg-secondary/90">Read Full Release</Button>
                  </Link>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Press Releases Grid */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Recent Press Releases</h2>
              <p className="text-lg text-gray-600">Stay updated with our latest announcements and developments</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {pressReleases.slice(1).map((release, index) => (
                <Card key={index} className="group hover:shadow-lg transition-all hover:-translate-y-1">
                  <CardHeader>
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <Badge variant="outline">{release.category}</Badge>
                      <span className="text-xs text-gray-500">{release.date}</span>
                    </div>
                    <CardTitle className="text-lg group-hover:text-secondary transition-colors line-clamp-2">
                      {release.title}
                    </CardTitle>
                    <CardDescription className="text-sm">{release.location}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 text-sm mb-4 line-clamp-3">{release.excerpt}</p>
                    <Link href={`/press-releases/${release.slug}`}>
                      <Button
                        variant="outline"
                        size="sm"
                        className="group-hover:bg-secondary group-hover:text-secondary-foreground bg-transparent"
                      >
                        Read More
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="text-center mt-12">
              <Button variant="outline" size="lg">
                Load More Press Releases
              </Button>
            </div>
          </div>
        </section>

        {/* Media Contact */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Media Contacts</h2>
                <p className="text-lg text-gray-600">Get in touch with our media relations team</p>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                <Card>
                  <CardHeader>
                    <CardTitle>Tim Proll-Gerwe</CardTitle>
                    <CardDescription>Head of Media Relations</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <p className="text-sm">
                        <strong>Email:</strong> tim.proll-gerwe@siemens-energy.com
                      </p>
                      <p className="text-sm">
                        <strong>Phone:</strong> +49 152 2283-5652
                      </p>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Oliver Sachgau</CardTitle>
                    <CardDescription>Press Spokesperson Finance</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <p className="text-sm">
                        <strong>Email:</strong> oliver.sachgau@siemens-energy.com
                      </p>
                      <p className="text-sm">
                        <strong>Phone:</strong> +49 173 2729231
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Newsletter Signup */}
        <section className="bg-secondary text-secondary-foreground py-16">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-4">Stay Informed</h2>
            <p className="text-xl text-secondary-foreground/90 mb-8 max-w-2xl mx-auto">
              Subscribe to our press release notifications and never miss important updates from Siemens Energy
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-2 rounded-md text-gray-900"
              />
              <Button className="bg-secondary-foreground text-secondary hover:bg-secondary-foreground/90">
                Subscribe
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
