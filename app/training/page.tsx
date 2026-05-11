"use client"

import Link from "next/link"
import { Send, ArrowRight, Check, Award, Users, BookOpen } from "lucide-react"
import { AnimateOnScroll } from "@/components/animate-on-scroll"
import { CONTACTS } from "@/config/constants"

const courses = [
  {
    title: "Классический массаж",
    description: "Массажист — востребованная и высокооплачиваемая профессия. Качественное обучение у специалиста высокого уровня — основа успешной профессиональной деятельности.",
    duration: "2 недели",
    hours: "40 часов",
    price: "20 000",
    diploma: "Настенный сертификат института",
    features: [
      "Требования к рабочему месту массажиста",
      "Выбор массажного стола",
      "Эргономика работы массажиста",
      "Этика общения c клиентами",
      "Показания и противопоказания",
      "Анатомо-физиологические основы массажа",
      "Строение тканей, костной и мышечной систем",
      "Приемы классического массажа",
      "Техника массажа различных частей тела",
    ],
    level: "Начинающий",
  },
  {
    title: "Массаж в сфере эстетики",
    description: "Программа разработана на основе ФГОС по специальности 43.02.04 «Прикладная эстетика» и профессионального стандарта «Специалист по предоставлению бытовых косметических услуг».",
    duration: "1 месяц",
    hours: "80 часов",
    price: "40 000",
    diploma: "Диплом о профессиональной переподготовке",
    features: [
      "Организация деятельности массажиста",
      "Анатомо-физиологические основы",
      "Приемы массажа и техники выполнения",
      "Основные виды массажа: классический, лимфодренажный, миофасциальный, триггерный",
      "Эстетическая коррекция тела"
    ],
    level: "Продвинутый",
    popular: true,
  },
  {
    title: "Детский массаж",
    description: "Курс направлен на изучение особенностей детского массажа при: нарушении осанки, стрессе, гиперактивности, нарушениях сна, плоскостопии.",
    duration: "2 дня",
    hours: "16 часов",
    price: "24 000",
    diploma: "Сертификат института",
    features: [
      "Возрастные особенности развития ребенка",
      "Анатомо-физиологические особенности",
      "Виды детского массажа",
      "Практика массажа различных частей тела",
      "Профилактика плоскостопия",
      "Работа с осанкой",
      "Массаж при стрессе и нарушениях сна",
      "Практическая отработка",
    ],
    level: "Практикующим",
  },
]

const benefits = [
  {
    icon: Users,
    title: "Мини-группы",
    description: "До 5 человек для максимального внимания",
  },
  {
    icon: BookOpen,
    title: "Материалы",
    description: "Методички и видео для практики дома",
  },
  {
    icon: Award,
    title: "Диплом",
    description: "Официальный документ для работы",
  },
]

const steps = [
  { num: "01", title: "Консультация", desc: "Подбираем программу под ваши цели" },
  { num: "02", title: "Теория", desc: "Изучаем анатомию и технику" },
  { num: "03", title: "Практика", desc: "Отрабатываем навыки на моделях" },
  { num: "04", title: "Диплом", desc: "Экзамен и получение документа" },
]

export default function TrainingPage() {
  return (
    <div className="pt-24">
      {/* Hero */}
      <section className="py-20 lg:py-32 bg-secondary">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <AnimateOnScroll>
                <div className="inline-flex items-center gap-3 mb-8">
                  <span className="w-12 h-px bg-primary" />
                  <span className="text-sm uppercase tracking-[0.2em] text-primary font-medium">
                    Обучение
                  </span>
                </div>
              </AnimateOnScroll>

              <AnimateOnScroll delay={100}>
                <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-medium leading-[0.95] tracking-tight mb-8">
                  Станьте <span className="text-primary">мастером</span>
                </h1>
              </AnimateOnScroll>

              <AnimateOnScroll delay={200}>
                <p className="text-xl text-muted-foreground leading-relaxed max-w-lg">
                  Обучаю техникам восточной медицины с нуля. Получите знания, практику 
                  и официальный диплом для профессиональной деятельности.
                </p>
              </AnimateOnScroll>
            </div>

            {/* Benefits */}
            <AnimateOnScroll delay={300}>
              <div className="grid gap-6">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start gap-6 p-6 bg-background rounded-lg border border-border">
                    <div className="w-14 h-14 bg-foreground rounded-full flex items-center justify-center shrink-0">
                      <benefit.icon className="w-7 h-7 text-background" />
                    </div>
                    <div>
                      <h3 className="font-serif text-xl font-medium text-foreground mb-1">
                        {benefit.title}
                      </h3>
                      <p className="text-muted-foreground">{benefit.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </section>

      {/* Courses */}
      <section className="py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <AnimateOnScroll>
            <div className="text-center mb-16">
              <h2 className="font-serif text-4xl md:text-5xl font-medium mb-4">
                Программы обучения
              </h2>
              <p className="text-muted-foreground text-lg">
                Выберите курс в зависимости от уровня и целей
              </p>
            </div>
          </AnimateOnScroll>

          <div className="grid lg:grid-cols-3 gap-px bg-border">
            {courses.map((course, index) => (
              <AnimateOnScroll key={index} delay={index * 100}>
                <div className={`bg-background p-8 lg:p-10 h-full flex flex-col relative ${
                  course.popular ? "lg:-my-6 lg:py-16 bg-foreground text-background" : ""
                }`}>
                  {course.popular && (
                    <span className="absolute top-6 right-6 text-xs uppercase tracking-widest text-primary">
                      Рекомендуем
                    </span>
                  )}
                  
                  <span className={`text-xs uppercase tracking-widest mb-6 ${
                    course.popular ? "text-background/50" : "text-muted-foreground"
                  }`}>
                    {course.level}
                  </span>
                  
                  <h3 className={`font-serif text-3xl font-medium mb-4 ${
                    course.popular ? "text-background" : "text-foreground"
                  }`}>
                    {course.title}
                  </h3>
                  
                  <p className={`leading-relaxed mb-8 ${
                    course.popular ? "text-background/70" : "text-muted-foreground"
                  }`}>
                    {course.description}
                  </p>
                  
                  <div className={`flex gap-6 text-sm mb-8 ${
                    course.popular ? "text-background/60" : "text-muted-foreground"
                  }`}>
                    <span>{course.duration}</span>
                    <span>{course.hours}</span>
                  </div>
                  
                  <div className="flex-grow">
                    <ul className="space-y-3 mb-8">
                      {course.features.map((feature, i) => (
                        <li key={i} className={`flex items-center gap-3 ${
                          course.popular ? "text-background/80" : "text-muted-foreground"
                        }`}>
                          <Check className={`w-4 h-4 ${course.popular ? "text-primary" : "text-primary"}`} />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="pt-8 border-t border-border space-y-6">
                    <div className="flex items-center gap-3">
                      <Award className={`w-5 h-5 ${course.popular ? "text-primary" : "text-primary"}`} />
                      <span className={course.popular ? "text-background/80" : "text-muted-foreground"}>
                        {course.diploma}
                      </span>
                    </div>
                    
                    <div className="flex items-end justify-between">
                      <p className={`font-serif text-3xl font-medium ${
                        course.popular ? "text-background" : "text-foreground"
                      }`}>
                        {course.price} <span className={`text-lg ${
                          course.popular ? "text-background/60" : "text-muted-foreground"
                        }`}>руб.</span>
                      </p>
                      <Link
                        href={`https://t.me/${CONTACTS.telegram}`}
                        target="_blank"
                        className={`w-12 h-12 rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-105 ${
                          course.popular 
                            ? "bg-primary text-primary-foreground hover:bg-primary/90" 
                            : "bg-foreground text-background hover:bg-primary"
                        }`}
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

      {/* Process */}
      <section className="py-20 lg:py-32 bg-secondary">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <AnimateOnScroll>
            <h2 className="font-serif text-4xl md:text-5xl font-medium text-center mb-16">
              Как проходит обучение
            </h2>
          </AnimateOnScroll>

          <div className="grid md:grid-cols-4 gap-px bg-border">
            {steps.map((step, index) => (
              <AnimateOnScroll key={index} delay={index * 100}>
                <div className="bg-secondary p-8 text-center h-full">
                  <span className="font-serif text-6xl font-medium text-primary/20 block mb-4">
                    {step.num}
                  </span>
                  <h3 className="font-serif text-xl font-medium text-foreground mb-2">
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground">{step.desc}</p>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 lg:py-32 bg-primary">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <AnimateOnScroll>
            <div className="max-w-2xl mx-auto text-center">
              <h2 className="font-serif text-4xl md:text-5xl font-medium text-primary-foreground mb-6">
                Остались вопросы?
              </h2>
              <p className="text-primary-foreground/80 text-lg mb-10">
                Напишите мне, и я подробно расскажу о программах обучения и помогу выбрать подходящий курс.
              </p>
              <Link
                href={`https://t.me/${CONTACTS.telegram}`}
                target="_blank"
                className="inline-flex items-center gap-3 px-8 py-5 bg-primary-foreground text-primary rounded-lg text-sm uppercase tracking-widest transition-all duration-300 hover:bg-background hover:shadow-2xl hover:-translate-y-0.5"
              >
                <Send className="w-4 h-4" />
                <span>Задать вопрос</span>
              </Link>
            </div>
          </AnimateOnScroll>
        </div>
      </section>
    </div>
  )
}
