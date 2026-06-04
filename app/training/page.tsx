"use client"

import Link from "next/link"
import { Send, ArrowRight, Check, Award, Users, BookOpen } from "lucide-react"
import { AnimateOnScroll } from "@/components/animate-on-scroll"
import {
  CertificatePreviewDialog,
  CertificatePreviewTrigger,
} from "@/components/certificate-preview-dialog"
import { CONTACTS } from "@/config/constants"

const courses = [
  {
    title: "Классический массаж",
    description:
      "Базовая программа для освоения навыков массажа. Основа для курсов «Специализированный массаж» и «Массаж в сфере эстетики».",
    hours: "60 ак. ч.",
    price: "18 000",
    diploma: "Настенный сертификат института",
    features: [
      "Рабочее место и эргономика массажиста",
      "Этика общения с клиентами",
      "Показания и противопоказания",
      "Анатомо-физиологические основы",
      "Приёмы и техника классического массажа",
    ],
    level: "Базовый",
  },
  {
    title: "Массаж в сфере эстетики",
    description:
      "По ФГОС 43.02.04 и профстандарту. Диплом с правом легально работать в сфере косметических услуг и массажа.",
    hours: "288 ак. ч.",
    price: "45 000",
    diploma: "Диплом о переподготовке — «Специалист по массажным техникам»",
    features: [
      "Классический, лимфодренажный, миофасциальный массаж",
      "Антицеллюлитный, медовый и баночный массаж",
      "Коррекция фигуры и обёртывания",
      "7 дней интенсивной практики",
      "Требуется среднее/высшее образование",
    ],
    level: "Профессиональный",
    popular: true,
  },
  {
    title: "Оздоровительный массаж для детей",
    description:
      "Для специалистов по эстетическим и оздоровительным видам массажа. Особенности работы со школьниками и подростками.",
    hours: "60 ак. ч.",
    price: "25 000",
    diploma: "Сертификат института",
    features: [
      "Массаж детей первого года жизни",
      "Анатомия ребёнка от 3 лет",
      "Профилактика плоскостопия и осанки",
      "Массаж при стрессе и нарушениях сна",
      "Развивающая гимнастика 0–12 месяцев",
    ],
    level: "Дополнительный",
  },
  {
    title: "Детский массаж",
    description:
      "Для специалистов с профильным образованием и родителей. Особенности массажа младенцев и работа с особенностями развития.",
    hours: "60 ак. ч.",
    price: "25 000",
    diploma: "Сертификат или удостоверение о повышении квалификации",
    features: [
      "Анатомия ребёнка от рождения до 12 месяцев",
      "Оценка физического и нервно-психического развития",
      "Массаж при кривошее, дисплазии, недоношенности",
      "Фитбол-гимнастика и ЛФК",
      "Работа над ошибками в упражнениях",
    ],
    level: "Специализированный",
  },
  {
    title: "Ручная коррекция фигуры",
    description:
      "5 техник без хирургии: исправление форм, линий и пропорций тела. Направлен на наследственные особенности фигуры.",
    hours: "60 ак. ч.",
    price: "30 000",
    diploma: "Сертификат института",
    features: [
      "Ручной, лимфодренажный и скульптурирующий массаж",
      "Баночный и медовый массаж",
      "Показания и противопоказания",
      "Теория и практика всех техник",
    ],
    level: "Эстетика",
  },
  {
    title: "Спортивный массаж",
    description:
      "Комплексное воздействие на мышцы, связки и сухожилия спортсмена для снижения травматизма и улучшения показателей.",
    hours: "60 ак. ч.",
    price: "27 000",
    diploma: "Сертификат по программе «Спортивный массаж»",
    features: [
      "Виды и подвиды спортивного массажа",
      "Классические приёмы и силовые техники",
      "ПИР, стретчинг, активно-пассивные движения",
      "Показания и противопоказания",
    ],
    level: "Спорт",
  },
  {
    title: "Лимфодренажный массаж",
    description:
      "Анатомия лимфатической системы, помпаж, техника «волна» и быстрое включение лимфы лица и тела.",
    hours: "8 ак. ч.",
    price: "14 500",
    diploma: "Настенный сертификат установленного образца",
    features: [
      "Анатомия лимфатической системы",
      "Адаптационные техники и помпаж",
      "Техника «волна»",
      "Показания и противопоказания",
    ],
    level: "Интенсив",
  },
  {
    title: "Массаж Гуаша лица и тела",
    description:
      "Китайская техника скребка: омоложение, лимфодренаж, снятие отёков и мышечных спазмов лица и спины.",
    hours: "8 ак. ч.",
    price: "14 500",
    diploma: "Настенный сертификат установленного образца",
    features: [
      "Выбор скребков и основы Гуаша",
      "Анатомия зон лица и спины",
      "Практика: лицо и спина",
      "Точечный и лимфодренажный массаж лица",
    ],
    level: "Интенсив",
  },
  {
    title: "Огненный массаж",
    description:
      "Древняя практика тибетских оздоровительных техник: безопасная работа с огнём, ароматерапия и интеграция в SPA-программы.",
    hours: "8 ак. ч.",
    price: "14 500",
    diploma: "Сертификат по программе «Огненный массаж»",
    features: [
      "История и воздействие на организм",
      "Техника безопасности и контроль нагрева",
      "Аромамасла, травы и материалы",
      "Отработка всех этапов процедуры",
    ],
    level: "Интенсив",
  },
  {
    title: "Висцеральные практики",
    description:
      "Ознакомительный курс об основах висцеральных техник. Специализированный висцеральный массаж — только для специалистов с соответствующей подготовкой.",
    hours: "30 ак. ч.",
    price: "26 000",
    diploma: "Сертификат института",
    features: [
      "Анатомия ЖКТ и точки воздействия",
      "Показания и противопоказания",
      "Техники работы с диафрагмой",
      "Пальпаторная оценка дисфункций",
      "Мастер-класс с практикой",
    ],
    level: "Ознакомительный",
  },
  {
    title: "Хиджама",
    description:
      "Вакуумное кровопускание: оздоровление тела, косметологическая хиджама лица, постановка банок по точкам.",
    hours: "8 ак. ч.",
    price: "14 500",
    diploma: "Сертификат института",
    features: [
      "Показания, противопоказания и первая помощь",
      "Точки постановки банок",
      "Косметологическая хиджама",
      "Практика на макетах и моделях",
    ],
    level: "Интенсив",
  },
  {
    title: "Фейслифтинг",
    description:
      "Акупунктурное омоложение: иглы на биологически активных точках лица для подтяжки и стимуляции коллагена.",
    hours: "8 ак. ч.",
    price: "20 000",
    diploma: "Сертификат института",
    features: [
      "Теория У-Син, каналы и меридианы",
      "Работа с морщинами, птозом и отёчностью",
      "Выбор игл и глубина введения",
      "Сочетание с Гуаша и акупрессурой",
    ],
    level: "Косметология",
  },
  {
    title: "Постизометрическая релаксация",
    description:
      "Основы мягкой мануальной техники и ПИР для снятия мышечных блоков в спине, шее и конечностях.",
    hours: "8 ак. ч.",
    price: "25 000",
    diploma: "Сертификат института",
    features: [
      "Базовые принципы постизометрической релаксации",
      "Блок 1: плечевой пояс, шея, передняя поверхность",
      "Блок 2: спина, таз, нижние конечности",
      "Для специалистов с профильным образованием и без",
    ],
    level: "Мануальная терапия",
  },
  {
    title: "38 волшебных точек",
    description:
      "Точечное воздействие для быстрого снятия боли: шея, спина, суставы, головные боли, стресс и другие состояния.",
    hours: "8 ак. ч.",
    price: "25 000",
    diploma: "Сертификат института",
    features: [
      "38 точек при различных болях",
      "Шея, плечи, поясница, колени",
      "Мигрень, бессонница, усталость",
      "Практическая отработка на моделях",
    ],
    level: "Интенсив",
  },
  {
    title: "Иглоукалывание в телесной практике",
    description:
      "Акупунктура, моксотерапия и акупрессура: развитие базовых знаний и навыков точечного оздоровительного воздействия.",
    hours: "60 ак. ч.",
    price: "27 000",
    diploma: "Сертификат института",
    features: [
      "Принципы акупрессуры и акупунктуры",
      "Моксотерапия в сочетании с иглами",
      "Анатомические основы рефлексотерапии",
      "Практика постановки игл",
    ],
    level: "Восточные практики",
  },
  {
    title: "Кинезиомассаж",
    description:
      "В отличие от обычного массажа, он направлен не только на снятие мышечного напряжения, но и на устранение глубинных биомеханических причин.",
    hours: "60 ак. ч.",
    price: "30 000",
    diploma: "Сертификат института",
    features: [
      "Фасции",
      "Трасты",
      "Мышечное тестирование",
      "Физио",
    ],
    level: "Восточные практики",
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
                  Виды <span className="text-primary">массажа</span> и цены
                </h1>
              </AnimateOnScroll>

              <AnimateOnScroll delay={200}>
                <p className="text-xl text-muted-foreground leading-relaxed max-w-lg">
                  15 программ обучения — от базового классического массажа до
                  восточных практик. Официальные документы и практика с первого занятия.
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
      <section className="py-20 lg:py-32 overflow-x-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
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

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-border min-w-0">
            {courses.map((course, index) => (
              <AnimateOnScroll key={index} delay={(index % 3) * 100} className="min-w-0 h-full">
                <div className="bg-background p-5 sm:p-8 lg:p-10 h-full min-w-0 flex flex-col ring-1 ring-inset ring-transparent hover:ring-primary/20 transition-shadow">
                  <div className="flex items-start justify-between gap-3 mb-4 sm:mb-6">
                    <span className="text-xs uppercase tracking-widest text-muted-foreground min-w-0 break-words">
                      {course.level}
                    </span>
                    {course.popular && (
                      <span className="text-[10px] sm:text-xs uppercase tracking-widest text-primary font-medium shrink-0">
                        Рекомендуем
                      </span>
                    )}
                  </div>

                  <h3 className="font-serif text-xl sm:text-2xl lg:text-3xl font-medium mb-3 sm:mb-4 text-foreground break-words">
                    {course.title}
                  </h3>

                  <p className="leading-relaxed mb-4 sm:mb-6 text-muted-foreground text-sm lg:text-base break-words">
                    {course.description}
                  </p>

                  <p className="text-sm mb-4 sm:mb-6 text-muted-foreground">
                    {course.hours}
                  </p>

                  <div className="flex-grow min-w-0">
                    <ul className="space-y-2 sm:space-y-2.5 mb-6 sm:mb-8">
                      {course.features.map((feature, i) => (
                        <li key={i} className="flex items-start gap-2.5 sm:gap-3 text-muted-foreground text-sm min-w-0">
                          <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                          <span className="min-w-0 break-words">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-6 sm:pt-8 border-t border-border space-y-4 sm:space-y-6">
                    <CertificatePreviewDialog diploma={course.diploma}>
                      <div className="flex items-start gap-2.5 sm:gap-3 min-w-0 w-full">
                        <Award className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                        <CertificatePreviewTrigger diploma={course.diploma} />
                      </div>
                    </CertificatePreviewDialog>

                    <div className="flex items-end justify-between gap-3 sm:gap-4 min-w-0">
                      <p className="font-serif text-2xl sm:text-3xl font-medium text-foreground min-w-0 break-words">
                        {course.price}{" "}
                        <span className="text-base sm:text-lg text-muted-foreground">руб.</span>
                      </p>
                      <Link
                        href={CONTACTS.max}
                        target="_blank"
                        className="w-12 h-12 rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-105 bg-foreground text-background hover:bg-primary shrink-0"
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
                href={CONTACTS.max}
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
