"use client"

import Link from "next/link"
import { Send, ArrowRight, Check, X } from "lucide-react"
import { AnimateOnScroll } from "@/components/animate-on-scroll"
import { CONTACTS } from "@/config/constants"
import { massageServices } from "@/lib/massage-services"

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
                  Массажи
                </span>
              </div>
            </AnimateOnScroll>

            <AnimateOnScroll delay={100}>
              <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-medium leading-[0.95] tracking-tight mb-8">
                Виды <span className="text-primary">массажа</span> и цены
              </h1>
            </AnimateOnScroll>

            <AnimateOnScroll delay={200}>
              <p className="text-xl text-muted-foreground leading-relaxed max-w-xl">
                Классические, восточные и эстетические техники — подберу программу
                под ваши задачи и состояние здоровья.
              </p>
            </AnimateOnScroll>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <AnimateOnScroll>
            <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
              {massageServices.length} видов массажа · цены указаны за сеанс
            </p>
          </AnimateOnScroll>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-border">
            {massageServices.map((service, index) => (
              <AnimateOnScroll key={service.title} delay={(index % 3) * 50}>
                <div className="bg-background p-8 lg:p-10 h-full flex flex-col group hover:bg-secondary transition-colors duration-500 relative">
                  {service.popular && (
                    <span className="absolute top-6 right-6 text-xs uppercase tracking-widest text-primary font-medium">
                      Популярное
                    </span>
                  )}

                  <div className="grow pr-12">
                    <h3 className="font-serif text-xl lg:text-2xl font-medium text-foreground mb-3 group-hover:text-primary transition-colors duration-300 leading-snug">
                      {service.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed text-sm mb-6">
                      {service.description}
                    </p>
                  </div>

                  <div className="pt-6 border-t border-border">
                    <div className="flex items-end justify-between gap-4">
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">{service.duration}</p>
                        <p className="font-serif text-3xl font-medium text-foreground">
                          {service.price}{" "}
                          <span className="text-lg text-muted-foreground">руб.</span>
                        </p>
                      </div>
                      <Link
                        href={`https://t.me/${CONTACTS.telegram}`}
                        target="_blank"
                        className="w-12 h-12 bg-primary text-primary-foreground rounded-lg flex items-center justify-center hover:bg-primary/90 hover:scale-105 transition-all duration-300 shrink-0"
                        aria-label={`Записаться: ${service.title}`}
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
                      <span className="w-1.5 h-1.5 bg-primary rounded-full shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </AnimateOnScroll>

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
                      <span className="w-1.5 h-1.5 bg-destructive/80 rounded-full shrink-0" />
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
