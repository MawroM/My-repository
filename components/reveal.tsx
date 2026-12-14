"use client"

import { ReactNode, useEffect, useRef, useState } from "react"

type RevealProps = {
  children: ReactNode
  className?: string
  direction?: "up" | "down" | "left" | "right" | "zoom"
  delay?: number
}

type RevealDirection = "up" | "down" | "left" | "right" | "zoom" | "zoom-out"

export function Reveal({
  children,
  className = "",
  direction = "up",
  delay = 0,
}: RevealProps) {
  const elementRef = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  const [activeDirection, setActiveDirection] = useState<RevealDirection>(direction)

  useEffect(() => {
    const element = elementRef.current
    if (!element) return

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
        } else {
          setVisible(false)
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    )

    observer.observe(element)
    let previousScrollY = window.scrollY
    const opposite: Record<NonNullable<RevealProps["direction"]>, RevealDirection> = {
      up: "down",
      down: "up",
      left: "right",
      right: "left",
      zoom: "zoom-out",
    }

    const updateScrollDirection = () => {
      const currentScrollY = window.scrollY
      if (Math.abs(currentScrollY - previousScrollY) > 2) {
        setActiveDirection(currentScrollY > previousScrollY ? direction : opposite[direction])
        previousScrollY = currentScrollY
      }
    }

    window.addEventListener("scroll", updateScrollDirection, { passive: true })
    return () => {
      observer.disconnect()
      window.removeEventListener("scroll", updateScrollDirection)
    }
  }, [direction])

  return (
    <div
      ref={elementRef}
      className={`reveal reveal-${activeDirection}${visible ? " reveal-visible" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  )
}
