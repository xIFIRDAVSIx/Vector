import type { Metadata, Viewport } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "VECTOR — TSTU × VECTOR Robotics Team",
  description: "TSTU × VECTOR Robotics Team — Engineering the future.",
};
export const viewport: Viewport = { themeColor: "#100804" };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
