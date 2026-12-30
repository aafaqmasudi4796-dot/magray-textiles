import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "./globals.css";
import WhatsAppBar from "./Components/WhatsAppBar";
import { ThemeProvider } from "./Components/ThemeProvider";
import { BUSINESS_CONTACT } from "./lib/catalog";
import {
  GA_MEASUREMENT_ID,
  GOOGLE_SITE_VERIFICATION,
  SITE_URL,
  absoluteUrl,
} from "./lib/siteConfig";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Magray Textiles | International Heritage Fabrics & Kashmiri Craft",
    template: "%s",
  },
  description:
    "Discover 18 curated natural, luxury, sheer, and tailored fabrics from Srinagar, Kashmir. Available in Suits, Thaan rolls, and All Over cuts for retail and bulk quotations.",
  alternates: {
    canonical: absoluteUrl("/"),
  },
  openGraph: {
    type: "website",
    siteName: "Magray Textiles",
    title: "Magray Textiles | International Heritage Fabrics & Kashmiri Craft",
    description:
      "18 curated textiles from Srinagar, Kashmir — available in Suits, Thaan rolls, and All Over cuts upon quotation.",
    url: absoluteUrl("/"),
    images: [
      {
        url: absoluteUrl("/images/about-hero.webp"),
        width: 1920,
        height: 1080,
        alt: "Magray Textiles heritage showcase in Srinagar, Kashmir",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Magray Textiles | International Heritage Fabrics",
    description:
      "18 curated natural, sheer, tailored, and festive textiles from Srinagar, Kashmir.",
    images: [absoluteUrl("/images/about-hero.webp")],
  },
  ...(GOOGLE_SITE_VERIFICATION
    ? { verification: { google: GOOGLE_SITE_VERIFICATION } }
    : {}),
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem('magray-theme');
    var theme = (saved === 'light' || saved === 'dark') ? saved : 'light';
    var root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      root.style.colorScheme = 'dark';
    } else {
      root.classList.remove('dark');
      root.style.colorScheme = 'light';
    }
  } catch (e) {}
})();
`;

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: BUSINESS_CONTACT.brand,
  url: SITE_URL,
  logo: absoluteUrl("/images/logo.jpg"),
  email: BUSINESS_CONTACT.email,
  telephone: `+${BUSINESS_CONTACT.phoneRaw}`,
  address: [
    {
      "@type": "PostalAddress",
      streetAddress: "11, Barbar Shah, Satu Payeen, Near Saboor Shrine",
      addressLocality: "Srinagar",
      addressRegion: "Jammu and Kashmir",
      postalCode: "190001",
      addressCountry: "IN",
    },
    {
      "@type": "PostalAddress",
      streetAddress: "Molvi Chowk Doorch Wani, Lolab",
      addressLocality: "Kupwara",
      addressRegion: "Jammu and Kashmir",
      postalCode: "193223",
      addressCountry: "IN",
    },
  ],
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: `+${BUSINESS_CONTACT.phoneRaw}`,
      email: BUSINESS_CONTACT.email,
      contactType: "sales",
      areaServed: "IN",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="h-full antialiased scroll-smooth overflow-x-clip"
      suppressHydrationWarning
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col font-sans bg-[#FAF7F2] text-[#1C1917] dark:bg-[#110E0D] dark:text-[#F5EFE6] relative overflow-x-clip transition-colors duration-300">
        {GA_MEASUREMENT_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_MEASUREMENT_ID)}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${GA_MEASUREMENT_ID}');`}
            </Script>
          </>
        )}
        <ThemeProvider>
          {children}
          <WhatsAppBar />
        </ThemeProvider>
      </body>
    </html>
  );
}
