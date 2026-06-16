import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Syne } from "next/font/google";
import { ThemeProvider } from "@/components/providers";
import { TooltipProvider } from "@/components/ui/tooltip";
import "./globals.css";
import "@/styles/animations.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: {
    default: "Sahil Rajesh Choradia | Software Developer",
    template: "%s | Sahil Choradia",
  },
  description:
    "Portfolio of Sahil Rajesh Choradia — Full Stack Developer & IT Student from Mumbai, India. Building scalable web applications and modern user experiences.",
  keywords: [
    "Sahil Choradia",
    "Software Developer",
    "Full Stack Developer",
    "React",
    "Next.js",
    "Mumbai",
    "Portfolio",
  ],
  authors: [{ name: "Sahil Rajesh Choradia", url: "mailto:sahilchoradia@gmail.com" }],
  openGraph: {
    title: "Sahil Rajesh Choradia | Software Developer",
    description:
      "Building scalable web applications, modern user experiences, and impactful digital solutions.",
    type: "website",
    locale: "en_IN",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${geistSans.variable} ${geistMono.variable} ${syne.variable} h-full`}>
      <body className="min-h-full antialiased">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
          <TooltipProvider delayDuration={200}>
            {children}
          </TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
