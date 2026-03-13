'use client';

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/router'
import { getAuthUser, logout } from '../lib/api'

export default function Navbar() {
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('')
  const [authUser, setAuthUser] = useState(null)

  useEffect(() => {
    const syncAuth = () => {
      setAuthUser(getAuthUser())
    }

    syncAuth()
    window.addEventListener('auth-changed', syncAuth)

    return () => {
      window.removeEventListener('auth-changed', syncAuth)
    }
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY
      setIsScrolled(scrollPosition > 50)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    if (open) {
      window.addEventListener('keydown', handleKeyDown)
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [open])

  const navLinks = [
    { href: '/', label: 'Home', id: 'home' },
    { href: '/programs', label: 'Programs', id: 'programs' },
    { href: '/approach', label: 'Approach', id: 'approach' },
    { href: '/engagements', label: 'Engagements', id: 'engagements' },
    { href: '/results', label: 'Results', id: 'results' },
    { href: '/contact', label: 'Contact', id: 'contact' },
  ]

  useEffect(() => {
    if (router.pathname.startsWith('/programs')) {
      setActiveSection('programs')
      return
    }

    const matchingLink = navLinks.find((link) => link.href === router.pathname)
    setActiveSection(matchingLink ? matchingLink.id : '')
  }, [router.pathname])

  const handleLinkClick = () => {
    setOpen(false)
  }

  const handleLogout = async () => {
    await logout()
    setOpen(false)
    router.push('/login')
  }

  return (
    <>
      <nav 
        className={`navbar-main fixed w-full top-0 left-0 z-50 transition-all duration-300 ${
          isScrolled 
            ? 'navbar-scrolled' 
            : 'navbar-transparent'
        }`}
        role="navigation"
        aria-label="Main navigation"
      >
        <div className="container mx-auto px-4 lg:px-6">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <Link 
              href="/" 
              className="navbar-logo flex items-center space-x-3 group"
              onClick={handleLinkClick}
            >
              <img 
                src="/logo-wide.png" 
                className={`h-8 md:h-10 max-w-[200px] object-contain transition-all duration-300 ${
                  isScrolled ? 'navbar-logo-dark' : 'navbar-logo-light'
                }`} 
                alt="Leadership Development Logo" 
              />
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-1">
              {navLinks.map((link) => (
                <Link
                  key={link.id}
                  href={link.href}
                  onClick={handleLinkClick}
                  className={`navbar-link ${
                    activeSection === link.id ? 'navbar-link-active' : ''
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* CTA Button & Mobile Menu Toggle */}
            <div className="flex items-center space-x-4">
              {authUser ? (
                <>
                  <Link
                    href="/profile"
                    onClick={handleLinkClick}
                    className="hidden lg:inline-flex text-sm font-semibold text-primary-dark hover:text-gold-main transition"
                  >
                    Profile
                  </Link>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="navbar-cta hidden lg:inline-flex"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link
                    href="/login"
                    onClick={handleLinkClick}
                    className="hidden lg:inline-flex text-sm font-semibold text-primary-dark hover:text-gold-main transition"
                  >
                    Login
                  </Link>
                  <Link
                    href="/register"
                    onClick={handleLinkClick}
                    className="navbar-cta hidden lg:inline-flex"
                  >
                    Register
                  </Link>
                </>
              )}

              {/* Mobile Menu Button */}
              <button
                onClick={() => setOpen(!open)}
                type="button"
                className="navbar-menu-toggle lg:hidden"
                aria-expanded={open}
                aria-controls="mobile-menu"
                aria-label="Toggle navigation menu"
              >
                <span className="sr-only">Open main menu</span>
                <div className="relative w-6 h-6">
                  <span 
                    className={`navbar-menu-line absolute top-0 left-0 w-full h-0.5 transition-all duration-300 ${
                      open ? 'rotate-45 top-2.5' : ''
                    }`}
                  />
                  <span 
                    className={`navbar-menu-line absolute top-2.5 left-0 w-full h-0.5 transition-all duration-300 ${
                      open ? 'opacity-0' : 'opacity-100'
                    }`}
                  />
                  <span 
                    className={`navbar-menu-line absolute top-5 left-0 w-full h-0.5 transition-all duration-300 ${
                      open ? '-rotate-45 top-2.5' : ''
                    }`}
                  />
                </div>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div 
        id="mobile-menu"
        className={`navbar-mobile-overlay lg:hidden ${open ? 'navbar-mobile-open' : ''}`}
        aria-hidden={!open}
      >
        {/* Backdrop */}
        <div 
          className="navbar-mobile-backdrop"
          onClick={() => setOpen(false)}
          aria-hidden="true"
        />

        {/* Menu Panel */}
        <aside 
          className={`navbar-mobile-panel ${open ? 'navbar-mobile-panel-open' : ''}`}
        >
          <div className="flex flex-col h-full">
            {/* Mobile Header */}
            <div className="flex items-center justify-between p-6 border-b border-gold-main/20">
              <Link 
                href="/" 
                onClick={handleLinkClick}
                className="flex items-center space-x-3"
              >
                <img 
                  src="/logo-wide.png" 
                  className="h-8 max-w-[180px] object-contain" 
                  alt="Logo" 
                />
              </Link>
              <button 
                onClick={() => setOpen(false)}
                className="navbar-close-btn"
                aria-label="Close menu"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Mobile Navigation Links */}
            <nav className="flex-1 overflow-y-auto py-6">
              <ul className="space-y-1 px-6">
                {navLinks.map((link) => (
                  <li key={link.id}>
                    <Link
                      href={link.href}
                      onClick={handleLinkClick}
                      className={`navbar-mobile-link ${
                        activeSection === link.id ? 'navbar-mobile-link-active' : ''
                      }`}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Mobile CTA */}
            <div className="p-6 border-t border-gray-200">
              {authUser ? (
                <div className="space-y-3">
                  <Link
                    href="/profile"
                    onClick={handleLinkClick}
                    className="navbar-mobile-cta w-full text-center"
                  >
                    Profile
                  </Link>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="navbar-mobile-cta w-full"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  <Link
                    href="/login"
                    onClick={handleLinkClick}
                    className="navbar-mobile-cta w-full text-center"
                  >
                    Login
                  </Link>
                  <Link
                    href="/register"
                    onClick={handleLinkClick}
                    className="navbar-mobile-cta w-full text-center"
                  >
                    Register
                  </Link>
                </div>
              )}
            </div>
          </div>
        </aside>
      </div>
    </>
  )
}
