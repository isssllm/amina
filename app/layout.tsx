import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "AMINA — Where tradition meets emotion",
  description: "Музыкальный мир Амины: домбра, скрипка и оркестр.",
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ru"><body>{children}</body></html>;
}
