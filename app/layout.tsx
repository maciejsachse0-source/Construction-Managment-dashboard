import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Construction Project Dashboard",
  description: "Manage and track all your construction projects",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-slate-50 text-slate-900">
        {children}
      </body>
    </html>
  );
}
