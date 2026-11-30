import React, { useEffect, useRef, useState } from "react"

interface CharacterRevealProps {
  text: string
  as?: "h1" | "h2" | "h3" | "h4" | "p" | "span"
  className?: string
  style?: React.CSSProperties
  staggerMs?: number
  threshold?: number
}

/**
 * Safely segments Latin/standard text into grapheme clusters to prevent
 * tearing multi-byte characters or emoji.
 */
function getGraphemes(str: string): string[] {
  if (
    typeof Intl !== "undefined" &&
    typeof (Intl as any).Segmenter === "function"
  ) {
    try {
      const segmenter = new (Intl as any).Segmenter(undefined, {
        granularity: "grapheme",
      })
      return Array.from(segmenter.segment(str), (s: any) => s.segment)
    } catch {
      // Fallback below
    }
  }
  return Array.from(str)
}

/**
 * Headline reveal matching NexGo's signature motion.
 *
 * NOTE FOR INDIC SCRIPTS (Devanagari/Hindi, Kannada, Telugu, Tamil, etc.):
 * In Brahmic/Indic scripts, consonants and combining vowel signs (matras/viramas)
 * form complex grapheme clusters and ligatures (aksharas). If characters are split into
 * individual <span> elements with display: inline-block, the browser layout engine isolates
 * each combining mark without its base consonant, which causes the font engine to render
 * broken dotted placeholder circles (◌).
 *
 * For any text containing Indic Unicode characters (\u0900 - \u0DFF), we animate word-by-word
 * instead of splitting characters. This guarantees that all ligatures, conjuncts, and vowel
 * signs remain 100% unified, elegant, and free of dotted circles.
 */
export default function CharacterReveal({
  text,
  as: Tag = "h2",
  className = "",
  style = {},
  staggerMs = 30,
  threshold = 0.15,
}: CharacterRevealProps) {
  const containerRef = useRef<HTMLElement>(null)
  const [isVisible, setIsVisible] = useState(false)
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false)

  useEffect(() => {
    if (typeof window === "undefined") return
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    setPrefersReducedMotion(mq.matches)

    const handleMotionChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches)
    }
    mq.addEventListener("change", handleMotionChange)
    return () => mq.removeEventListener("change", handleMotionChange)
  }, [])

  useEffect(() => {
    if (!containerRef.current || prefersReducedMotion) {
      if (prefersReducedMotion) setIsVisible(true)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold },
    )

    observer.observe(containerRef.current)
    return () => observer.disconnect()
  }, [threshold, prefersReducedMotion])

  // Detect Brahmic/Indic complex scripts (Devanagari, Bengali, Gurmukhi, Gujarati, Oriya, Tamil, Telugu, Kannada, Malayalam, Sinhala)
  const isComplexIndic = /[\u0900-\u0DFF]/.test(text)

  // Split into words to maintain word-break behavior
  const words = text.split(" ")
  let globalCharIndex = 0

  return (
    <Tag
      // @ts-expect-error Tag dynamic ref
      ref={containerRef}
      className={className}
      style={style}
      aria-label={text}
    >
      {prefersReducedMotion ? (
        text
      ) : isComplexIndic ? (
        // Word-by-word reveal for Indic scripts (Hindi, Kannada) to keep aksharas & ligatures unbroken
        <span aria-hidden="true" className="inline">
          {words.map((word, wIdx) => {
            const delay = wIdx * Math.max(staggerMs * 2.2, 55)
            return (
              <span
                key={`w-${wIdx}`}
                className="inline-block whitespace-nowrap"
              >
                <span
                  style={{
                    transition:
                      "opacity 450ms cubic-bezier(0.16, 1, 0.3, 1), transform 450ms cubic-bezier(0.16, 1, 0.3, 1)",
                    transitionDelay: `${delay}ms`,
                    opacity: isVisible ? 1 : 0.04,
                  }}
                  className="inline-block"
                >
                  {word}
                </span>
                {wIdx < words.length - 1 && (
                  <span className="inline-block">&nbsp;</span>
                )}
              </span>
            )
          })}
        </span>
      ) : (
        // Character-by-character reveal for Latin/English scripts
        <span aria-hidden="true" className="inline">
          {words.map((word, wIdx) => {
            const wordChars = getGraphemes(word)
            return (
              <span
                key={`w-${wIdx}`}
                className="inline-block whitespace-nowrap"
              >
                {wordChars.map((char, cIdx) => {
                  const delay = globalCharIndex * staggerMs
                  globalCharIndex++
                  return (
                    <span
                      key={`c-${wIdx}-${cIdx}`}
                      style={{
                        transition:
                          "opacity 450ms cubic-bezier(0.16, 1, 0.3, 1)",
                        transitionDelay: `${delay}ms`,
                        opacity: isVisible ? 1 : 0.04,
                      }}
                      className="inline-block"
                    >
                      {char}
                    </span>
                  )
                })}
                {/* trailing space */}
                {wIdx < words.length - 1 && (
                  <span className="inline-block">&nbsp;</span>
                )}
              </span>
            )
          })}
        </span>
      )}
    </Tag>
  )
}
