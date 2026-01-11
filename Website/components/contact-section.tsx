import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Phone, MessageCircle, MapPin } from "lucide-react"
import Link from "next/link"

export function ContactSection() {
  return (
    <section id="contact" className="py-20 md:py-32 bg-secondary/30">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-foreground mb-4">Связь</h2>
            <div className="w-16 h-1 bg-primary mx-auto rounded-full" />
          </div>

          <Card className="bg-card border-border">
            <CardContent className="p-6 md:p-10">
              <div className="space-y-6">
                {/* Phone */}
                <div className="flex items-center gap-4 p-4 rounded-xl bg-secondary/50 hover:bg-secondary transition-colors duration-200">
                  <div className="p-3 rounded-lg bg-primary/10">
                    <Phone className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Телефон</p>
                    <p className="text-lg font-medium text-foreground">+7 (XXX) XXX-XX-XX</p>
                  </div>
                </div>

                {/* Location */}
                <div className="flex items-center gap-4 p-4 rounded-xl bg-secondary/50">
                  <div className="p-3 rounded-lg bg-primary/10">
                    <MapPin className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Район обслуживания</p>
                    <p className="text-lg font-medium text-foreground">Дмитров, автополигон</p>
                  </div>
                </div>

                {/* Messenger Buttons */}
                <div className="pt-4">
                  <Button
                    asChild
                    variant="outline"
                    size="lg"
                    className="w-full border-border hover:bg-secondary hover:text-foreground bg-transparent"
                  >
                    <Link href="https://t.me/" target="_blank" rel="noopener noreferrer">
                      <MessageCircle className="mr-2 h-5 w-5" />
                      Telegram
                    </Link>
                  </Button>
                </div>

                {/* Primary CTA */}
                <Button
                  asChild
                  size="lg"
                  className="w-full text-base py-6 bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  <Link href="tel:+7XXXXXXXXXX">
                    <Phone className="mr-2 h-5 w-5" />
                    Позвонить сейчас
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Footer */}
      <div className="container mx-auto px-4 md:px-6 lg:px-8 mt-16">
        <div className="text-center text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} КОТОВ — Сварочные работы и ремонт мотоциклов</p>
        </div>
      </div>
    </section>
  )
}
