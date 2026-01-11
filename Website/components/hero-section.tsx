import { ArrowDown } from "lucide-react"
import Link from "next/link"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-16 md:pt-20 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent" />

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-primary/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/3 left-1/3 w-48 h-48 bg-primary/5 rounded-full blur-2xl animate-pulse delay-1000" />
        {/* Spark particles */}
        <div className="absolute top-1/3 right-1/3 w-1 h-1 bg-primary rounded-full animate-ping" />
        <div className="absolute top-1/2 right-1/4 w-1 h-1 bg-primary/80 rounded-full animate-ping delay-300" />
        <div className="absolute bottom-1/3 right-1/3 w-1 h-1 bg-primary/60 rounded-full animate-ping delay-700" />
      </div>

      <div className="container mx-auto px-4 md:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <p className="text-sm md:text-base text-muted-foreground mb-8 tracking-wide animate-in fade-in duration-700">
            <span className="mr-3 text-primary">•</span>
            <span className="text-foreground/80">Индивидуальный подход</span>
            <span className="mx-3 text-primary">•</span>
            <span className="text-foreground/80">Реальный опыт</span>
            <span className="mx-3 text-primary">•</span>
            <span className="text-foreground/80">Честная работа</span>
          </p>

          {/* Headline */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-foreground mb-6 text-balance animate-in fade-in slide-in-from-bottom-4 duration-500 delay-100">
            Сварочные работы и ремонт мотоциклов
          </h1>

          {/* Subheadline */}
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed text-balance animate-in fade-in slide-in-from-bottom-4 duration-500 delay-200">
            Надёжная сварка металла, восстановление и ремонт мотоциклов. Аккуратно, качественно, по делу.
          </p>
        </div>
      </div>

      <Link
        href="#portfolio"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce hover:text-primary transition-colors cursor-pointer"
      >
        <ArrowDown className="h-6 w-6 text-muted-foreground hover:text-primary transition-colors" />
      </Link>
    </section>
  )
}
