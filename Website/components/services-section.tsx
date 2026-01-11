"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Flame, Wrench, Bike, Sparkles, ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils"

const services = [
  {
    icon: Flame,
    title: "Сварочные работы",
    shortDesc: "Аргонодуговая и полуавтоматическая сварка любой сложности",
    details: [
      "Сварка алюминия, нержавеющей стали, чугуна",
      "Восстановление трещин и разломов",
      "Изготовление металлоконструкций на заказ",
      "Ремонт рам, креплений и кузовных элементов",
    ],
  },
  {
    icon: Bike,
    title: "Ремонт мотоциклов",
    shortDesc: "Полный цикл обслуживания и ремонта мототехники",
    details: [
      "Диагностика двигателя и ходовой части",
      "Ремонт подвески и тормозной системы",
      "Обслуживание карбюратора и инжектора",
      "Сезонное ТО и подготовка к хранению",
    ],
  },
  {
    icon: Wrench,
    title: "Восстановление после ДТП",
    shortDesc: "Возвращаем технику к жизни после повреждений",
    details: [
      "Правка и сварка рам мотоциклов",
      "Восстановление геометрии подрамников",
      "Ремонт выхлопных систем",
      "Замена и восстановление поврежденных деталей",
    ],
  },
  {
    icon: Sparkles,
    title: "Кастомные доработки",
    shortDesc: "Индивидуальные решения для вашей техники",
    details: [
      "Изготовление кронштейнов и креплений",
      "Кастомные выхлопные системы",
      "Доработка подножек и рукояток",
      "Уникальные элементы по вашему эскизу",
    ],
  },
]

export function ServicesSection() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null)

  const toggleExpand = (index: number) => {
    setExpandedIndex(expandedIndex === index ? null : index)
  }

  return (
    <section id="services" className="py-20 md:py-32">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-foreground mb-4">Услуги</h2>
        </div>

        <div className="flex flex-col gap-6 lg:gap-8 max-w-3xl mx-auto">
          {services.map((service, index) => {
            const isExpanded = expandedIndex === index
            return (
              <Card
                key={index}
                className={cn(
                  "group bg-card border-border transition-all duration-300 cursor-pointer overflow-hidden",
                  isExpanded ? "border-primary" : "hover:border-primary/50",
                )}
                onClick={() => toggleExpand(index)}
              >
                <CardContent className="p-0">
                  {/* Header - always visible */}
                  <div className="p-6 md:p-8">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-4">
                        <div className="p-3 rounded-lg bg-primary/10 flex-shrink-0 transition-all duration-300 group-hover:scale-110 group-hover:bg-primary/20 group-hover:rotate-6">
                          <service.icon className="h-6 w-6 text-primary transition-all duration-300 group-hover:scale-110" />
                        </div>
                        <div>
                          <h3 className="text-lg md:text-xl font-semibold text-foreground mb-1">{service.title}</h3>
                          <p className="text-sm text-muted-foreground">{service.shortDesc}</p>
                        </div>
                      </div>
                      <ChevronDown
                        className={cn(
                          "h-5 w-5 text-muted-foreground transition-transform duration-300 flex-shrink-0 mt-1",
                          isExpanded && "rotate-180 text-primary",
                        )}
                      />
                    </div>
                  </div>

                  {/* Expandable content with gradient hint */}
                  <div className="relative">
                    {!isExpanded && (
                      <div className="absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-card to-transparent pointer-events-none z-10" />
                    )}

                    <div
                      className={cn(
                        "overflow-hidden transition-all duration-300 ease-in-out",
                        isExpanded ? "opacity-100" : "max-h-0 opacity-0",
                      )}
                    >
                      {/* Reduced padding and made it tighter */}
                      <div className="px-6 md:px-8 pb-4 pt-0">
                        <div className="border-t border-border pt-3 flex justify-center">
                          {/* Changed to grid layout for even text distribution */}
                          <ul className="inline-grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-1.5">
                            {service.details.map((detail, detailIndex) => (
                              <li key={detailIndex} className="flex items-start gap-2 text-muted-foreground text-sm">
                                <span className="w-1 h-1 rounded-full bg-primary mt-2 flex-shrink-0" />
                                <span>{detail}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
