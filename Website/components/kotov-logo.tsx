interface KotovLogoProps {
  className?: string
  size?: "sm" | "md" | "lg"
  variant?: "industrial" | "stencil" | "neon" | "minimal" | "bold"
}

export function KotovLogo({ className = "", size = "md", variant = "industrial" }: KotovLogoProps) {
  const sizes = {
    sm: { fontSize: "text-xl", tagSize: "text-[8px]" },
    md: { fontSize: "text-2xl md:text-3xl", tagSize: "text-[9px]" },
    lg: { fontSize: "text-3xl md:text-4xl", tagSize: "text-[10px]" },
  }

  const { fontSize, tagSize } = sizes[size]

  // Variant 1: Industrial - жирный с диагональными полосами
  if (variant === "industrial") {
    return (
      <div className={`flex flex-col leading-none ${className}`}>
        <span
          className={`${fontSize} font-black tracking-[0.2em] uppercase italic`}
          style={{
            fontFamily: "'Impact', 'Haettenschweiler', sans-serif",
            color: "hsl(var(--primary))",
            textShadow: "2px 2px 0 hsl(var(--foreground) / 0.3)",
          }}
        >
          КОТОВ
        </span>
        <div className="flex items-center gap-2 mt-1">
          <span className="h-[2px] w-4 bg-primary/60" />
          <span className={`${tagSize} text-muted-foreground tracking-[0.4em] uppercase font-bold`}>сварка & мото</span>
          <span className="h-[2px] w-4 bg-primary/60" />
        </div>
      </div>
    )
  }

  // Variant 2: Stencil - трафаретный военный стиль
  if (variant === "stencil") {
    return (
      <div className={`flex flex-col leading-none ${className}`}>
        <span
          className={`${fontSize} font-black tracking-[0.25em] uppercase`}
          style={{
            fontFamily: "'Courier New', monospace",
            color: "hsl(var(--foreground))",
            letterSpacing: "0.3em",
            textDecoration: "none",
            borderBottom: "3px solid hsl(var(--primary))",
            paddingBottom: "4px",
          }}
        >
          КОТОВ
        </span>
        <span className={`${tagSize} text-primary tracking-[0.5em] uppercase mt-2 font-mono`}>[ сварка • мото ]</span>
      </div>
    )
  }

  // Variant 3: Neon - неоновое свечение
  if (variant === "neon") {
    return (
      <div className={`flex flex-col leading-none ${className}`}>
        <span
          className={`${fontSize} font-extrabold tracking-[0.1em] uppercase`}
          style={{
            fontFamily: "'Segoe UI Black', 'Arial Black', sans-serif",
            color: "hsl(var(--primary))",
            textShadow: `
              0 0 5px hsl(var(--primary) / 0.8),
              0 0 10px hsl(var(--primary) / 0.6),
              0 0 20px hsl(var(--primary) / 0.4)
            `,
          }}
        >
          КОТОВ
        </span>
        <span
          className={`${tagSize} tracking-[0.3em] uppercase mt-1 font-light`}
          style={{
            color: "hsl(var(--foreground) / 0.7)",
            textShadow: "0 0 5px hsl(var(--primary) / 0.3)",
          }}
        >
          сварка • мото
        </span>
      </div>
    )
  }

  // Variant 4: Minimal - чистый минимализм с котенком
  if (variant === "minimal") {
    return (
      <div className={`flex items-center gap-2 ${className}`}>
        <span
          className={`${fontSize} font-light tracking-[0.4em] uppercase`}
          style={{
            fontFamily: "'Helvetica Neue', 'Arial', sans-serif",
            color: "hsl(var(--foreground))",
          }}
        >
          КОТОВ
        </span>
        <svg
          viewBox="0 0 24 24"
          className={size === "sm" ? "w-5 h-5" : size === "md" ? "w-6 h-6" : "w-8 h-8"}
          fill="none"
        >
          {/* Ушки */}
          <path
            d="M5 11 L7 4 L10 9"
            stroke="hsl(var(--primary))"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="hsl(var(--primary) / 0.2)"
          />
          <path
            d="M19 11 L17 4 L14 9"
            stroke="hsl(var(--primary))"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="hsl(var(--primary) / 0.2)"
          />
          {/* Голова */}
          <ellipse
            cx="12"
            cy="14"
            rx="7"
            ry="6"
            stroke="hsl(var(--primary))"
            strokeWidth="1.5"
            fill="hsl(var(--primary) / 0.1)"
          />
          {/* Глазки */}
          <circle cx="9" cy="13" r="1.2" fill="hsl(var(--foreground))" />
          <circle cx="15" cy="13" r="1.2" fill="hsl(var(--foreground))" />
          {/* Блики в глазах */}
          <circle cx="9.4" cy="12.6" r="0.4" fill="hsl(var(--background))" />
          <circle cx="15.4" cy="12.6" r="0.4" fill="hsl(var(--background))" />
          {/* Носик */}
          <path d="M12 15.5 L11 16.5 L12 17 L13 16.5 Z" fill="hsl(var(--primary))" />
          {/* Усики */}
          <path d="M8 15.5 L4 14.5" stroke="hsl(var(--muted-foreground))" strokeWidth="0.8" strokeLinecap="round" />
          <path d="M8 16.5 L4 17" stroke="hsl(var(--muted-foreground))" strokeWidth="0.8" strokeLinecap="round" />
          <path d="M16 15.5 L20 14.5" stroke="hsl(var(--muted-foreground))" strokeWidth="0.8" strokeLinecap="round" />
          <path d="M16 16.5 L20 17" stroke="hsl(var(--muted-foreground))" strokeWidth="0.8" strokeLinecap="round" />
        </svg>
      </div>
    )
  }

  // Variant 5: Bold - мощный контрастный
  return (
    <div className={`flex flex-col leading-none ${className}`}>
      <div className="relative inline-block">
        <span
          className={`${fontSize} font-black tracking-tight uppercase relative z-10`}
          style={{
            fontFamily: "'Arial Black', 'Gadget', sans-serif",
            color: "hsl(var(--foreground))",
            WebkitTextStroke: "1px hsl(var(--primary))",
          }}
        >
          КОТ
          <span style={{ color: "hsl(var(--primary))", WebkitTextStroke: "none" }}>ОВ</span>
        </span>
      </div>
      <span className={`${tagSize} text-muted-foreground/70 tracking-[0.2em] uppercase mt-0.5 font-semibold`}>
        сварка • мото
      </span>
    </div>
  )
}
