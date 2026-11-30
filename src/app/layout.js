import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Providers from "@/providers/providers";
import { siteUrl } from "@/lib/seo";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "FreelanceHub | Freelance Services and Project Management",
    template: "%s | FreelanceHub",
  },
  description:
    "Discover freelance talent and services, organize project milestones, and keep client and freelancer work moving in one connected workspace.",
  applicationName: "FreelanceHub",
  category: "business",
  icons: {
    icon: [{ url: "/freelancehub-icon.svg", type: "image/svg+xml" }],
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "FreelanceHub",
    title: "FreelanceHub | Freelance Services and Project Management",
    description:
      "Discover freelance talent and services, organize project milestones, and keep client and freelancer work moving in one connected workspace.",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "FreelanceHub freelance work and project workspace",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "FreelanceHub | Freelance Services and Project Management",
    description:
      "Discover freelance talent and services, organize project milestones, and keep client and freelancer work moving in one connected workspace.",
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
