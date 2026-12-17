import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://openinvento.github.io/landingpage/"),
  title: {
    default: "OpenInvento | Self-Hosted Inventory Management",
    template: "%s | OpenInvento",
  },
  description:
    "OpenInvento is a self-hosted inventory management solution. Organize items, track supplies and equipment, scan QR codes and barcodes, and share inventories with Docker Compose.",
  applicationName: "OpenInvento",
  alternates: { canonical: "/" },
  keywords: [
    "OpenInvento",
    "OpenInvento inventory manager",
    "self-hosted inventory management",
    "Docker Compose inventory",
    "QR code inventory",
    "barcode inventory",
    "personal inventory management",
  ],
  authors: [{ name: "OpenInvento" }],
  creator: "OpenInvento",
  openGraph: {
    type: "website",
    url: "/",
    siteName: "OpenInvento",
    title: "OpenInvento | Self-Hosted Inventory Management",
    description:
      "Self-hosted inventory management you can run on your own server. Organize items, scan codes, and share inventories.",
  },
  twitter: {
    card: "summary",
    title: "OpenInvento | Self-Hosted Inventory Management",
    description:
      "Self-hosted inventory management you can run on your own server. Organize items, scan codes, and share inventories.",
  },
  robots: { index: true, follow: true },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "OpenInvento",
  alternateName: "OpenInvento Inventory Manager",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Self-hosted",
  description:
    "Self-hosted inventory management for organizing items, tracking supplies and equipment, scanning QR codes and barcodes, and sharing inventories.",
  url: "https://openinvento.github.io/landingpage/",
  codeRepository: "https://github.com/openinvento/openinvento",
  softwareHelp: "https://openinvento.github.io/docs/docs/intro",
};

export const viewport: Viewport = {
    initialScale: 1,
    width: 'device-width'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className="antialiased"
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        {children}
      </body>
    </html>
  );
}
