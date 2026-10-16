import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import { CatalogueModalProvider } from "@/context/CatalogueModalContext";
import CatalogueRequestModal from "@/components/modals/CatalogueRequestModal";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Jyoti Umbrella | 3D Kinetic Storm Defense",
  description:
    "Next-generation aerodynamic umbrella engineering. 210T hydrophobic nano-weave, unbreakable flex-carbon ribs, and 3D kinetic deployment.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} antialiased`}
    >
      <body className={`${inter.className} font-sans min-h-screen flex flex-col bg-[#f8fafc] text-zinc-900 selection:bg-[#ed2690] selection:text-white`}>
        <CatalogueModalProvider>
          <SmoothScroll>{children}</SmoothScroll>
          <CatalogueRequestModal />
        </CatalogueModalProvider>
      </body>
    </html>
  );
}
