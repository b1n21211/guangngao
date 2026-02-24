'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Menu, X, ShoppingCart, User } from 'lucide-react'
import { createClient } from '@/utils/supabase/client'

type AuthUser = {
  id: string
  email?: string
  phone?: string
}

export default function Navbar() {
  const router = useRouter()
  const [isOpen, setIsOpen] = useState(false)
  const [user, setUser] = useState<AuthUser | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchUser = async () => {
      const supabase = createClient()
      const {
        data: { user },
      } = await supabase.auth.getUser()
      if (user) {
        setUser({
          id: user.id,
          email: user.email ?? undefined,
          phone: user.phone ?? undefined,
        })
      } else {
        setUser(null)
      }
      setLoading(false)
    }

    fetchUser()
  }, [])

  const toggleMenu = () => {
    setIsOpen(!isOpen)
  }

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Products', href: '/products' },
    { name: 'About', href: '/about' },
    { name: 'Contact', href: '/contact' },
    { name: 'Blog', href: '/blog' },
  ]

  const handleLogout = async () => {
    const supabase = createClient()
    await supabase.auth.signOut()
    setUser(null)
    router.refresh()
  }

  const renderAuthSection = (variant: 'desktop' | 'mobile') => {
    if (loading) {
      return (
        <div
          className={
            variant === 'desktop'
              ? 'w-8 h-8 rounded-full bg-gray-100 animate-pulse'
              : 'h-10 rounded-md bg-gray-100 animate-pulse flex-1'
          }
        />
      )
    }

    if (!user) {
      return (
        <Link
          href="/auth/login"
          className={
            variant === 'desktop'
              ? 'text-gray-700 hover:text-blue-600'
              : 'flex items-center text-gray-700 hover:text-blue-600'
          }
        >
          <User className="h-5 w-5 mr-0 md:mr-2" />
          {variant === 'mobile' && <span>登录</span>}
        </Link>
      )
    }

    const label = user.email ?? user.phone ?? '账户'

    return (
      <div
        className={
          variant === 'desktop'
            ? 'flex items-center space-x-3'
            : 'flex items-center justify-between w-full'
        }
      >
        <button
          type="button"
          onClick={() => router.push('/profile')}
          className={
            variant === 'desktop'
              ? 'inline-flex items-center text-gray-700 hover:text-blue-600'
              : 'flex items-center text-gray-700 hover:text-blue-600'
          }
        >
          <User className="h-5 w-5 mr-2" />
          <span className="max-w-[160px] truncate text-sm">{label}</span>
        </button>
        <button
          type="button"
          onClick={handleLogout}
          className="text-xs px-3 py-1 rounded-full border border-gray-200 text-gray-600 hover:text-blue-600 hover:border-blue-300"
        >
          退出
        </button>
      </div>
    )
  }

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="flex-shrink-0 flex items-center">
              <span className="font-bold text-xl text-blue-600">OverseasWeb</span>
            </Link>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium transition-colors"
              >
                {link.name}
              </Link>
            ))}
            <div className="flex items-center space-x-4 ml-4">
              <button className="text-gray-700 hover:text-blue-600">
                <ShoppingCart className="h-5 w-5" />
              </button>
              {renderAuthSection('desktop')}
            </div>
          </div>

          <div className="flex md:hidden items-center">
            <button
              onClick={toggleMenu}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-blue-600 focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <div className="flex items-center space-x-4 px-3 py-2 border-t mt-2">
              <Link
                href="/cart"
                className="flex items-center text-gray-700 hover:text-blue-600"
              >
                <ShoppingCart className="h-5 w-5 mr-2" />
                Cart
              </Link>
              {renderAuthSection('mobile')}
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}
