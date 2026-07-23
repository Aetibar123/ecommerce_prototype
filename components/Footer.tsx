import Link from 'next/link'
import { Mail, Phone, MapPin } from 'lucide-react'

export function Footer() {
  return (
    <footer className="bg-primary/5 border-t border-border/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-lg font-bold text-primary-foreground">PC</span>
              </div>
              <span className="font-bold text-lg text-foreground">Premium Collections</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Curated luxury products for the discerning customer. Quality, craftsmanship, and elegance.
            </p>
          </div>

          {/* Shop */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Shop</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/products?category=watches" className="text-muted-foreground hover:text-foreground transition-colors">
                  Watches
                </Link>
              </li>
              <li>
                <Link href="/products?category=jewelry" className="text-muted-foreground hover:text-foreground transition-colors">
                  Jewelry
                </Link>
              </li>
              <li>
                <Link href="/products?category=accessories" className="text-muted-foreground hover:text-foreground transition-colors">
                  Accessories
                </Link>
              </li>
              <li>
                <Link href="/products?category=home" className="text-muted-foreground hover:text-foreground transition-colors">
                  Home & Lifestyle
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Customer Service</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                  Shipping & Returns
                </Link>
              </li>
              <li>
                <Link href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                  Size Guide
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Contact</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-center gap-2 hover:text-foreground transition-colors cursor-pointer">
                <Mail size={16} />
                <span>hello@premiumcollections.com</span>
              </li>
              <li className="flex items-center gap-2 hover:text-foreground transition-colors cursor-pointer">
                <Phone size={16} />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-start gap-2 hover:text-foreground transition-colors">
                <MapPin size={16} className="mt-0.5 flex-shrink-0" />
                <span>123 Luxury Lane, New York, NY 10001</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Newsletter */}
        <div className="mb-12 pb-12 border-b border-border/40">
          <div className="max-w-md">
            <h4 className="font-semibold text-foreground mb-3">Subscribe to Our Newsletter</h4>
            <p className="text-sm text-muted-foreground mb-4">Get exclusive offers and new product updates.</p>
            <form className="flex gap-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-2 bg-muted border border-border rounded-lg text-sm focus:outline-none focus:border-primary transition-colors"
                required
              />
              <button
                type="submit"
                className="px-6 py-2 bg-primary text-primary-foreground rounded-lg font-medium text-sm hover:bg-primary/90 transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-4">
            <Link href="#" className="hover:text-foreground transition-colors">
              Privacy Policy
            </Link>
            <span>•</span>
            <Link href="#" className="hover:text-foreground transition-colors">
              Terms of Service
            </Link>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-3 text-sm">
            <button className="hover:text-primary transition-colors">Facebook</button>
            <button className="hover:text-primary transition-colors">Twitter</button>
            <button className="hover:text-primary transition-colors">LinkedIn</button>
          </div>

          <div>&copy; 2024 Premium Collections. All rights reserved.</div>
        </div>
      </div>
    </footer>
  )
}
