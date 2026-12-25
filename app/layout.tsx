import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SALAYTA EXPLORE X",
  description: "منصة تحليل أداء إنستغرام وتحسين فرص الوصول إلى التوصيات"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
