import type { Metadata } from "next";
import { Fredoka, Nunito } from "next/font/google";
import { PrototypeViewer } from "./prototype-viewer";
import "./globals.css";

const fredoka = Fredoka({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-fredoka",
  display: "swap",
});

const nunito = Nunito({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800", "900"],
  variable: "--font-nunito",
  display: "swap",
});

export const metadata: Metadata = {
  title: "UI/UX Squad 5",
  description:
    "Squad5 designs and ships playful, pixel-precise web apps for education and industry.",
  manifest: "/site.webmanifest",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${fredoka.variable} ${nunito.variable}`}>
      <body className="relative select-none overflow-x-hidden bg-background-light font-body text-slate-900">
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,400,0,0"
        />
        <PrototypeViewer>{children}</PrototypeViewer>
      </body>
    </html>
  );
}
