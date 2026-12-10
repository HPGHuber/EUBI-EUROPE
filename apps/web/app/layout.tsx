import "./globals.css";
import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "EURO+ — European Identity, Income & Open Infrastructure",
  description: "An open, privacy-first web experience connecting EUDI-compatible identity, a proposed European basic income model and payment-provider-neutral architecture.",
  metadataBase: new URL("https://eubi-europe.vercel.app"),
  openGraph: { title: "EURO+ — Your Europe. Your Identity. Your Future.", description: "Open European public digital infrastructure: EUDI, EUBI, WODA:ONCE and SEPA.", type: "website" }
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}