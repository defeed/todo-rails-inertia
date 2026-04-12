import { useCallback, useEffect, useState } from "react"

type Appearance = "light" | "dark" | "system"

function getStoredAppearance(): Appearance {
  return (localStorage.getItem("appearance") as Appearance) || "system"
}

function getSystemTheme(): "light" | "dark" {
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"
}

function applyTheme(appearance: Appearance) {
  const isDark = appearance === "dark" || (appearance === "system" && getSystemTheme() === "dark")
  document.documentElement.classList.toggle("dark", isDark)
}

export function initializeTheme() {
  applyTheme(getStoredAppearance())
}

export function useAppearance() {
  const [appearance, setAppearanceState] = useState<Appearance>(getStoredAppearance)

  const setAppearance = useCallback((value: Appearance) => {
    setAppearanceState(value)
    localStorage.setItem("appearance", value)
    applyTheme(value)
  }, [])

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)")
    const handler = () => {
      if (getStoredAppearance() === "system") {
        applyTheme("system")
      }
    }
    mediaQuery.addEventListener("change", handler)
    return () => mediaQuery.removeEventListener("change", handler)
  }, [])

  return { appearance, setAppearance }
}
