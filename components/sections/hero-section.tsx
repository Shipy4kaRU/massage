"use client";

import Link from "next/link";
import { ArrowDown, Send } from "lucide-react";
import { useEffect, useState } from "react";
import { ACCREDITATION_TEXT, BRAND_TAGLINE, CONTACTS } from "@/config/constants";

export function HeroSection() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Pattern - Subtle gradient */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-secondary/50 to-transparent" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      </div>

      {/* Decorative Lines */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 pt-32 pb-20">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Text Content */}
          <div className="space-y-10">
            {/* Tag */}
            <div
              className={`inline-flex items-center gap-3 transition-all duration-1000 ${
                mounted
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
            >
              <span className="w-12 h-px bg-primary" />
              <span className="text-xs sm:text-sm uppercase tracking-[0.15em] text-primary font-medium max-w-md leading-relaxed">
                {BRAND_TAGLINE}
              </span>
            </div>

            {/* Headline */}
            <h1
              className={`font-serif text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-medium leading-[0.95] tracking-tight transition-all duration-1000 delay-200 ${
                mounted
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
            >
              <span className="block text-foreground">Искусство</span>
              <span className="block text-foreground/80">гармонии</span>
              <span className="block text-gradient">тела и духа</span>
            </h1>

            {/* Description */}
            <p
              className={`text-lg md:text-xl text-muted-foreground leading-relaxed max-w-lg transition-all duration-1000 delay-300 ${
                mounted
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
            >
              {ACCREDITATION_TEXT}
            </p>

            {/* CTA Buttons */}
            <div
              className={`flex flex-col sm:flex-row gap-4 transition-all duration-1000 delay-500 ${
                mounted
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
            >
              <Link
                href={`https://t.me/${CONTACTS.telegram}`}
                target="_blank"
                className="group inline-flex items-center justify-center gap-3 px-8 py-4 bg-primary text-primary-foreground rounded-lg text-sm uppercase tracking-widest transition-all duration-300 hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/25 hover:-translate-y-0.5"
              >
                <Send className="w-4 h-4 group-hover:rotate-12 transition-transform" />
                <span>Записаться</span>
              </Link>
              <Link
                href="/services"
                className="group inline-flex items-center justify-center gap-3 px-8 py-4 border-2 border-primary/30 text-foreground rounded-lg text-sm uppercase tracking-widest transition-all duration-300 hover:border-primary hover:bg-primary/5"
              >
                <span>Подробнее</span>
              </Link>
            </div>

            {/* Stats */}
            <div
              className={`grid grid-cols-3 gap-8 pt-10 border-t border-border transition-all duration-1000 delay-700 ${
                mounted
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
            >
              <div>
                <p className="font-serif text-4xl md:text-5xl font-medium text-foreground">
                  10+
                </p>
                <p className="text-sm text-muted-foreground mt-1 uppercase tracking-wider">
                  лет опыта
                </p>
              </div>
              <div>
                <p className="font-serif text-4xl md:text-5xl font-medium text-foreground">
                  1000+
                </p>
                <p className="text-sm text-muted-foreground mt-1 uppercase tracking-wider">
                  клиентов
                </p>
              </div>
              <div>
                <p className="font-serif text-4xl md:text-5xl font-medium text-foreground">
                  50+
                </p>
                <p className="text-sm text-muted-foreground mt-1 uppercase tracking-wider">
                  учеников
                </p>
              </div>
            </div>
          </div>

          {/* Image */}
          <div
            className={`relative transition-all duration-1000 delay-300 ${
              mounted ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"
            }`}
          >
            <div className="relative aspect-[3/4] overflow-hidden rounded-2xl">
              {/* Main Image Container */}
              <div className="absolute inset-0 bg-secondary">
                {/* Placeholder for your photo - replace src with your image */}
                <img
                  src="/images/massage-hero.jpg"
                  alt="Восточные оздоровительные практики и массаж"
                  className="w-full h-full object-cover"
                />
                {/* Overlay with text - remove this when you add your photo */}
                <div className="absolute inset-0 bg-foreground/40 flex items-center justify-center">
                  <div className="text-center space-y-4 p-8">
                    <div className="w-24 h-24 mx-auto rounded-full bg-background/20 backdrop-blur flex items-center justify-center">
                      <svg
                        className="w-12 h-12 text-background"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                      >
                        <circle cx="12" cy="8" r="4" />
                        <path d="M4 20c0-4 4-6 8-6s8 2 8 6" />
                      </svg>
                    </div>
                    <p className="text-background text-sm uppercase tracking-wider font-medium">
                      Ваше фото
                    </p>
                  </div>
                </div>
              </div>

              {/* Decorative Frame */}
              <div className="absolute -top-4 -right-4 w-full h-full border-2 border-accent/30 rounded-lg pointer-events-none" />
            </div>

            {/* Floating Badge */}
            <div className="absolute -bottom-6 -left-6 bg-card p-6 shadow-xl rounded-lg border border-accent/20">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-accent/15 rounded-full flex items-center justify-center">
                  <svg
                    className="w-7 h-7 text-accent"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M9 12l2 2 4-4" />
                    <circle cx="12" cy="12" r="10" />
                  </svg>
                </div>
                <div>
                  <p className="font-serif text-sm font-medium text-foreground leading-snug">
                    Аккредитованный специалист
                  </p>
                  <p className="text-xs text-muted-foreground">восточных техник оздоровления</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div
        className={`absolute bottom-8 left-1/2 -translate-x-1/2 transition-all duration-1000 delay-1000 ${
          mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        }`}
      >
        <div className="flex flex-col items-center gap-2 text-muted-foreground">
          <span className="text-xs uppercase tracking-widest">Листайте</span>
          <ArrowDown className="w-4 h-4 animate-bounce" />
        </div>
      </div>
    </section>
  );
}
