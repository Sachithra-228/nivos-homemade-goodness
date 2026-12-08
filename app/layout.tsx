import type { Metadata, Viewport } from "next";
import { Fredoka, Dancing_Script, Poppins } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/site";
import { Providers } from "@/components/ui/Providers";

const fredoka = Fredoka({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--font-fredoka", display: "swap" });
const dancing = Dancing_Script({ subsets: ["latin"], weight: ["600", "700"], variable: "--font-dancing", display: "swap" });
const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-poppins", display: "swap" });

const description =
  "Homemade Sri Lankan short eats, traditional sweets, desserts and cakes from Kaduwela. Chicken rolls, cutlets, kokis, puddings, brownies, cupcakes and 1 kg cakes. Order on WhatsApp – delivery within 5 km or pickup.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | Freshly Made with Love in Kaduwela`, template: `%s | ${site.shortName}` },
  description,
  keywords: ["NIVOs", "homemade", "Kaduwela", "short eats", "chicken roll", "kokis", "gnanakatha", "caramel pudding", "brownies", "cupcakes", "ribbon cake", "Sri Lanka bakery"],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_LK",
    url: "/",
    siteName: site.name,
    title: `${site.name} – Freshly Made with Love`,
    description,
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "NIVOs Homemade Goodness – rolls, brownies, cake cups and cakes" }],
  },
  twitter: { card: "summary_large_image", title: site.name, description, images: ["/og.jpg"] },
  icons: { icon: "/icon.svg" },
};

export const viewport: Viewport = {
  themeColor: "#4A2617",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${fredoka.variable} ${dancing.variable} ${poppins.variable}`}>
      <body className="paper antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
