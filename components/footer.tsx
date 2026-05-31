"use client"

import Link from "next/link"
import { Send, ArrowUpRight } from "lucide-react"
import {
  BRAND_TAGLINE,
  CONTACTS,
  DIPLOMA_VERIFY_URL,
  LICENSE_VERIFY_URL,
} from "@/config/constants"

const navItems = [
  { href: "/", label: "Главная" },
  { href: "/services", label: "Массажи" },
  { href: "/training", label: "Обучение" },
  { href: "/reviews", label: "Отзывы" },
]

export function Footer() {
  return (
    <footer className="bg-foreground text-background">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-5 space-y-8">
            <Link href="/" className="inline-block">
              <span className="font-serif text-3xl md:text-4xl tracking-tight">
                <span className="text-primary font-medium">Eastern</span>
                <span className="text-background/80 font-light">Wellness</span>
              </span>
            </Link>
            <p className="text-background/60 text-lg leading-relaxed max-w-md">
              {BRAND_TAGLINE}. Традиционные техники в современном исполнении.
            </p>
            
            {/* CTA */}
            <Link
              href={`https://t.me/${CONTACTS.telegram}`}
              target="_blank"
              className="group inline-flex items-center gap-3 text-background hover:text-accent transition-colors duration-300"
            >
              <span className="w-12 h-12 rounded-full border border-background/30 flex items-center justify-center group-hover:border-accent group-hover:bg-accent transition-all duration-300">
                <Send className="w-5 h-5 group-hover:text-foreground" />
              </span>
              <span className="text-lg">Написать в Telegram</span>
            </Link>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-3 lg:col-start-7">
            <h4 className="text-sm uppercase tracking-widest text-background/40 mb-6">
              Навигация
            </h4>
            <nav className="flex flex-col gap-4">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group flex items-center justify-between text-background/70 hover:text-background transition-colors duration-300"
                >
                  <span className="text-lg">{item.label}</span>
                  <ArrowUpRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h4 className="text-sm uppercase tracking-widest text-background/40 mb-6">
              Контакты
            </h4>
            <div className="space-y-4">
              <a 
                href={`tel:${CONTACTS.phone}`}
                className="block text-lg text-background/70 hover:text-background transition-colors duration-300"
              >
                {CONTACTS.phone}
              </a>
              <a 
                href={`mailto:${CONTACTS.email}`}
                className="block text-lg text-background/70 hover:text-background transition-colors duration-300"
              >
                {CONTACTS.email}
              </a>
              <p className="text-lg text-background/70">
                {CONTACTS.address}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-background/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-background/40 text-sm">
            © {new Date().getFullYear()} Eastern Wellness. Все права защищены.
          </p>
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6 text-sm">
            <span className="text-background/40">
              Аккредитованный специалист восточных техник оздоровления
            </span>
            <span className="hidden sm:inline text-background/20">·</span>
            <div className="flex flex-wrap gap-x-5 gap-y-2">
              <a
                href={LICENSE_VERIFY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-background/60 hover:text-background underline-offset-4 hover:underline transition-colors"
              >
                Проверить лицензию
              </a>
              <a
                href={DIPLOMA_VERIFY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-background/60 hover:text-background underline-offset-4 hover:underline transition-colors"
              >
                Проверить диплом
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
