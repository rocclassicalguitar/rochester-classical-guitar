import type { Metadata } from "next";
import { Cormorant_Garamond } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { site } from "@/data/site";
import { getSiteBranding } from "@/sanity/lib/siteSettings";
import "./globals.css";

const displayFont = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const { faviconUrl } = await getSiteBranding();
  return {
    title: {
      default: site.name,
      template: `%s | ${site.name}`,
    },
    description: site.description,
    icons: {
      icon: faviconUrl ?? "/favicon.svg",
    },
    openGraph: {
      title: site.name,
      description: site.description,
      type: "website",
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const { logoUrl } = await getSiteBranding();
  return (
    <html lang="en" className={displayFont.variable}>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Header logoUrl={logoUrl} />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
