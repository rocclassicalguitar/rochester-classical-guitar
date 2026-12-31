import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { site } from "@/data/site";
import { getSiteBranding } from "@/sanity/lib/siteSettings";
import "./globals.css";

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
    <html lang="en">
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
