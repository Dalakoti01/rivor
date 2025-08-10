'use client'

import Link from 'next/link'
import {
  FacebookIcon,
  InstagramIcon,
  TwitterIcon,
  YoutubeIcon
} from 'lucide-react'

const Footer = () => {
  return (
    <footer className="bg-[#1A365D] text-white pt-12 pb-6">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo + Social */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-[#D69E2E]">
              RIVOR
            </h3>
            <p className="text-sm mb-4">
              Luxury clothing that defines your style and elevates your
              presence.
            </p>
            <div className="flex space-x-4">
              <Link href="/" className="text-white hover:text-[#D69E2E] transition-colors">
                <FacebookIcon size={20} />
              </Link>
              <Link href="/" className="text-white hover:text-[#D69E2E] transition-colors">
                <InstagramIcon size={20} />
              </Link>
              <Link href="/" className="text-white hover:text-[#D69E2E] transition-colors">
                <TwitterIcon size={20} />
              </Link>
              <Link href="/" className="text-white hover:text-[#D69E2E] transition-colors">
                <YoutubeIcon size={20} />
              </Link>
            </div>
          </div>

          {/* Shop Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-[#D69E2E]">Shop</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/mens" className="text-sm hover:text-[#D69E2E] transition-colors">
                  Men's Collection
                </Link>
              </li>
              <li>
                <Link href="/womens" className="text-sm hover:text-[#D69E2E] transition-colors">
                  Women's Collection
                </Link>
              </li>
              <li>
                <Link href="/new-arrivals" className="text-sm hover:text-[#D69E2E] transition-colors">
                  New Arrivals
                </Link>
              </li>
              <li>
                <Link href="/" className="text-sm hover:text-[#D69E2E] transition-colors">
                  Sale
                </Link>
              </li>
              <li>
                <Link href="/" className="text-sm hover:text-[#D69E2E] transition-colors">
                  Accessories
                </Link>
              </li>
            </ul>
          </div>

          {/* Help Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-[#D69E2E]">Help</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-sm hover:text-[#D69E2E] transition-colors">
                  Customer Service
                </Link>
              </li>
              <li>
                <Link href="/" className="text-sm hover:text-[#D69E2E] transition-colors">
                  Track Order
                </Link>
              </li>
              <li>
                <Link href="/" className="text-sm hover:text-[#D69E2E] transition-colors">
                  Returns & Exchanges
                </Link>
              </li>
              <li>
                <Link href="/" className="text-sm hover:text-[#D69E2E] transition-colors">
                  Shipping Information
                </Link>
              </li>
              <li>
                <Link href="/" className="text-sm hover:text-[#D69E2E] transition-colors">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-[#D69E2E]">Contact</h4>
            <address className="not-italic text-sm space-y-2">
              <p>1234 Fashion Avenue</p>
              <p>Mumbai, Maharashtra 400001</p>
              <p>India</p>
              <p className="pt-2">Email: contact@rivorattire.com</p>
              <p>Phone: +91 9027226881</p>
            </address>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 mt-8 pt-6 text-sm text-center">
          <p>
            &copy; {new Date().getFullYear()} RIVOR. All rights reserved.
          </p>
          <div className="flex justify-center space-x-4 mt-2">
            <Link href="/privacy-policy" className="hover:text-[#D69E2E] transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms-of-service" className="hover:text-[#D69E2E] transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
