import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ClientProviders } from "./ClientProviders";
import Script from "next/script";

// Load custom fonts
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Metadata for SEO and site configuration
export const metadata: Metadata = {
  title: "Venture Protect Management and Consultancy Inc.",
  description:
    "Venture Protect Management Consultancy Inc. delivers expert business consulting, compliance management, and operational support services tailored for regulated industries.",
  verification: {
    google: "googlec999c442e4cedd76", // ✅ Use your actual Google verification token here (from Search Console HTML tag method)
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta
          name="keywords"
          content="business consultancy, compliance management, operational support, strategic planning, regulated industries, Venture Protect, management consulting Philippines, business solutions, risk management, scalable operations"
        />
        <Script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-11H7Q93FCP"
        />
        <Script
          id="gtag-init"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-11H7Q93FCP', {
                page_path: window.location.pathname,
              });
            `,
          }}
        />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <ClientProviders>{children}</ClientProviders>
      </body>
    </html>
  );
}
