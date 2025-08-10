'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  ShoppingBagIcon,
  UserIcon,
  SearchIcon,
  MenuIcon,
  XIcon
} from 'lucide-react'
import { useSelector } from 'react-redux'

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const navLinks = [
    { label: 'Men', path: '/mens' },
    { label: 'Women', path: '/womens' },
    { label: 'New Arrivals', path: '/new-arrivals' },
  ]
  const {items} = useSelector((store) => store.cart)

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="text-2xl font-bold text-[#1A365D] cursor-pointer">
            RIVOR
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                href={link.path}
                className="font-medium text-[#1A365D] hover:text-[#D69E2E] transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Icons */}
          <div className="flex items-center space-x-4">
            <button className="text-[#1A365D] hover:text-[#D69E2E] transition-colors">
              <SearchIcon size={20} />
            </button>
            {/* <button className="text-[#1A365D] hover:text-[#D69E2E] transition-colors">
              <UserIcon size={20} />
            </button> */}
            <Link
              href="/cart"
              className="text-[#1A365D] hover:text-[#D69E2E] transition-colors relative"
            >
              <ShoppingBagIcon size={20} />
              <span className="absolute -top-2 -right-2 bg-[#D69E2E] text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                {items.length}
              </span>
            </Link>

            {/* Mobile Menu Toggle */}
            <button
              className="md:hidden text-[#1A365D]"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <XIcon size={24} /> : <MenuIcon size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden pt-4 pb-2 space-y-3">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                href={link.path}
                className="block py-2 font-medium text-[#1A365D] hover:text-[#D69E2E] transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        )}
      </div>
    </header>
  )
}

export default Navbar
