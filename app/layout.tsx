import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Harness Todo",
  description: "Jira-style ticket todo board",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
