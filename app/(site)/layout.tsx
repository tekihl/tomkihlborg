import "../globals.css";
import Header from "@/app/components/Header";
import { SanityLive } from "@/sanity/lib/live";

export default function SiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="main-wrapper">
      <div className="main-container">
        <Header />
        {children}
      </div>
      <SanityLive />
    </div>
  );
}
