import Link from "next/link"
import { KotovLogo } from "./kotov-logo"

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <Link href="/" className="flex items-center">
            <KotovLogo size="md" variant="minimal" />
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            <Link
              href="#services"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200"
            >
              Услуги
            </Link>
            <Link
              href="#portfolio"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200"
            >
              Работы
            </Link>
            <Link
              href="#about"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200"
            >
              О мастере
            </Link>
            <Link
              href="#contact"
              className="text-sm font-medium bg-primary text-primary-foreground px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors duration-200"
            >
              Связаться с мастером
            </Link>
          </nav>
        </div>
      </div>
    </header>
  )
}
