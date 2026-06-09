import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ShieldVPN — VPN для России",
  description: "Стабильный VPN с VLESS Reality. Работает при блокировках IP и белых списках.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
