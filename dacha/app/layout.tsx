import type { Metadata, Viewport } from "next";
import "./globals.css";
import { FavoritesProvider } from "@/lib/favorites";
import { ToastProvider } from "@/lib/toast";

export const metadata: Metadata = {
  title: "Dacha.uz — Dacha ijarasi",
  description: "O'zbekistondagi eng yaxshi dachalarni ijaralang",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="uz">
      <body>
        <FavoritesProvider>
          <ToastProvider>
            {children}
          </ToastProvider>
        </FavoritesProvider>
      </body>
    </html>
  );
}
