import "../globals.css";
import ArticleSidebar from "@/app/components/ArticleSidebar";
import Header from "@/app/components/Header";
import PortableTextContent from "@/app/components/PortableTextContent";
import WelcomeCard from "@/app/components/WelcomeCard";
import { sanityFetch, SanityLive } from "@/sanity/lib/live";
import {
  sidebarArticleQuery,
  welcomeCardQuery,
  type Article,
  type WelcomeCardData,
} from "@/sanity/lib/queries";

export default async function SiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [{ data: welcomeCard }, { data: sidebarArticle }] = await Promise.all([
    sanityFetch({ query: welcomeCardQuery }) as Promise<{ data: WelcomeCardData }>,
    sanityFetch({ query: sidebarArticleQuery }) as Promise<{ data: Article | null }>,
  ]);

  // The sidebar is a compact index: lists and subheadings, no running text or images
  const sidebarBody = (sidebarArticle?.body ?? []).filter(
    (block) => block._type === "block" && (block.listItem || block.style === "h3")
  );

  return (
    <div className="main-wrapper">
      <div className="main-container">
        <Header
          welcomeCard={<WelcomeCard card={welcomeCard} />}
          sidebar={
            sidebarArticle?.title && sidebarBody.length > 0 ? (
              <ArticleSidebar title={sidebarArticle.title}>
                <PortableTextContent value={sidebarBody} />
              </ArticleSidebar>
            ) : null
          }
        />
        {children}
      </div>
      <SanityLive />
    </div>
  );
}
