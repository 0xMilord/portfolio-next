"use client"

// Import React and necessary components/hooks
import * as React from "react"

// Import the ThemeProvider component from next-themes,
// renaming it to avoid naming conflicts
import { ThemeProvider as NextThemesProvider } from "next-themes"

// This component wraps its children with the NextThemesProvider, allowing
// theme switching throughout the application. It passes all additional
// props (such as 'defaultTheme', 'enableSystem', etc.) through to the underlying provider.

export function ThemeProvider({
  children, // Nested child components
  ...props // Any additional props for NextThemesProvider
}: React.ComponentProps<typeof NextThemesProvider>) {
  // Render the NextThemesProvider, passing props and children through
  return <NextThemesProvider {...props}>{children}</NextThemesProvider>
}
