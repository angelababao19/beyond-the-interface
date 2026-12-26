import "./globals.css";
import Shell from "@/components/Shell";
import { site } from "@/data/site";

export const metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.owner} | ${site.name}`, template: `%s | ${site.name}` },
  description: `${site.tagline} Portfolio and Cebu Educational Tour journal of ${site.owner}, ${site.title}.`,
  openGraph: { title: `${site.owner} | ${site.name}`, description: site.tagline, type: "website", siteName: site.name },
};
export const viewport = { themeColor: "#080812" };
export default function RootLayout({ children }) {
  return <html lang="en"><body><Shell>{children}</Shell></body></html>;
}
