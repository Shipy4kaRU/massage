"use client"

import { AnimateOnScroll, AnimateSlideIn } from "@/components/animate-on-scroll"
import { DIPLOMA_VERIFY_URL, LICENSE_VERIFY_URL } from "@/config/constants"

export function AboutSection() {
  return (
    <section className="py-32 lg:py-40 bg-background overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Image Side */}
          <AnimateSlideIn direction="left">
            <div className="relative">
              {/* Main Image */}
              <div className="relative aspect-square overflow-hidden bg-muted rounded-lg">
                <div className="w-full h-full flex items-center justify-center">
                  <div className="text-center space-y-4 p-8">
                    <div className="w-20 h-20 mx-auto rounded-full bg-foreground/10 flex items-center justify-center">
                      <svg className="w-10 h-10 text-foreground/40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <circle cx="12" cy="8" r="4" />
                        <path d="M4 20c0-4 4-6 8-6s8 2 8 6" />
                      </svg>
                    </div>
                    <p className="text-muted-foreground text-sm uppercase tracking-wider">Фото специалиста</p>
                  </div>
                </div>
              </div>

              {/* Decorative Elements */}
              <div className="absolute -bottom-6 -right-6 w-2/3 h-2/3 border-2 border-accent/30 rounded-lg -z-10" />
              
              {/* Experience Badge */}
              <div className="absolute -top-6 -right-6 bg-foreground text-background rounded-lg px-8 py-6 shadow-xl">
                <p className="font-serif text-4xl font-medium">10+</p>
                <p className="text-sm uppercase tracking-wider opacity-70">лет опыта</p>
              </div>
            </div>
          </AnimateSlideIn>

          {/* Content Side */}
          <div className="space-y-8">
            <AnimateOnScroll>
              <div className="inline-flex items-center gap-3">
                <span className="w-12 h-px bg-primary" />
                <span className="text-sm uppercase tracking-[0.2em] text-primary font-medium">
                  О себе
                </span>
              </div>
            </AnimateOnScroll>

            <AnimateOnScroll delay={100}>
              <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-medium leading-[1.1] tracking-tight text-balance">
                Путь к искусству <span className="text-primary">восточных оздоровительных практик</span>
              </h2>
            </AnimateOnScroll>

            <AnimateOnScroll delay={200}>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Моё знакомство с восточными оздоровительными практиками началось более десяти лет назад. 
                За это время я прошла обучение у признанных мастеров, получила международные 
                сертификаты и помогла тысячам людей обрести гармонию тела и духа.
              </p>
            </AnimateOnScroll>

            <AnimateOnScroll delay={300}>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Сегодня я не только практикую, но и обучаю других искусству восточного массажа, 
                передавая знания и техники, проверенные веками.
              </p>
            </AnimateOnScroll>

            {/* Credentials */}
            <AnimateOnScroll delay={400}>
              <div className="grid grid-cols-2 gap-8 pt-8 border-t border-border">
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <span className="w-2 h-2 bg-accent rounded-full" />
                    <h3 className="font-serif text-lg font-medium text-foreground">Аккредитация</h3>
                  </div>
                  <p className="text-sm text-muted-foreground pl-5">
                    Лицензия и диплом зарегистрированы в реестрах Рособрнадзора.
                  </p>
                  <div className="flex flex-wrap gap-x-4 gap-y-2 pl-5 pt-2">
                    <a
                      href={LICENSE_VERIFY_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-primary hover:text-primary/80 underline-offset-4 hover:underline transition-colors"
                    >
                      Проверить лицензию
                    </a>
                    <a
                      href={DIPLOMA_VERIFY_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-primary hover:text-primary/80 underline-offset-4 hover:underline transition-colors"
                    >
                      Проверить диплом
                    </a>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <span className="w-2 h-2 bg-accent rounded-full" />
                    <h3 className="font-serif text-lg font-medium text-foreground">Образование</h3>
                  </div>
                  <p className="text-sm text-muted-foreground pl-5">Обучение у признанных мастеров Востока</p>
                </div>
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </div>
    </section>
  )
}
