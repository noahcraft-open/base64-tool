import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

export const metadata: Metadata = {
  title: "Base64 Encoder & Decoder - Free Online Tool | DevToolBox",
  description:
    "Free online Base64 encoder and decoder. Convert text to Base64, decode Base64 to text, encode files to Base64, and preview Base64 images. Fast, secure, and works offline.",
  keywords: [
    "base64 encode",
    "base64 decode",
    "base64 converter",
    "base64 encoder",
    "base64 decoder",
    "text to base64",
    "base64 to text",
    "file to base64",
    "image to base64",
    "base64 online tool",
    "url safe base64",
  ],
  authors: [{ name: "DevToolBox" }],
  openGraph: {
    title: "Base64 Encoder & Decoder - Free Online Tool | DevToolBox",
    description:
      "Free online Base64 encoder and decoder. Convert text to Base64, decode Base64 to text, and convert files to Base64.",
    type: "website",
    locale: "en_US",
    siteName: "DevToolBox",
  },
  twitter: {
    card: "summary_large_image",
    title: "Base64 Encoder & Decoder - Free Online Tool",
    description:
      "Free online Base64 encoder and decoder. Convert text, files, and images to Base64 instantly.",
  },
  verification: {
    google: 'bLrgi5ATeT4JPaaOD2GpJcB_Z8oeSJJ68KWczPUx1B4',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Base64 Encoder & Decoder",
    description:
      "Free online Base64 encoder and decoder tool. Convert text to Base64, decode Base64 to text, encode files to Base64 string.",
    url: "https://devtoolbox.app/base64",
    applicationCategory: "DeveloperApplication",
    operatingSystem: "Any",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    featureList: [
      "Text to Base64 encoding",
      "Base64 to text decoding",
      "File to Base64 conversion",
      "Image preview from Base64",
      "URL-safe Base64 encoding",
      "Copy and download results",
    ],
  };

  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <meta name="google-adsense-account" content="ca-pub-5465424458531466" />
      </head>
      <Script
        async
        src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5465424458531466"
        crossOrigin="anonymous"
        strategy="afterInteractive"
      />
      <body className="min-h-screen flex flex-col">
        <header className="gradient-bg text-white py-4 px-6">
          <div className="max-w-6xl mx-auto flex items-center justify-between">
            <a href="/" className="text-2xl font-bold">
              DevToolBox
            </a>
            <nav className="hidden md:flex gap-6 text-sm">
              <a href="#encoder" className="hover:text-cyan-200 transition">
                Encoder
              </a>
              <a href="#file-converter" className="hover:text-cyan-200 transition">
                File Converter
              </a>
              <a href="#faq" className="hover:text-cyan-200 transition">
                FAQ
              </a>
            </nav>
          </div>
        </header>
        <main className="flex-1">{children}</main>
        <footer className="bg-slate-800 text-slate-300 py-8 px-6">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-3 gap-8">
              <div>
                <h3 className="text-white font-semibold mb-3">DevToolBox</h3>
                <p className="text-sm">
                  Free developer tools for everyday tasks. No signup required.
                </p>
              </div>
              <div>
                <h3 className="text-white font-semibold mb-3">More Tools</h3>
                <ul className="space-y-2 text-sm">
                  <li>
                    <a
                      href="https://policycraft-blond.vercel.app"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-cyan-400 transition"
                    >
                      Privacy Policy Generator
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://metatag-generator-flame.vercel.app"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-cyan-400 transition"
                    >
                      Meta Tag Generator
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://robotstxt-generator-ten.vercel.app"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-cyan-400 transition"
                    >
                      Robots.txt Generator
                    </a>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="text-white font-semibold mb-3">About</h3>
                <p className="text-sm">
                  All tools run entirely in your browser. Your data never leaves
                  your device.
                </p>
              </div>
            </div>
            <div className="border-t border-slate-700 mt-8 pt-6 text-center text-sm">
              <p>&copy; {new Date().getFullYear()} DevToolBox. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
