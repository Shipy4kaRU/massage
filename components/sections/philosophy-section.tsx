"use client"

import { AnimateOnScroll } from "@/components/animate-on-scroll"

const principles = [
  {
    number: "01",
    title: "Баланс энергии",
    description: "Восстановление естественного потока жизненной силы через тело"
  },
  {
    number: "02",
    title: "Холистический подход",
    description: "Работа с телом, разумом и духом как единым целым"
  },
  {
    number: "03",
    title: "Индивидуальность",
    description: "Уникальная программа для каждого клиента с учетом его особенностей"
  },
]

export function PhilosophySection() {
  return (
    <section className="py-32 lg:py-40 bg-foreground text-background overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Quote */}
        <AnimateOnScroll>
          <div className="max-w-4xl mx-auto text-center mb-24">
            <svg className="w-16 h-16 mx-auto text-primary mb-8 opacity-60" viewBox="0 0 24 24" fill="currentColor">
              <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
            </svg>
            <blockquote className="font-serif text-3xl md:text-4xl lg:text-5xl font-medium leading-[1.2] mb-8 text-balance">
              Восточные оздоровительные практики учат нас, что тело и разум едины. 
              Моя миссия — помочь вам обрести эту гармонию.
            </blockquote>
            <div className="w-16 h-px bg-primary mx-auto" />
          </div>
        </AnimateOnScroll>

        {/* Principles */}
        <div className="grid md:grid-cols-3 gap-px bg-background/10">
          {principles.map((principle, index) => (
            <AnimateOnScroll key={index} delay={index * 150}>
              <div className="bg-foreground p-10 lg:p-12 group hover:bg-background/5 transition-colors duration-500">
                <span className="text-6xl lg:text-7xl font-serif font-medium text-primary/30 group-hover:text-primary/50 transition-colors duration-500">
                  {principle.number}
                </span>
                <h3 className="font-serif text-2xl font-medium text-background mt-6 mb-4">
                  {principle.title}
                </h3>
                <p className="text-background/60 leading-relaxed">
                  {principle.description}
                </p>
              </div>
            </AnimateOnScroll>
          ))}
        </div>


      </div>
    </section>
  )
}
