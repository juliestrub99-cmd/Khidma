import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Khidma — احجز أفضل المحترفين في الإسكندرية",
  description:
    "منصة Khidma تربطك بمحترفين موثوقين في الإسكندرية: سباكة، كهرباء، تنظيف، وأكثر.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl">
      <body className="bg-limestone text-ink font-arabic antialiased min-h-screen">
        {children}
      </body>
    </html>
  );
}
