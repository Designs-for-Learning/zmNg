/**
 * Theme context and hook, kept apart from ThemeProvider so the provider
 * file only exports components (React Fast Refresh).
 */

import { createContext, useContext } from "react"
import type { ThemePreference } from '../stores/settings';

export type Theme = ThemePreference

export type ThemeProviderState = {
    theme: Theme
    setTheme: (theme: Theme) => void
}

const initialState: ThemeProviderState = {
    theme: "system",
    setTheme: () => null,
}

export const ThemeProviderContext = createContext<ThemeProviderState>(initialState)

/**
 * Hook to access the theme context.
 *
 * @returns The current theme state and setter
 * @throws Error if used outside of a ThemeProvider
 */
export const useTheme = () => {
    const context = useContext(ThemeProviderContext)

    if (context === undefined)
        throw new Error("useTheme must be used within a ThemeProvider")

    return context
}
