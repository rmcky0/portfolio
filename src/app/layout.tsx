import type { Metadata } from "next";
import { JetBrains_Mono, Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap"
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap"
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap"
});

export const metadata: Metadata = {
  title: "Richemmae V. Bigno | Full-Stack Developer",
  description:
    "Portfolio of Richemmae V. Bigno, a full-stack software developer and IT student building web applications and enterprise workflows.",
  openGraph: {
    title: "Richemmae V. Bigno | Full-Stack Developer",
    description:
      "Full-stack software developer building thoughtful web applications, enterprise workflows, and role-based systems.",
    type: "website",
    locale: "en_PH"
  },
  twitter: {
    card: "summary",
    title: "Richemmae V. Bigno | Full-Stack Developer",
    description:
      "Full-stack software developer building thoughtful web applications and enterprise workflows."
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(localStorage.getItem("theme")==="dark")document.documentElement.classList.add("dark")}catch{}`
          }}
        />
      </head>
      <body className={`${playfair.variable} ${jakarta.variable} ${jetbrains.variable} font-sans`}>
        {children}
      </body>
    </html>
  );
}
