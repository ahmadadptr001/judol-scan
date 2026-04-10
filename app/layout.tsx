import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Judol Scan",
  description: "Pendeteksi situs judi online secara akurat",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`dark h-full`}>
      <body suppressHydrationWarning className="min-h-full flex flex-col">
        {children}
      </body>
    </html>
  );
}
