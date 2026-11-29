import "./globals.css";
import type {Metadata} from "next";
export const metadata:Metadata={
  title:"EUBI EUROPE — Open Public Infrastructure",
  description:"Open, privacy-first digital infrastructure for transparent and accessible public support services across Europe.",
  metadataBase:new URL("https://eubi.eu"),
  openGraph:{title:"EUBI EUROPE",description:"Open public infrastructure for a more inclusive, digital Europe.",type:"website"}
};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
