import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ToastProvider } from "@/components/ui/toast";
import { AssistantWidget } from "@/components/site/assistant-widget";

const fontSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const fontMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata = {
  title: {
    default: "Bechedaw.com — Community Buy & Sell Marketplace",
    template: "%s — Bechedaw.com",
  },
  description:
    "Buy and sell pre-owned goods safely with verified sellers, moderated listings, and secure Stripe payments.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${fontSans.variable} ${fontMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#F8FAF9] text-[#0F1F1A] flex flex-col">
        <ToastProvider>
          {children}
          <AssistantWidget />
        </ToastProvider>
      </body>
    </html>
  );
}
