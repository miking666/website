import { Card, CardContent } from "@/components/ui/card"
import { CheckCircle2 } from "lucide-react"

const qualities = ["Аккуратность в работе", "Внимание к деталям", "Понимание задачи клиента", "Качественный результат"]

export function AboutSection() {
  return (
    <section id="about" className="py-20 md:py-32">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-foreground mb-4">
              О мастере
            </h2>
            <div className="w-16 h-1 bg-primary mx-auto rounded-full" />
          </div>

          <Card className="bg-card border-border">
            <CardContent className="p-6 md:p-10">
              <div className="flex flex-col md:flex-row gap-8 items-center">
                <div className="w-32 h-32 md:w-40 md:h-40 rounded-full bg-secondary flex items-center justify-center flex-shrink-0 border-2 border-primary/20">
                  <span className="text-4xl md:text-5xl font-bold text-primary">К</span>
                </div>

                <div className="flex-1 text-center md:text-left">
                  <p className="text-lg leading-relaxed text-muted-foreground mb-6">
                    Занимаюсь сварочными работами и ремонтом мотоциклов. Работаю аккуратно, с вниманием к деталям и
                    пониманием задачи клиента. Берусь только за то, что могу сделать качественно.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {qualities.map((quality, index) => (
                      <div key={index} className="flex items-center gap-2 text-foreground">
                        <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0" />
                        <span className="text-sm">{quality}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
