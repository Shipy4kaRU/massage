"use client"

import Link from "next/link"
import { Send, Phone, MapPin } from "lucide-react"
import { AnimateOnScroll } from "@/components/animate-on-scroll"
import { CONTACTS } from "@/config/constants"

export function ContactCta() {
  return (
    <section className="py-32 lg:py-40 bg-primary overflow-hidden relative">
      {/* Background Pattern */}
      <div className="absolute inset-0 pointer-events-none opacity-10">
        <svg className="absolute top-0 right-0 w-[600px] h-[600px] text-primary-foreground" viewBox="0 0 200 200">
          <circle 
            cx="100" 
            cy="100" 
            r="80" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="1"
            strokeDasharray="5 5"
          />
          <circle 
            cx="100" 
            cy="100" 
            r="60" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="1"
            strokeDasharray="5 5"
          />
          <circle 
            cx="100" 
            cy="100" 
            r="40" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="1"
            strokeDasharray="5 5"
          />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative">
        <div className="max-w-3xl mx-auto text-center space-y-10">
          <AnimateOnScroll>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-medium text-primary-foreground leading-[1.1] text-balance">
              Готовы начать путь к гармонии?
            </h2>
          </AnimateOnScroll>

          <AnimateOnScroll delay={100}>
            <p className="text-xl text-primary-foreground/80 leading-relaxed">
              Запишитесь на консультацию или первый сеанс массажа. 
              Я помогу подобрать оптимальную программу для вашего случая.
            </p>
          </AnimateOnScroll>

          <AnimateOnScroll delay={200}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Link
                href={`https://t.me/${CONTACTS.telegram}`}
                target="_blank"
                className="group inline-flex items-center justify-center gap-3 px-8 py-5 bg-primary-foreground text-primary rounded-lg text-sm uppercase tracking-widest transition-all duration-300 hover:bg-background hover:shadow-2xl hover:-translate-y-0.5"
              >
                <Send className="w-4 h-4" />
                <span>Написать в Telegram</span>
              </Link>
              <Link
                href={`tel:${CONTACTS.phone}`}
                className="group inline-flex items-center justify-center gap-3 px-8 py-5 border-2 border-primary-foreground/30 text-primary-foreground rounded-lg text-sm uppercase tracking-widest transition-all duration-300 hover:border-primary-foreground hover:bg-primary-foreground/10"
              >
                <Phone className="w-4 h-4" />
                <span>Позвонить</span>
              </Link>
            </div>
          </AnimateOnScroll>

          <AnimateOnScroll delay={300}>
            <div className="flex items-center justify-center gap-3 text-primary-foreground/60 pt-8">
              <MapPin className="w-5 h-5" />
              <span className="text-lg">{CONTACTS.address}</span>
            </div>
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  )
}
