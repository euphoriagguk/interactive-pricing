// src/app/layout.tsx
import "@/app/globals.css";
import Header from "@/components/Header";

export const metadata = {
  title: "Interactive Pricing Component",
  description: "Interactive pricing — Next.js + TypeScript + Tailwind",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen">
        <Header />
        {children}
      </body>
    </html>
  );
}
