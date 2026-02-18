import type { Metadata } from "next";
import { Inter, Anton } from "next/font/google"; // Import fonts
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { CartDrawer } from "@/features/cart/components/CartDrawer";
import { Footer } from "@/components/Footer";
import { Toaster } from "@/components/ui/Toaster";
import { ThemeProvider } from "@/components/ThemeProvider";

// Body font (Readable)
const inter = Inter({ subsets: ["latin"], variable: '--font-inter' });
// Headline font (Heist Style)
const anton = Anton({ weight: "400", subsets: ["latin"], variable: '--font-anton' });

export const metadata: Metadata = {
  title: "Coffee Heist | The Plan",
  description: "Premium Coffee & Food in Kilimani. Join the Resistance.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning> 
      <body className={`${inter.variable} ${anton.variable} font-sans bg-background text-foreground transition-colors duration-300`}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          <Navbar />
          <CartDrawer />
          <div className="pt-20">
             {children}
          </div>
          <Toaster />
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}