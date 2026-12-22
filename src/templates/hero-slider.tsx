"use client"

import * as React from "react"
import { cn } from "cn"
import { Pause, Play } from "lucide-react"

import { Button } from "../components/button.js"
import { IconButton } from "../components/icon-button.js"
import { Hero, type HeroProps } from "./hero.js"
import { Container } from "./section.js"

type HeroSlide = Omit<HeroProps, "align" | "immersive" | "media" | "tone"> & {
  /** Without a `backdrop`. */
  tone?: "blue" | "dark"
  /** The slide's name in the progress; its `title` without it. */
  label?: React.ReactNode
}

type HeroSliderProps = {
  /** Names the slider: "Destaques". */
  label: string
  /** Two to five. The first has the page's `h1`; the others, an `h2`. With only one, it is a plain immersive `Hero`. */
  slides: readonly HeroSlide[]
  /** Milliseconds on each slide; `0`, only the visitor moves them. Give time to read. */
  interval?: number
  className?: string
}

const reducedMotion = () => typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches

/**
 * Several immersive heroes in one place. At the foot, a progress per slide with its number and name: it fills
 * with the time and goes to the slide when pressed. Below `md` only the lines show. A swipe and the arrow keys
 * move it too.
 *
 * It waits while the pointer or the keyboard's focus is on it. The button at the foot pauses it, and so does
 * a swipe; it starts paused for people who ask for reduced motion.
 */
function HeroSlider({ label, slides, interval = 8000, className }: HeroSliderProps) {
  const track = React.useRef<HTMLDivElement>(null)
  const settle = React.useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const [index, setIndex] = React.useState(0)
  const [playing, setPlaying] = React.useState(interval > 0)
  const [hovered, setHovered] = React.useState(false)
  const [focused, setFocused] = React.useState(false)
  const count = slides.length

  React.useEffect(() => {
    if (reducedMotion()) setPlaying(false)
    return () => clearTimeout(settle.current)
  }, [])

  const heroProps = ({ label: _label, ...slide }: HeroSlide, position: number): HeroProps => ({ as: position === 0 ? "h1" : "h2", ...slide, immersive: true })

  if (count < 2) return slides[0] ? <Hero {...heroProps(slides[0], 0)} className={cn(slides[0].className, className)} /> : null

  const go = (next: number) => {
    const target = next % count
    setIndex(target)
    const element = track.current
    element?.scrollTo({ left: target * element.clientWidth, behavior: reducedMotion() ? "auto" : "smooth" })
  }

  // A swipe: the slide is the one it stops on, not those it passes.
  const onScroll = () => {
    clearTimeout(settle.current)
    settle.current = setTimeout(() => {
      const element = track.current
      if (element?.clientWidth) setIndex(Math.round(element.scrollLeft / element.clientWidth))
    }, 120)
  }

  return (
    <section
      data-slot="site-hero-slider"
      aria-roledescription="carrossel"
      aria-label={label}
      className={cn("relative bg-[var(--cds-color-gray-100)]", className)}
      onPointerEnter={(event) => { if (event.pointerType === "mouse") setHovered(true) }}
      onPointerLeave={() => setHovered(false)}
      onFocus={(event) => setFocused(event.target.matches(":focus-visible"))}
      onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false) }}
    >
      <div
        ref={track}
        role="group"
        aria-label={`${label}: conteúdo`}
        tabIndex={0}
        onScroll={onScroll}
        onTouchMove={() => setPlaying(false)}
        className="flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain outline-none [scrollbar-width:none] focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[var(--cds-focus-inverse)] [&::-webkit-scrollbar]:hidden"
      >
        {slides.map((slide, position) => (
          <div key={position} role="group" aria-roledescription="diapositivo" aria-label={`${position + 1} de ${count}`} inert={position !== index} className="w-full shrink-0 snap-start snap-always">
            {/* The foot is kept free for the progress. */}
            <Hero {...heroProps(slide, position)} className={cn("h-full pb-12 md:pb-36", slide.className)} />
          </div>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10">
        <Container className="flex items-start gap-4 pb-2 md:h-36 md:pb-0">
          <div role="group" aria-label="Escolher diapositivo" className="pointer-events-auto grid min-w-0 flex-1 auto-cols-fr grid-flow-col gap-2 md:gap-6">
            {slides.map((slide, position) => {
              const active = position === index
              return (
                <Button key={position} type="button" variant="inverse-ghost" aria-current={active ? "true" : undefined} onClick={() => go(position)} className="h-auto min-w-0 flex-col items-stretch justify-start gap-0 py-5 px-0 text-left whitespace-normal hover:bg-transparent hover:no-underline active:bg-transparent md:pt-2 md:pb-4">
                  <span aria-hidden="true" className={cn("block h-[3px] overflow-hidden transition-colors", active ? "bg-[var(--cds-text-on-color)]" : "bg-white/40 group-hover/button:bg-white/70")}>
                    {active && interval > 0 && (
                      <span
                        data-slot="site-hero-progress"
                        className="block h-full origin-left bg-[var(--cds-color-blue-60)]"
                        style={{ animation: `gemmasol-progress ${interval}ms linear both`, animationPlayState: playing && !hovered && !focused ? "running" : "paused" }}
                        onAnimationEnd={() => go(index + 1)}
                      />
                    )}
                  </span>
                  <span className={cn("max-md:sr-only md:mt-4 md:block", !active && "text-white/75")}>
                    <span aria-hidden="true" className="block text-xs tabular-nums">{String(position + 1).padStart(2, "0")}</span>
                    <span className="mt-1 line-clamp-2 underline-offset-4 group-hover/button:underline text-base leading-5 lg:text-lg lg:leading-6">{slide.label ?? slide.title}</span>
                  </span>
                </Button>
              )
            })}
          </div>
          {interval > 0 && (
            <div className="pointer-events-auto max-md:sr-only">
              <IconButton type="button" variant="inverse-ghost" size="sm" label={playing ? "Pausar" : "Retomar"} onClick={() => setPlaying(!playing)}>{playing ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}</IconButton>
            </div>
          )}
        </Container>
      </div>
      <span aria-live={playing ? "off" : "polite"} className="sr-only">{`Diapositivo ${index + 1} de ${count}`}</span>
    </section>
  )
}

export { HeroSlider }
export type { HeroSlide, HeroSliderProps }
