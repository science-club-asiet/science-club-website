import type { Metadata } from "next";
import { Oswald, Inter, Playfair_Display } from "next/font/google";
import { SITE_URL } from "@/lib/constants";
import "./globals.css";

const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

// Accent font for the About-page manifesto. Loaded via next/font (self-hosted,
// preloaded, no layout shift) instead of a render-blocking CSS @import.
const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["700"],
  style: ["normal", "italic"],
});

const googleVerification = (
  process.env.GOOGLE_SITE_VERIFICATION ||
  process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
)?.trim();

const SITE_TITLE = "Science Club ASIET | Adi Shankara";
const SITE_DESCRIPTION =
  "Official website of Science Club ASIET at Adi Shankara Institute of Engineering and Technology, Kalady. Explore events, workshops, news, and student-led innovation projects.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: "Science Club ASIET",
  title: {
    default: SITE_TITLE,
    template: "%s | Science Club ASIET",
  },
  description: SITE_DESCRIPTION,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Science Club ASIET",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    locale: "en_IN",
  },
  twitter: {
    card: "summary",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  ...(googleVerification
    ? { verification: { google: googleVerification } }
    : {}),
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      name: "Science Club ASIET",
      alternateName: ["Science Club Adi Shankara", "ASIET Science Club"],
      url: SITE_URL,
    },
    {
      "@type": "Organization",
      name: "Science Club ASIET",
      url: SITE_URL,
      logo: `${SITE_URL}/icon`,
      parentOrganization: {
        "@type": "CollegeOrUniversity",
        name: "Adi Shankara Institute of Engineering and Technology",
        url: "https://www.adishankara.ac.in",
      },
    },
  ],
};

import { SiteChrome } from "@/components/SiteChrome";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${oswald.variable} ${inter.variable} ${playfair.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col font-sans overflow-x-hidden" suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  );
}
