"use client";

/**
 * @file ThemeProvider.tsx
 * @description Thin client wrapper around next-themes providing class-based light/dark
 * and system color-scheme synchronization without hydration flicker.
 */

import * as React from "react";
import { ThemeProvider as NextThemesProvider } from "next-themes";

export function ThemeProvider({
    children,
    ...props
}: React.ComponentProps<typeof NextThemesProvider>) {
    return <NextThemesProvider {...props}>{children}</NextThemesProvider>;
}
