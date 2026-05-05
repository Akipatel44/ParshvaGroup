import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";

export const metadata: Metadata = {
  title: "Parshva Group — Premium Rubber Products Manufacturer",
  description:
    "A factory with absolute high quality. Parshva manufactures rubber profiles, silicone gaskets, O-rings & mechanical gaskets to international standards.",
  openGraph: {
    title: "Parshva Group — Premium Rubber Products",
    description:
      "A factory with absolute high quality. Parshva manufactures rubber profiles, silicone gaskets, O-rings & mechanical gaskets to international standards.",
    type: "website",
    images: [
      {
        url: "https://storage.googleapis.com/gpt-engineer-file-uploads/jNmGaDhGGIWakp41DULOMMYtyOt1/social-images/social-1777378055408-1.webp",
        width: 1200,
        height: 630,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Parshva Group — Premium Rubber Products",
    description:
      "A factory with absolute high quality. Parshva manufactures rubber profiles, silicone gaskets, O-rings & mechanical gaskets to international standards.",
    images: [
      "https://storage.googleapis.com/gpt-engineer-file-uploads/jNmGaDhGGIWakp41DULOMMYtyOt1/social-images/social-1777378055408-1.webp",
    ],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#06141B",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="bg-background">
      <body className="flex min-h-screen flex-col bg-background text-foreground antialiased">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
