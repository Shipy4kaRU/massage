"use client"

import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { AnimateOnScroll } from "@/components/animate-on-scroll"

const services = [
  {
    title: "Классический массаж",
    description: "Традиционные техники для снятия напряжения и восстановления мышц",
    duration: "60-90 мин",
    href: "/services"
  },
  {
    title: "Точечный массаж",
    description: "Воздействие на биологически активные точки для восстановления энергии",
    duration: "45-60 мин",
    href: "/services"
  },
  {
    title: "Лечебный массаж спины",
    description: "Специализированная работа с позвоночником и мышцами спины",
    duration: "60-90 мин",
    href: "/services"
  },
]

export function ServicesPreview() {
  return (
    <section className="py-32 lg:py-40 bg-background overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-16">
          <div className="space-y-6 max-w-2xl">
            <AnimateOnScroll>
              <div className="inline-flex items-center gap-3">
                <span className="w-12 h-px bg-primary" />
                <span className="text-sm uppercase tracking-[0.2em] text-primary font-medium">
                  Услуги
                </span>
              </div>
            </AnimateOnScroll>

            <AnimateOnScroll delay={100}>
              <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-medium leading-[1.1] tracking-tight text-balance">
                Виды <span className="text-primary">массажа</span>
              </h2>
            </AnimateOnScroll>
          </div>

          <AnimateOnScroll delay={200}>
            <Link 
              href="/services"
              className="group inline-flex items-center gap-3 text-foreground hover:text-primary transition-colors duration-300"
            >
              <span className="text-lg">Все услуги и цены</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
          </AnimateOnScroll>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-3 gap-px bg-border">
          {services.map((service, index) => (
            <AnimateOnScroll key={index} delay={index * 100}>
              <Link 
                href={service.href}
                className="group block bg-background p-8 lg:p-10 hover:bg-secondary transition-colors duration-500 h-full"
              >
                <div className="flex flex-col h-full">
                  <div className="flex items-start justify-between mb-8">
                    <span className="text-4xl font-serif text-primary/30 group-hover:text-primary/50 transition-colors duration-500">
                      0{index + 1}
                    </span>
                    <ArrowRight className="w-5 h-5 text-muted-foreground opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300" />
                  </div>
                  
                  <h3 className="font-serif text-2xl font-medium text-foreground mb-4 group-hover:text-primary transition-colors duration-300">
                    {service.title}
                  </h3>
                  
                  <p className="text-muted-foreground leading-relaxed mb-8 flex-grow">
                    {service.description}
                  </p>
                  
                  <div className="pt-6 border-t border-border">
                    <span className="text-sm uppercase tracking-wider text-muted-foreground">
                      {service.duration}
                    </span>
                  </div>
                </div>
              </Link>
            </AnimateOnScroll>
          ))}
        </div>

        {/* CTA Banner */}
        <AnimateOnScroll delay={400}>
          <div className="mt-16 bg-secondary rounded-2xl p-10 lg:p-16 flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="text-center lg:text-left">
              <h3 className="font-serif text-2xl lg:text-3xl font-medium text-foreground mb-2">
                Хотите научиться массажу?
              </h3>
              <p className="text-muted-foreground">
                Провожу обучающие курсы для начинающих и практикующих специалистов
              </p>
            </div>
            <Link
              href="/training"
              className="inline-flex items-center gap-3 px-8 py-4 bg-primary text-primary-foreground rounded-lg text-sm uppercase tracking-widest transition-all duration-300 hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/25 hover:-translate-y-0.5 whitespace-nowrap"
            >
              <span>Узнать о курсах</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  )
}
