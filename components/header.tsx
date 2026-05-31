"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState, useEffect } from "react"
import { Menu, X } from "lucide-react"
import { CONTACTS } from "@/config/constants"

const navItems = [
  { href: "/", label: "Главная" },
  { href: "/services", label: "Массажи" },
  { href: "/training", label: "Обучение" },
  { href: "/reviews", label: "Отзывы" },
]

export function Header() {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    }
    
    return () => { document.body.style.overflow = "auto" };
  }, [isOpen]);

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled 
          ? "bg-background/90 backdrop-blur-md border-b border-border py-4" 
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="group relative">
            <span className="font-serif text-xl md:text-2xl tracking-tight">
              <span className="text-primary font-medium">Eastern</span>
              <span className="text-foreground/80 font-light">Wellness</span>
            </span>
            <span className="absolute -bottom-1 left-0 w-0 h-px bg-primary transition-all duration-300 group-hover:w-full" />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-12">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`relative text-sm uppercase tracking-widest transition-colors duration-300 ${
                  pathname === item.href
                    ? "text-primary"
                    : "text-foreground/60 hover:text-foreground"
                }`}
              >
                {item.label}
                {pathname === item.href && (
                  <span className="absolute -bottom-1 left-0 w-full h-px bg-primary" />
                )}
              </Link>
            ))}
          </nav>

          {/* CTA Button */}
          <Link
            href={`https://t.me/${CONTACTS.telegram}`}
            target="_blank"
            className="hidden md:flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg text-sm uppercase tracking-widest transition-all duration-300 hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/25 hover:-translate-y-0.5"
          >
            Записаться
          </Link>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-foreground"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div 
        className={`md:hidden fixed inset-0 top-[72px] bg-background transition-all duration-500 ${
          isOpen ? "opacity-100 visible" : "opacity-0 invisible pointer-events-none"
        }`}
        style={{
          height: "calc(100dvh - 72px)",
        }}
      >
        <nav className="flex flex-col items-center justify-center h-full gap-8">
          {navItems.map((item, index) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className={`text-2xl font-serif transition-all duration-500 ${
                pathname === item.href
                  ? "text-primary"
                  : "text-foreground/60 hover:text-foreground"
              }`}
              style={{ 
                transitionDelay: isOpen ? `${index * 100}ms` : "0ms",
                transform: isOpen ? "translateY(0)" : "translateY(20px)",
                opacity: isOpen ? 1 : 0
              }}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href={`https://t.me/${CONTACTS.telegram}`}
            target="_blank"
            onClick={() => setIsOpen(false)}
            className="mt-8 px-8 py-4 bg-primary text-primary-foreground rounded-lg uppercase tracking-widest transition-all duration-500"
            style={{ 
              transitionDelay: isOpen ? "400ms" : "0ms",
              transform: isOpen ? "translateY(0)" : "translateY(20px)",
              opacity: isOpen ? 1 : 0
            }}
          >
            Записаться
          </Link>
        </nav>
      </div>
    </header>
  )
}
