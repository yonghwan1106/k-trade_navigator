"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { EnhancedButton } from "@/components/ui/enhanced-button"
import { User, LogOut, Settings, Globe, Menu, X } from "lucide-react"
import { useState } from "react"

export function Header() {
  const pathname = usePathname()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const navItems = [
    { href: "/dashboard", label: "대시보드", icon: "📊" },
    { href: "/buyers", label: "바이어 매칭", icon: "🎯" },
    { href: "/market", label: "시장 분석", icon: "📈" },
    { href: "/culture", label: "문화 가이드", icon: "🌏" },
  ]

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-sm">
      <div className="container mx-auto flex h-20 items-center justify-between px-4">
        {/* Logo */}
        <div className="flex items-center space-x-4">
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="relative">
              <Globe className="h-10 w-10 text-korean-blue group-hover:text-blue-700 transition-colors" />
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
            </div>
            <div>
              <span className="text-2xl font-bold bg-gradient-to-r from-korean-blue to-blue-700 bg-clip-text text-transparent">
                K-Trade Navigator
              </span>
              <div className="text-xs text-gray-500 font-medium">글로벌 무역 AI 플랫폼</div>
            </div>
          </Link>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-1">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href}>
              <div className={`relative px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 group ${
                pathname === item.href
                  ? "bg-korean-blue text-white shadow-md"
                  : "text-gray-600 hover:text-korean-blue hover:bg-korean-blue/5"
              }`}>
                <span className="mr-2">{item.icon}</span>
                {item.label}
                {pathname === item.href && (
                  <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-white rounded-full"></div>
                )}
              </div>
            </Link>
          ))}
        </nav>

        {/* Desktop User Menu */}
        <div className="hidden md:flex items-center space-x-3">
          <div className="flex items-center space-x-2 px-3 py-2 bg-gray-50 rounded-lg">
            <div className="w-8 h-8 bg-gradient-to-r from-korean-blue to-blue-700 rounded-full flex items-center justify-center">
              <User className="h-4 w-4 text-white" />
            </div>
            <span className="text-sm font-medium text-gray-700">김수출님</span>
          </div>

          <EnhancedButton variant="ghost" size="sm">
            <Settings className="h-4 w-4" />
          </EnhancedButton>

          <EnhancedButton variant="outline" size="sm">
            <LogOut className="h-4 w-4 mr-2" />
            로그아웃
          </EnhancedButton>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? (
            <X className="h-6 w-6 text-gray-600" />
          ) : (
            <Menu className="h-6 w-6 text-gray-600" />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-gray-200 bg-white">
          <div className="container mx-auto px-4 py-4">
            <nav className="space-y-2">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <div className={`flex items-center px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                    pathname === item.href
                      ? "bg-korean-blue text-white"
                      : "text-gray-600 hover:bg-gray-50"
                  }`}>
                    <span className="mr-3">{item.icon}</span>
                    {item.label}
                  </div>
                </Link>
              ))}
            </nav>

            <div className="mt-4 pt-4 border-t border-gray-200">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 bg-gradient-to-r from-korean-blue to-blue-700 rounded-full flex items-center justify-center">
                    <User className="h-4 w-4 text-white" />
                  </div>
                  <span className="text-sm font-medium text-gray-700">김수출님</span>
                </div>
                <div className="flex space-x-2">
                  <EnhancedButton variant="ghost" size="sm">
                    <Settings className="h-4 w-4" />
                  </EnhancedButton>
                  <EnhancedButton variant="outline" size="sm">
                    <LogOut className="h-4 w-4" />
                  </EnhancedButton>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}