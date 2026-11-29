import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NF Restro Lite",
  description: "Simple restaurant management for independent restaurants and fast-food outlets."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}