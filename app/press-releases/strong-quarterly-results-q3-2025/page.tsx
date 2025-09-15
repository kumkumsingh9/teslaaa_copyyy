import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"

export default function StrongQuarterlyResultsPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        {/* Article Header */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <Link href="/press-releases" className="text-secondary hover:underline mb-4 inline-block">
                ← Back to Press Releases
              </Link>

              <div className="mb-6">
                <Badge className="mb-4">Financial Results</Badge>
                <div className="text-sm text-gray-500 mb-4">August 6, 2025 • Munich</div>
                <h1 className="text-4xl font-bold text-gray-900 mb-4 text-balance">
                  Strong quarterly results positions Siemens Energy towards the upper end of the full-year guidance
                  range
                </h1>
              </div>

              {/* Key Highlights */}
              <div className="bg-gray-50 rounded-lg p-6 mb-8">
                <h2 className="text-xl font-bold mb-4">Key Highlights</h2>
                <ul className="space-y-2 text-gray-700">
                  <li>• Highest quarterly order intake ever at €16.6bn</li>
                  <li>• 64.6% growth on comparable basis across all segments</li>
                  <li>• Record order backlog reaches €136bn</li>
                  <li>• Revenue growth of 13.5% to €9.7bn</li>
                  <li>• Profit before Special items: €497m (5.1% margin)</li>
                  <li>• Net income of €697m vs. net loss of €102m in Q3 2024</li>
                </ul>
              </div>

              {/* Financial Metrics */}
              <div className="grid md:grid-cols-3 gap-6 mb-8">
                <div className="text-center p-6 bg-secondary text-secondary-foreground rounded-lg">
                  <div className="text-3xl font-bold mb-2">€16.6B</div>
                  <div className="text-secondary-foreground/80">Order Intake</div>
                </div>
                <div className="text-center p-6 bg-secondary text-secondary-foreground rounded-lg">
                  <div className="text-3xl font-bold mb-2">64.6%</div>
                  <div className="text-secondary-foreground/80">Growth Rate</div>
                </div>
                <div className="text-center p-6 bg-secondary text-secondary-foreground rounded-lg">
                  <div className="text-3xl font-bold mb-2">€136B</div>
                  <div className="text-secondary-foreground/80">Order Backlog</div>
                </div>
              </div>

              {/* Article Content */}
              <div className="prose prose-lg max-w-none">
                <p className="text-lg text-gray-700 leading-relaxed mb-6">
                  With the highest quarterly order intake ever, Siemens Energy was able to continue the strong
                  performance of the first half of the year also during the third quarter. At €16.6bn, Siemens Energy
                  further improved on the record order intake of both last year and the previous quarters.
                </p>

                <p className="text-gray-700 leading-relaxed mb-6">
                  On a comparable basis (excluding currency translation and portfolio effects), orders exceeded prior
                  year's figure by 64.6%. All segments contributed to this growth, especially Siemens Gamesa with two
                  large offshore orders in the Baltic Sea. Book-to-bill ratio was 1.70, driving the order backlog to a
                  new record level of €136bn.
                </p>

                <p className="text-gray-700 leading-relaxed mb-6">
                  Revenue continued to grow at a double-digit percentage rate to €9.7bn, representing an increase of
                  13.5% on a comparable basis. Siemens Energy's Profit before Special items was €497m (Q3 FY 2024: €49m)
                  and the corresponding margin was 5.1%.
                </p>

                <blockquote className="border-l-4 border-secondary pl-6 my-8 bg-gray-50 p-6 rounded-r-lg">
                  <p className="text-lg italic text-gray-700 mb-4">
                    "Our businesses delivered another strong quarter, continuing the solid performance of this fiscal
                    year. This puts us on track to meet the upgraded guidance issued in the second quarter, and we are
                    currently trending towards the upper end of the range."
                  </p>
                  <footer className="text-gray-600">
                    <strong>Christian Bruch</strong>, President and CEO of Siemens Energy AG
                  </footer>
                </blockquote>

                <h3 className="text-2xl font-bold text-gray-900 mb-4">Financial Performance</h3>
                <p className="text-gray-700 leading-relaxed mb-6">
                  Siemens Energy achieved a Net income of €697m (Q3 FY 2024: Net loss €102m). The corresponding basic
                  earnings per share amounted to €0.71 (Q3 FY 2024: negative €0.16). Free cash flow pre tax amounted to
                  €419m (Q3 FY 2024: €727m) and was in line with expectations.
                </p>

                <h3 className="text-2xl font-bold text-gray-900 mb-4">Outlook</h3>
                <p className="text-gray-700 leading-relaxed mb-6">
                  Siemens Energy reaffirms the raised outlook issued in the second quarter with a tendency towards the
                  upper end of the guided ranges. For fiscal year 2025, the comparable revenue growth is expected in a
                  range of 13% to 15% and the Profit margin before Special items between 4% and 6%.
                </p>

                <div className="bg-blue-50 p-6 rounded-lg mb-8">
                  <h4 className="font-bold mb-3">Business Area Outlook:</h4>
                  <ul className="space-y-2 text-sm">
                    <li>
                      • <strong>Gas Services:</strong> 11-13% revenue growth, 11-13% profit margin
                    </li>
                    <li>
                      • <strong>Grid Technologies:</strong> 24-26% revenue growth, 14-16% profit margin
                    </li>
                    <li>
                      • <strong>Transformation of Industry:</strong> 13-15% revenue growth, 9-11% profit margin
                    </li>
                    <li>
                      • <strong>Siemens Gamesa:</strong> 0-2% revenue growth, ~€1.3bn negative profit
                    </li>
                  </ul>
                </div>
              </div>

              {/* Download Section */}
              <div className="border-t pt-8 mt-8">
                <h3 className="text-xl font-bold mb-4">Downloads</h3>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button className="bg-secondary hover:bg-secondary/90">Download Full Earnings Release (PDF)</Button>
                  <Button variant="outline">Download Financial Presentation</Button>
                </div>
              </div>

              {/* Contact Information */}
              <div className="bg-gray-50 rounded-lg p-6 mt-8">
                <h3 className="text-xl font-bold mb-4">Media Contacts</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <p className="font-semibold">Tim Proll-Gerwe</p>
                    <p className="text-sm text-gray-600">Head of Media Relations</p>
                    <p className="text-sm">tim.proll-gerwe@siemens-energy.com</p>
                    <p className="text-sm">+49 152 2283-5652</p>
                  </div>
                  <div>
                    <p className="font-semibold">Oliver Sachgau</p>
                    <p className="text-sm text-gray-600">Press Spokesperson Finance</p>
                    <p className="text-sm">oliver.sachgau@siemens-energy.com</p>
                    <p className="text-sm">+49 173 2729231</p>
                  </div>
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
