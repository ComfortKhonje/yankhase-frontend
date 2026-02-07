import type { Metadata } from "next";
import ThemeRegistry from "@/lib/ThemeRegistry";
import "./globals.css";

export const metadata: Metadata = {
  title: "Yankhase",
  description: "Digital Front-Office Assistant",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <ThemeRegistry>
          {children}
        </ThemeRegistry>
      </body>
    </html>
  );
}
