import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { Facebook, Twitter, Linkedin, Youtube, Mail, Phone, MapPin, ArrowRight } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4">
        {/* Main Footer Content */}
        <div className="py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Company Info */}
            <div className="space-y-4">
              <div className="text-2xl font-bold">
                <span className="text-primary-foreground">ENERGY</span>{" "}
                <span className="text-secondary">SOLUTIONS</span>
              </div>
              <p className="text-primary-foreground/80 leading-relaxed">
                A global leader in energy technology, empowering companies and nations to achieve sustainable, reliable,
                and affordable energy solutions.
              </p>
              <div className="flex space-x-4">
                <Button variant="ghost" size="icon" className="hover:bg-primary-foreground/10">
                  <Facebook className="h-5 w-5" />
                </Button>
                <Button variant="ghost" size="icon" className="hover:bg-primary-foreground/10">
                  <Twitter className="h-5 w-5" />
                </Button>
                <Button variant="ghost" size="icon" className="hover:bg-primary-foreground/10">
                  <Linkedin className="h-5 w-5" />
                </Button>
                <Button variant="ghost" size="icon" className="hover:bg-primary-foreground/10">
                  <Youtube className="h-5 w-5" />
                </Button>
              </div>
            </div>

            {/* Solutions */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Solutions</h3>
              <ul className="space-y-3">
                <li>
                  <Link
                    href="/solutions/renewable"
                    className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                  >
                    Renewable Energy
                  </Link>
                </li>
                <li>
                  <Link
                    href="/solutions/grid"
                    className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                  >
                    Smart Grid Technology
                  </Link>
                </li>
                <li>
                  <Link
                    href="/solutions/storage"
                    className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                  >
                    Energy Storage
                  </Link>
                </li>
                <li>
                  <Link
                    href="/solutions/industrial"
                    className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                  >
                    Industrial Solutions
                  </Link>
                </li>
              </ul>
            </div>

            {/* Industries */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Industries</h3>
              <ul className="space-y-3">
                <li>
                  <Link
                    href="/industries/utilities"
                    className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                  >
                    Utilities
                  </Link>
                </li>
                <li>
                  <Link
                    href="/industries/manufacturing"
                    className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                  >
                    Manufacturing
                  </Link>
                </li>
                <li>
                  <Link
                    href="/industries/transportation"
                    className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                  >
                    Transportation
                  </Link>
                </li>
                <li>
                  <Link
                    href="/industries/buildings"
                    className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                  >
                    Buildings
                  </Link>
                </li>
              </ul>
            </div>

            {/* Contact & Newsletter */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Stay Connected</h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <Phone className="h-4 w-4 text-secondary" />
                  <span className="text-primary-foreground/80">+1 (555) 123-4567</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Mail className="h-4 w-4 text-secondary" />
                  <span className="text-primary-foreground/80">info@energysolutions.com</span>
                </div>
                <div className="flex items-start space-x-3">
                  <MapPin className="h-4 w-4 text-secondary mt-1" />
                  <span className="text-primary-foreground/80">
                    123 Energy Drive
                    <br />
                    Innovation City, IC 12345
                  </span>
                </div>
              </div>

              <div className="pt-4">
                <h4 className="font-medium mb-3">Newsletter</h4>
                <div className="flex space-x-2">
                  <Input
                    placeholder="Your email"
                    className="bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/60"
                  />
                  <Button variant="secondary" size="icon">
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <Separator className="bg-primary-foreground/20" />

        {/* Bottom Footer */}
        <div className="py-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
            <div className="flex flex-col md:flex-row md:items-center space-y-2 md:space-y-0 md:space-x-6">
              <p className="text-primary-foreground/80">© 2025 Energy Solutions. All rights reserved.</p>
              <div className="flex space-x-6">
                <Link
                  href="/privacy"
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                >
                  Privacy Policy
                </Link>
                <Link
                  href="/terms"
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                >
                  Terms of Service
                </Link>
                <Link
                  href="/cookies"
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                >
                  Cookie Policy
                </Link>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-primary-foreground/80">Learn more about a career with Energy Solutions</span>
              <Button variant="secondary" size="sm">
                Explore Careers
              </Button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
