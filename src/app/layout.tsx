import type { Metadata } from "next";
import { googleSans, spaceGrotesk, jetbrainsMono } from "@/theme/fonts";
import { ThemeProvider as NextThemesProvider } from "next-themes";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v16-appRouter";
import { AppProviders } from "@/components/blog/ColorModeProvider";

export const metadata: Metadata = {
  title: "News from Forgeyn",
  description:
    "Announcements, product news and engineering notes from the Forgeyn team — FSP, Forgeyn Studio, the engine and everything that keeps agents on the rails.",
  keywords: ["Forgeyn", "FSP", "Forgeyn Studio", "agents", "security", "engineering"],
  authors: [{ name: "Forgeyn" }],
  openGraph: {
    title: "News from Forgeyn",
    description:
      "Announcements, product news and engineering notes from the Forgeyn team.",
    siteName: "News from Forgeyn",
    type: "website",
    images: ["/images/fsp-hero.png"],
  },
  icons: { icon: "/favicon.svg" },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="theme-color" content="#ffffff" />
      </head>
      <body className={`${googleSans.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}>
        <NextThemesProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <AppRouterCacheProvider options={{ key: "css" }}>
            <AppProviders>{children}</AppProviders>
          </AppRouterCacheProvider>
        </NextThemesProvider>
      </body>
    </html>
  );
}
