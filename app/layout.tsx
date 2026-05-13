import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Deepak Kaushik | Senior Data Analyst & AI Engineer",
  description:
    "Senior Data Analyst specializing in AI Automation, Machine Learning, Forecasting, Optimization, and Analytics Engineering. 7+ years of experience across Logistics, Retail, Telecom & Marketing Analytics.",
  keywords: [
    "Data Analyst",
    "AI Engineer",
    "Machine Learning",
    "Power BI",
    "Microsoft Fabric",
    "Python",
    "SQL",
    "Deepak Kaushik",
  ],
  authors: [{ name: "Deepak Kaushik" }],
  openGraph: {
    title: "Deepak Kaushik | Senior Data Analyst & AI Engineer",
    description:
      "Transforming Data Into Intelligent Business Systems. 7+ years of analytics & AI expertise.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} dark`}>
      <body className="bg-[#030712] text-slate-100 antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
