import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { SiteProvider } from "@/components/site-provider";

export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <SiteProvider>
      <Header />
      {children}
      <Footer />
    </SiteProvider>
  );
}