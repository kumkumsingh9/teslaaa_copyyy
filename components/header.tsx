"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"
import { Menu, X, Search, Globe } from "lucide-react"
import { cn } from "@/lib/utils"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="text-2xl font-bold">
              <span className="text-primary">ENERGY</span> <span className="text-secondary">SOLUTIONS</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <NavigationMenu className="hidden lg:flex">
            <NavigationMenuList>

              <NavigationMenuItem>
                <NavigationMenuTrigger>Company</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <div className="flex items-center gap-4 p-6 w-[400px]">
                    <div className="w-16 h-16 bg-gray-100 rounded flex items-center justify-center overflow-hidden mr-4">
                      <img src="/placeholder-logo.png" alt="Company Logo" className="w-full h-full object-contain" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold mb-2">Mission</h3>
                      <p className="text-gray-600 text-sm mb-4">Empowering a sustainable energy future.</p>
                      <h3 className="text-lg font-semibold mb-2">Vision</h3>
                      <p className="text-gray-600 text-sm">Innovating for global energy transformation.</p>
                    </div>
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuTrigger>Industries</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2">
                    <ListItem href="/industries/utilities" title="Utilities">
                      Power generation and distribution solutions
                    </ListItem>
                    <ListItem href="/industries/manufacturing" title="Manufacturing">
                      Industrial energy efficiency and automation
                    </ListItem>
                    <ListItem href="/industries/transportation" title="Transportation">
                      Electric mobility and charging infrastructure
                    </ListItem>
                    <ListItem href="/industries/buildings" title="Buildings">
                      Smart building technologies and HVAC systems
                    </ListItem>
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <Link href="/sustainability" legacyBehavior passHref>
                  <NavigationMenuLink className="group inline-flex h-10 w-max items-center justify-center rounded-md bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-[active]:bg-accent/50 data-[state=open]:bg-accent/50">
                    Sustainability
                  </NavigationMenuLink>
                </Link>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <Link href="/about" legacyBehavior passHref>
                  <NavigationMenuLink className="group inline-flex h-10 w-max items-center justify-center rounded-md bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-[active]:bg-accent/50 data-[state=open]:bg-accent/50">
                    About
                  </NavigationMenuLink>
                </Link>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>

          {/* Right side actions */}
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="icon" className="hidden md:flex">
              <Search className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon" className="hidden md:flex">
              <Globe className="h-4 w-4" />
            </Button>
            <Button className="hidden md:flex">Contact Us</Button>

            {/* Mobile menu button */}
            <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 border-t">
              {/* Removed Home link */}
              <Link href="/company" className="block px-3 py-2 text-base font-medium hover:bg-accent rounded-md">
                Company
              </Link>
              <Link href="/industries" className="block px-3 py-2 text-base font-medium hover:bg-accent rounded-md">
                Industries
              </Link>
              <Link href="/sustainability" className="block px-3 py-2 text-base font-medium hover:bg-accent rounded-md">
                Sustainability
              </Link>
              
              <Link href="/about" className="block px-3 py-2 text-base font-medium hover:bg-accent rounded-md">
                About
              </Link>
              <div className="pt-4 border-t">
                <Button className="w-full">Contact Us</Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}

const ListItem = ({ className, title, children, ...props }: any) => {
  return (
    <li>
      <NavigationMenuLink asChild>
        <a
          className={cn(
            "block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground",
            className,
          )}
          {...props}
        >
          <div className="text-sm font-medium leading-none">{title}</div>
          <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">{children}</p>
        </a>
      </NavigationMenuLink>
    </li>
  )
}
