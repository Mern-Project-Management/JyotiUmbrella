import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Bricolage_Grotesque } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import { CatalogueModalProvider } from "@/context/CatalogueModalContext";
import CatalogueRequestModal from "@/components/modals/CatalogueRequestModal";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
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
      className={`${jakarta.variable} ${bricolage.variable} antialiased`}
    >
      <body className={`${jakarta.className} font-sans min-h-screen flex flex-col bg-[#f8fafc] text-zinc-900 selection:bg-[#ed2690] selection:text-white`}>
        <CatalogueModalProvider>
          <SmoothScroll>{children}</SmoothScroll>
          <CatalogueRequestModal />
        </CatalogueModalProvider>
      </body>
    </html>
  );
}
