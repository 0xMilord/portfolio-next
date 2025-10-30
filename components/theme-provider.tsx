"use client"

import { ThemeProvider as NextThemesProvider } from "next-themes"
import { type ReactNode } from "react"

interface ThemeProviderProps {
  children: ReactNode
  attribute?: string
  defaultTheme?: string
  enableSystem?: boolean
  disableTransitionOnChange?: boolean
  storageKey?: string
  themes?: string[]
  forcedTheme?: string
  enableColorScheme?: boolean
}

export function ThemeProvider(props: ThemeProviderProps) {
  const { children, ...restProps } = props
  return <NextThemesProvider {...(restProps as any)}>{children}</NextThemesProvider>
}
