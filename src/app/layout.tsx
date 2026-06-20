import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/context/ThemeContext";

const geist = Geist({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Our Services",
  description: "Browse our service packages",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={geist.className}>
        <ThemeProvider initial={{
          primaryColor: "#7C3AED",
          accentColor:  "#F59E0B",
          borderRadius: "lg",
          cardStyle:    "shadow",
        }}>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}