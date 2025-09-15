import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function ProductOfferingsPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-slate-50 to-blue-50 py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-5xl font-bold text-gray-900 mb-6 text-balance">Product Offerings</h1>
              <p className="text-xl text-gray-600 mb-8 text-pretty">
                Comprehensive range of energy technology products designed to support your energy transition journey
              </p>
            </div>
          </div>
        </section>

        {/* Product Categories */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <Tabs defaultValue="generation" className="w-full">
              <TabsList className="grid w-full grid-cols-4 mb-8">
                <TabsTrigger value="generation">Power Generation</TabsTrigger>
                <TabsTrigger value="transmission">Transmission</TabsTrigger>
                <TabsTrigger value="industrial">Industrial</TabsTrigger>
                <TabsTrigger value="renewable">Renewable</TabsTrigger>
              </TabsList>

              <TabsContent value="generation" className="space-y-8">
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Gas Turbines</CardTitle>
                      <CardDescription>High-efficiency gas turbines for power generation</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2 text-sm text-gray-600 mb-4">
                        <li>• SGT-800 Industrial Gas Turbine</li>
                        <li>• SGT-400 Aeroderivative</li>
                        <li>• SGT-A65 TR Turbine</li>
                      </ul>
                      <Button variant="outline" className="w-full bg-transparent">
                        View Details
                      </Button>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Steam Turbines</CardTitle>
                      <CardDescription>Reliable steam turbines for various applications</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2 text-sm text-gray-600 mb-4">
                        <li>• SST-900 Steam Turbine</li>
                        <li>• SST-600 Industrial</li>
                        <li>• SST-300 Compact</li>
                      </ul>
                      <Button variant="outline" className="w-full bg-transparent">
                        View Details
                      </Button>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Generators</CardTitle>
                      <CardDescription>High-performance generators and electrical systems</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2 text-sm text-gray-600 mb-4">
                        <li>• SGen-2000P Generator</li>
                        <li>• SGen-1000A Air-cooled</li>
                        <li>• SGen-3000H Hydrogen-cooled</li>
                      </ul>
                      <Button variant="outline" className="w-full bg-transparent">
                        View Details
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="transmission" className="space-y-8">
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>HVDC Systems</CardTitle>
                      <CardDescription>High-voltage direct current transmission solutions</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2 text-sm text-gray-600 mb-4">
                        <li>• HVDC Plus Technology</li>
                        <li>• HVDC Classic Systems</li>
                        <li>• Grid Access Solutions</li>
                      </ul>
                      <Button variant="outline" className="w-full bg-transparent">
                        View Details
                      </Button>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Transformers</CardTitle>
                      <CardDescription>Power transformers for grid applications</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2 text-sm text-gray-600 mb-4">
                        <li>• Power Transformers</li>
                        <li>• Distribution Transformers</li>
                        <li>• Special Application Transformers</li>
                      </ul>
                      <Button variant="outline" className="w-full bg-transparent">
                        View Details
                      </Button>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Substations</CardTitle>
                      <CardDescription>Complete substation solutions and equipment</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2 text-sm text-gray-600 mb-4">
                        <li>• GIS Substations</li>
                        <li>• AIS Substations</li>
                        <li>• Mobile Substations</li>
                      </ul>
                      <Button variant="outline" className="w-full bg-transparent">
                        View Details
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="industrial" className="space-y-8">
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Compressors</CardTitle>
                      <CardDescription>Industrial compression solutions</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2 text-sm text-gray-600 mb-4">
                        <li>• Centrifugal Compressors</li>
                        <li>• Axial Compressors</li>
                        <li>• Reciprocating Compressors</li>
                      </ul>
                      <Button variant="outline" className="w-full bg-transparent">
                        View Details
                      </Button>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Heat Recovery</CardTitle>
                      <CardDescription>Waste heat recovery systems</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2 text-sm text-gray-600 mb-4">
                        <li>• Steam Generators</li>
                        <li>• Heat Exchangers</li>
                        <li>• Organic Rankine Cycle</li>
                      </ul>
                      <Button variant="outline" className="w-full bg-transparent">
                        View Details
                      </Button>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Process Equipment</CardTitle>
                      <CardDescription>Specialized industrial process equipment</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2 text-sm text-gray-600 mb-4">
                        <li>• Process Gas Compressors</li>
                        <li>• Industrial Pumps</li>
                        <li>• Turboexpanders</li>
                      </ul>
                      <Button variant="outline" className="w-full bg-transparent">
                        View Details
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="renewable" className="space-y-8">
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Wind Turbines</CardTitle>
                      <CardDescription>Onshore and offshore wind turbine solutions</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2 text-sm text-gray-600 mb-4">
                        <li>• SG 14-236 DD Offshore</li>
                        <li>• SG 5.8-170 Onshore</li>
                        <li>• SG 4.5-145 Onshore</li>
                      </ul>
                      <Button variant="outline" className="w-full bg-transparent">
                        View Details
                      </Button>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Energy Storage</CardTitle>
                      <CardDescription>Battery and energy storage systems</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2 text-sm text-gray-600 mb-4">
                        <li>• Fluence Energy Storage</li>
                        <li>• Grid-scale BESS</li>
                        <li>• Hybrid Solutions</li>
                      </ul>
                      <Button variant="outline" className="w-full bg-transparent">
                        View Details
                      </Button>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Grid Integration</CardTitle>
                      <CardDescription>Solutions for renewable grid integration</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2 text-sm text-gray-600 mb-4">
                        <li>• Power Converters</li>
                        <li>• Grid Stabilization</li>
                        <li>• Smart Inverters</li>
                      </ul>
                      <Button variant="outline" className="w-full bg-transparent">
                        View Details
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
