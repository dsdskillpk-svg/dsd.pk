import type { Metadata } from "next";
import { organization } from "@/data/organization";
import "@fontsource-variable/inter";
import "@fontsource-variable/noto-sans-thai";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: `Innovation Showcase | ${organization.name}`, template: `%s | ${organization.name}` },
  description: organization.vision,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="th"><body>{children}</body></html>;
}
