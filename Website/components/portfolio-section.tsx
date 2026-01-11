import Image from "next/image"

const portfolioItems = [
  { src: "/welding-metal-frame-repair-workshop.jpg", alt: "Сварка рамы" },
  { src: "/motorcycle-exhaust-system-repair-welding.jpg", alt: "Ремонт выхлопной системы" },
  { src: "/custom-motorcycle-frame-fabrication-workshop.jpg", alt: "Кастомная работа" },
  { src: "/metal-crack-repair-welding-close-up.jpg", alt: "Восстановление трещин" },
  { src: "/vintage-motorcycle-restoration-workshop.jpg", alt: "Реставрация мотоцикла" },
  { src: "/custom-metal-bracket-fabrication-welding.jpg", alt: "Изготовление деталей" },
]

export function PortfolioSection() {
  return (
    <section id="portfolio" className="py-20 md:py-32 bg-secondary/30">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-foreground mb-4">
            Примеры работ
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-balance">
            Реальные выполненные работы. Без шаблонов и фотостоков — только живой результат.
          </p>
          <div className="w-16 h-1 bg-primary mx-auto rounded-full mt-6" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {portfolioItems.map((item, index) => (
            <div
              key={index}
              className="group relative aspect-[3/2] rounded-xl overflow-hidden bg-muted border border-border hover:border-primary/50 transition-all duration-300"
            >
              <Image
                src={item.src || "/placeholder.svg"}
                alt={item.alt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <span className="text-sm font-medium text-foreground">{item.alt}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
