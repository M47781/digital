import React from 'react';
import type { Metadata } from 'next';
import './globals.css';
import Providers from '@/src/components/Providers';
import LayoutWrapper from '@/src/components/LayoutWrapper';

export const metadata: Metadata = {
  metadataBase: new URL("https://www.digitalagencey.com"), 

  title: {
    default: "Digital Agency — Web Development & UI/UX Design",
    template: "%s | Digital Agency",
  },

  description:
    "Digital agency in Algeria specializing in web development, UI/UX design, branding, and scalable digital platforms for modern businesses.",

  keywords: [
    "digital agency",
    "ui ux design",
    "web development",
    "digital agency Algeria",
    "web development Algeria",
    "UI UX design Algeria",
    "branding agency Algeria",
    "Next.js development",
    "digital solutions",
  ],

  authors: [{ name: "Digital Agency", url: "https://www.digitalagencey.com" }],
  creator: "Digital Agency",
  publisher: "Digital Agency",

  robots: {
    index: true,
    follow: true,
  },

  alternates: {
    canonical: "https://www.digitalagencey.com",
  },

  openGraph: {
    title: "Digital Agency",
    description:
      "We design and build modern websites, apps and digital platforms for growing businesses.",
    url: "https://www.digitalagencey.com",
    siteName: "Digital Agency",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "https://www.digitalagencey.com/og.jpg",
        width: 1200,
        height: 630,
        alt: "Digital Agency",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Digital Agency",
    description:
      "Modern web development, UI/UX and digital solutions for businesses.",
    images: ["https://www.digitalagencey.com/og.jpg"],
  },

  icons: {
    icon: "/favicon.png",
    shortcut: "/favicon.png",
    apple: "/apple-touch-icon.png",
  },

  other: {
    "geo.region": "DZ",
    "geo.placename": "Algeria",
  },
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="ar" suppressHydrationWarning>
            <body>
                <Providers>
                    <LayoutWrapper>
                        {children}
                    </LayoutWrapper>
                </Providers>
            </body>
        </html>
    );
}
