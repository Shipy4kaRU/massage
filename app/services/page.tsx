"use client"

import Link from "next/link"
import { Send, ArrowRight, Check, X } from "lucide-react"
import { AnimateOnScroll } from "@/components/animate-on-scroll"
import { CONTACTS } from "@/config/constants"

const services = [
  {
    title: "Классический массаж спины",
    description: "Глубокая проработка мышц спины, снятие напряжения и боли. Подходит при остеохондрозе и мышечных зажимах.",
    duration: "60 мин",
    price: "3 500",
    popular: true,
  },
  {
    title: "Общий оздоровительный массаж",
    description: "Комплексная работа со всем телом. Улучшает кровообращение, снимает усталость, повышает тонус.",
    duration: "90 мин",
    price: "5 000",
    popular: false,
  },
  {
    title: "Точечный массаж",
    description: "Воздействие на биологически активные точки. Балансирует энергию, помогает при головных болях и стрессе.",
    duration: "45 мин",
    price: "3 000",
    popular: false,
  },
  {
    title: "Массаж Гуаша",
    description: "Традиционная техника скребкового массажа. Выводит токсины, улучшает лимфоток, омолаживает.",
    duration: "60 мин",
    price: "4 000",
    popular: true,
  },
  {
    title: "Шейно-воротниковая зона",
    description: "Снятие напряжения в шее и плечах. Помогает при головных болях, улучшает мозговое кровообращение.",
    duration: "30 мин",
    price: "2 000",
    popular: false,
  },
  {
    title: "Антицеллюлитный массаж",
    description: "Интенсивная проработка проблемных зон. Улучшает микроциркуляцию, уменьшает объёмы.",
    duration: "60 мин",
    price: "4 500",
    popular: false,
  },
]

const indications = [
  "Боли в спине и шее",
  "Остеохондроз",
  "Мышечное напряжение",
  "Хроническая усталость",
  "Стресс и напряжение",
  "Головные боли",
  "Нарушения сна",
  "Реабилитация после травм",
]

const contraindications = [
  "Острые воспаления",
  "Повышенная температура",
  "Кожные заболевания",
  "Онкология",
  "Тромбофлебит",
  "Беременность (1 триместр)",
  "Инфекции",
  "Гипертония (обострение)",
]

export default function ServicesPage() {
  return (
    <div className="pt-24">
      {/* Hero */}
      <section className="py-20 lg:py-32 bg-secondary">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="max-w-3xl">
            <AnimateOnScroll>
              <div className="inline-flex items-center gap-3 mb-8">
                <span className="w-12 h-px bg-primary" />
                <span className="text-sm uppercase tracking-[0.2em] text-primary font-medium">
                  Услуги
                </span>
              </div>
            </AnimateOnScroll>

            <AnimateOnScroll delay={100}>
              <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-medium leading-[0.95] tracking-tight mb-8">
                Виды <span className="text-primary">массажа</span>
              </h1>
            </AnimateOnScroll>

            <AnimateOnScroll delay={200}>
              <p className="text-xl text-muted-foreground leading-relaxed max-w-xl">
                Предлагаю различные техники восточного массажа, подобранные индивидуально 
                под ваши потребности и состояние здоровья.
              </p>
            </AnimateOnScroll>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-border">
            {services.map((service, index) => (
              <AnimateOnScroll key={index} delay={index * 50}>
                <div className="bg-background p-8 lg:p-10 h-full flex flex-col group hover:bg-secondary transition-colors duration-500 relative">
                  {service.popular && (
                    <span className="absolute top-6 right-6 text-xs uppercase tracking-widest text-primary">
                      Популярное
                    </span>
                  )}
                  
                  <div className="flex-grow">
                    <h3 className="font-serif text-2xl font-medium text-foreground mb-4 group-hover:text-primary transition-colors duration-300">
                      {service.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed mb-8">
                      {service.description}
                    </p>
                  </div>
                  
                  <div className="space-y-6 pt-6 border-t border-border">
                    <div className="flex items-end justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">{service.duration}</p>
                        <p className="font-serif text-3xl font-medium text-foreground">
                          {service.price} <span className="text-lg text-muted-foreground">руб.</span>
                        </p>
                      </div>
                      <Link
                        href={`https://t.me/${CONTACTS.telegram}`}
                        target="_blank"
                        className="w-12 h-12 bg-primary text-primary-foreground rounded-lg flex items-center justify-center hover:bg-primary/90 hover:scale-105 transition-all duration-300"
                      >
                        <ArrowRight className="w-5 h-5" />
                      </Link>
                    </div>
                  </div>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Indications & Contraindications */}
      <section className="py-20 lg:py-32 bg-foreground text-background">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <AnimateOnScroll>
            <div className="text-center mb-16">
              <h2 className="font-serif text-4xl md:text-5xl font-medium mb-4">
                Показания и противопоказания
              </h2>
              <p className="text-background/60 text-lg">
                Ознакомьтесь перед записью
              </p>
            </div>
          </AnimateOnScroll>

          <div className="grid md:grid-cols-2 gap-16 lg:gap-24">
            {/* Indications */}
            <AnimateOnScroll delay={100}>
              <div>
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                    <Check className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <h3 className="font-serif text-2xl font-medium">Показания</h3>
                </div>
                <ul className="space-y-4">
                  {indications.map((item, index) => (
                    <li key={index} className="flex items-center gap-4 text-background/70">
                      <span className="w-1.5 h-1.5 bg-primary rounded-full" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </AnimateOnScroll>

            {/* Contraindications */}
            <AnimateOnScroll delay={200}>
              <div>
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 bg-destructive/80 rounded-full flex items-center justify-center">
                    <X className="w-6 h-6 text-background" />
                  </div>
                  <h3 className="font-serif text-2xl font-medium">Противопоказания</h3>
                </div>
                <ul className="space-y-4">
                  {contraindications.map((item, index) => (
                    <li key={index} className="flex items-center gap-4 text-background/70">
                      <span className="w-1.5 h-1.5 bg-destructive/80 rounded-full" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </AnimateOnScroll>
          </div>

          <AnimateOnScroll delay={300}>
            <p className="text-center text-background/50 mt-16 max-w-2xl mx-auto">
              При наличии хронических заболеваний рекомендуется предварительная консультация. 
              Напишите мне, и я помогу определить, подходит ли вам массаж.
            </p>
          </AnimateOnScroll>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <AnimateOnScroll>
            <div className="bg-secondary rounded-2xl p-12 lg:p-20 text-center">
              <h2 className="font-serif text-3xl md:text-4xl font-medium text-foreground mb-6">
                Не уверены, какой массаж выбрать?
              </h2>
              <p className="text-muted-foreground text-lg mb-8 max-w-xl mx-auto">
                Напишите мне, расскажите о своих симптомах, и я подберу оптимальную программу.
              </p>
              <Link
                href={`https://t.me/${CONTACTS.telegram}`}
                target="_blank"
                className="inline-flex items-center gap-3 px-8 py-4 bg-primary text-primary-foreground rounded-lg text-sm uppercase tracking-widest transition-all duration-300 hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/25 hover:-translate-y-0.5"
              >
                <Send className="w-4 h-4" />
                <span>Получить консультацию</span>
              </Link>
            </div>
          </AnimateOnScroll>
        </div>
      </section>
    </div>
  )
}
