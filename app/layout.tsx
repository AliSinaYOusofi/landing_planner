import type { Metadata } from "next";
import "./globals.css";

const siteUrl = "https://plottedapp.com";
const title = "Plotted – Plan your day. Actually finish it.";
const description =
  "A calm, minimal daily planner for iPhone. Lay out your day on a visual timeline, focus on one task at a time, and actually finish what you planned.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  keywords: [
    "daily planner",
    "iOS planner app",
    "time blocking",
    "productivity app",
    "focus timer",
    "task manager",
    "visual timeline",
    "iPhone app",
  ],
  authors: [{ name: "Ali Sina Yousofi" }],
  creator: "Ali Sina Yousofi",
  applicationName: "Plotted",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    title,
    description,
    siteName: "Plotted",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  appleWebApp: {
    title: "Plotted",
    statusBarStyle: "black-translucent",
    capable: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
