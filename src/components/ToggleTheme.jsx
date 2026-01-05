"use client"

import React, { useCallback, useEffect, useRef, useState } from "react"
import { Moon, Sun } from "lucide-react"
import { flushSync } from "react-dom"
import { cn } from "../lib/utils"

const ToggleTheme = ({
  className,
  duration = 400,
  animationType = "circle-spread",
  ...props
}) => {
  const [isDark, setIsDark] = useState(false)
  const buttonRef = useRef(null)

  /* Sync theme on load */
  useEffect(() => {
    const saved = localStorage.getItem("theme")
    const shouldDark = saved === "dark"

    document.documentElement.classList.toggle("dark", shouldDark)
    setIsDark(shouldDark)
  }, [])

  const toggleTheme = useCallback(async () => {
    if (!buttonRef.current) return

    await document.startViewTransition(() => {
      flushSync(() => {
        const next = !isDark
        setIsDark(next)
        document.documentElement.classList.toggle("dark", next)
        localStorage.setItem("theme", next ? "dark" : "light")
      })
    }).ready

    if (animationType !== "circle-spread") return

    const { left, top, width, height } =
      buttonRef.current.getBoundingClientRect()

    const x = left + width / 2
    const y = top + height / 2
    const radius = Math.hypot(
      Math.max(left, window.innerWidth - left),
      Math.max(top, window.innerHeight - top)
    )

    document.documentElement.animate(
      {
        clipPath: [
          `circle(0px at ${x}px ${y}px)`,
          `circle(${radius}px at ${x}px ${y}px)`,
        ],
      },
      {
        duration,
        easing: "ease-in-out",
        pseudoElement: "::view-transition-new(root)",
      }
    )
  }, [isDark, duration, animationType])

  return (
    <>
      <button
        ref={buttonRef}
        onClick={toggleTheme}
        className={cn(
          "p-2 rounded-full transition-colors duration-300",
          isDark ? "hover:text-amber-400" : "hover:text-blue-500",
          className
        )}
        {...props}
      >
        {isDark ? <Sun size={22} /> : <Moon size={22} />}
      </button>

      <style>{`
        ::view-transition-old(root),
        ::view-transition-new(root) {
          animation: none;
          mix-blend-mode: normal;
        }
      `}</style>
    </>
  )
}

export default ToggleTheme
