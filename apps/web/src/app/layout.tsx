import type { Metadata } from "next";
import "./globals.css";
import OpeningSplash from "./OpeningSplash";

export const metadata: Metadata = {
  title: "SWAYGO — Discover. Connect. Go.",
  description: "Discover Dhaka's best places with fresh venue intelligence.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <OpeningSplash />
        {children}
      </body>
    </html>
  );
}
