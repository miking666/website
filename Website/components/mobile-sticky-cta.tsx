import { Button } from "@/components/ui/button"
import { Phone } from "lucide-react"
import Link from "next/link"

export function MobileStickyCTA() {
  return (
    <div className="fixed bottom-0 left-0 right-0 p-4 bg-background/95 backdrop-blur-md border-t border-border md:hidden z-50">
      <Button asChild size="lg" className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
        <Link href="tel:+7XXXXXXXXXX">
          <Phone className="mr-2 h-5 w-5" />
          Позвонить сейчас
        </Link>
      </Button>
    </div>
  )
}
