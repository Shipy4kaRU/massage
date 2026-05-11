"use client"

import Link from "next/link"
import { Send, Star } from "lucide-react"
import { AnimateOnScroll } from "@/components/animate-on-scroll"
import { CONTACTS } from "@/config/constants"

const massageReviews = [
  {
    name: "Анна М.",
    text: "Пришла с сильными болями в спине, которые мучили месяцами. После курса из 5 сеансов чувствую себя совершенно другим человеком. Боли ушли, появилась лёгкость в теле.",
    service: "Классический массаж",
    rating: 5,
  },
  {
    name: "Дмитрий К.",
    text: "Работаю за компьютером, постоянно болела шея. Массаж шейно-воротниковой зоны реально помогает. Хожу раз в две недели — головные боли практически исчезли.",
    service: "Массаж ШВЗ",
    rating: 5,
  },
  {
    name: "Елена В.",
    text: "Попробовала массаж Гуаша по рекомендации подруги. Эффект потрясающий! Кожа стала более упругой, цвет лица улучшился. Теперь это мой любимый вид массажа.",
    service: "Массаж Гуаша",
    rating: 5,
  },
  {
    name: "Михаил С.",
    text: "Очень профессиональный подход. Перед сеансом подробно расспросили о проблемах, подобрали индивидуальную технику. Чувствуется большой опыт и знание дела.",
    service: "Оздоровительный массаж",
    rating: 5,
  },
  {
    name: "Ольга Н.",
    text: "Хожу на массаж уже полгода. За это время забыла про боли в пояснице, стала лучше спать. Атмосфера на сеансах очень расслабляющая.",
    service: "Классический массаж",
    rating: 5,
  },
  {
    name: "Сергей П.",
    text: "Отличный специалист! Помог восстановиться после спортивной травмы. Очень внимательный, объясняет что делает и почему. Рекомендую всем.",
    service: "Оздоровительный массаж",
    rating: 5,
  },
]

const trainingReviews = [
  {
    name: "Мария Л.",
    text: "Прошла профессиональный курс и не пожалела. Преподаватель объясняет понятно, много практики. Уже работаю и принимаю своих клиентов!",
    course: "Профессиональный курс",
    rating: 5,
  },
  {
    name: "Александр Т.",
    text: "Мастер-класс по Гуаша — это то, что мне не хватало для полной практики. За два дня получил все необходимые навыки.",
    course: "Мастер-класс Гуаша",
    rating: 5,
  },
  {
    name: "Наталья Д.",
    text: "Начинала с нуля, без медицинского образования. Базовый курс дал отличную основу. Всё очень структурировано и понятно.",
    course: "Базовый курс",
    rating: 5,
  },
  {
    name: "Игорь В.",
    text: "Отличное соотношение теории и практики. Группа маленькая, поэтому каждому уделяется достаточно внимания. Диплом помог устроиться в спа-салон.",
    course: "Профессиональный курс",
    rating: 5,
  },
]

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          className={`w-4 h-4 ${i < rating ? 'fill-primary text-primary' : 'text-muted'}`}
        />
      ))}
    </div>
  )
}

export default function ReviewsPage() {
  return (
    <div className="pt-24">
      {/* Hero */}
      <section className="py-20 lg:py-32 bg-secondary">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="max-w-3xl mx-auto text-center">
            <AnimateOnScroll>
              <div className="inline-flex items-center gap-3 mb-8 justify-center">
                <span className="w-12 h-px bg-primary" />
                <span className="text-sm uppercase tracking-[0.2em] text-primary font-medium">
                  Отзывы
                </span>
                <span className="w-12 h-px bg-primary" />
              </div>
            </AnimateOnScroll>

            <AnimateOnScroll delay={100}>
              <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-medium leading-[0.95] tracking-tight mb-8">
                Что говорят <span className="text-primary">клиенты</span>
              </h1>
            </AnimateOnScroll>

            <AnimateOnScroll delay={200}>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Реальные отзывы от клиентов массажного кабинета и выпускников курсов обучения
              </p>
            </AnimateOnScroll>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 border-b border-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <AnimateOnScroll>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <p className="font-serif text-5xl md:text-6xl font-medium text-foreground">1000+</p>
                <p className="text-muted-foreground mt-2 uppercase text-sm tracking-wider">клиентов</p>
              </div>
              <div>
                <p className="font-serif text-5xl md:text-6xl font-medium text-foreground">50+</p>
                <p className="text-muted-foreground mt-2 uppercase text-sm tracking-wider">выпускников</p>
              </div>
              <div>
                <p className="font-serif text-5xl md:text-6xl font-medium text-foreground">10+</p>
                <p className="text-muted-foreground mt-2 uppercase text-sm tracking-wider">лет опыта</p>
              </div>
              <div>
                <p className="font-serif text-5xl md:text-6xl font-medium text-foreground">5.0</p>
                <p className="text-muted-foreground mt-2 uppercase text-sm tracking-wider">рейтинг</p>
              </div>
            </div>
          </AnimateOnScroll>
        </div>
      </section>

      {/* Massage Reviews */}
      <section className="py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <AnimateOnScroll>
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
              <div>
                <h2 className="font-serif text-4xl md:text-5xl font-medium mb-4">
                  Отзывы о массаже
                </h2>
                <p className="text-muted-foreground text-lg">
                  Впечатления клиентов от сеансов
                </p>
              </div>
            </div>
          </AnimateOnScroll>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-border">
            {massageReviews.map((review, index) => (
              <AnimateOnScroll key={index} delay={index * 50}>
                <div className="bg-background p-8 lg:p-10 h-full flex flex-col group hover:bg-secondary transition-colors duration-500">
                  <StarRating rating={review.rating} />
                  
                  <p className="text-foreground leading-relaxed my-6 flex-grow text-lg">
                    &ldquo;{review.text}&rdquo;
                  </p>
                  
                  <div className="pt-6 border-t border-border">
                    <p className="font-serif text-lg font-medium text-foreground">{review.name}</p>
                    <p className="text-sm text-primary">{review.service}</p>
                  </div>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Training Reviews */}
      <section className="py-20 lg:py-32 bg-foreground text-background">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <AnimateOnScroll>
            <div className="text-center mb-16">
              <h2 className="font-serif text-4xl md:text-5xl font-medium mb-4">
                Отзывы об обучении
              </h2>
              <p className="text-background/60 text-lg">
                Что говорят выпускники курсов
              </p>
            </div>
          </AnimateOnScroll>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {trainingReviews.map((review, index) => (
              <AnimateOnScroll key={index} delay={index * 100}>
                <div className="bg-background/5 p-8 lg:p-10 border border-background/10">
                  <div className="flex gap-0.5 mb-6">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                    ))}
                  </div>
                  
                  <p className="text-background/80 leading-relaxed mb-6 text-lg">
                    &ldquo;{review.text}&rdquo;
                  </p>
                  
                  <div>
                    <p className="font-serif text-lg font-medium text-background">{review.name}</p>
                    <p className="text-sm text-primary">{review.course}</p>
                  </div>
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
                Станьте следующим довольным клиентом
              </h2>
              <p className="text-primary-foreground/80 text-lg mb-10">
                Запишитесь на массаж или курс обучения прямо сейчас
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href={`https://t.me/${CONTACTS.telegram}`}
                  target="_blank"
                  className="inline-flex items-center justify-center gap-3 px-8 py-5 bg-primary-foreground text-primary rounded-lg text-sm uppercase tracking-widest transition-all duration-300 hover:bg-background hover:shadow-2xl hover:-translate-y-0.5"
                >
                  <Send className="w-4 h-4" />
                  <span>Записаться на массаж</span>
                </Link>
                <Link
                  href="/training"
                  className="inline-flex items-center justify-center gap-3 px-8 py-5 border-2 border-primary-foreground/30 text-primary-foreground rounded-lg text-sm uppercase tracking-widest transition-all duration-300 hover:border-primary-foreground hover:bg-primary-foreground/10"
                >
                  <span>Узнать об обучении</span>
                </Link>
              </div>
            </div>
          </AnimateOnScroll>
        </div>
      </section>
    </div>
  )
}
