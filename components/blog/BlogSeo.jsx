import "./blog-seo.css";
// SEO structured data for a blog post: BlogPosting + BreadcrumbList (server component, no hooks).
// The site-wide Resort/LocalBusiness data already lives in app/layout.js; FAQ data comes from <FaqSchema />.
const ORIGIN = "https://touchwoodblissweddings.com";

export default function BlogSeo({ slug, headline, description, image, datePublished, dateModified, keywords = [], wordCount }) {
  const url = `${ORIGIN}/${slug}`;
  const article = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    headline,
    description,
    image: [`${ORIGIN}${image}`],
    datePublished,
    dateModified: dateModified || datePublished,
    inLanguage: "en-IN",
    keywords: keywords.join(", "),
    ...(wordCount ? { wordCount } : {}),
    author: { "@type": "Organization", name: "Touchwood Bliss Weddings", url: ORIGIN },
    publisher: {
      "@type": "Organization",
      name: "Touchwood Bliss Weddings",
      url: ORIGIN,
      logo: { "@type": "ImageObject", url: `${ORIGIN}/assets/img/footer-logo.png` },
    },
    about: { "@type": "Resort", name: "Touchwood Bliss", address: { "@type": "PostalAddress", addressLocality: "Igatpuri", addressRegion: "Maharashtra", addressCountry: "IN" } },
  };
  const crumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${ORIGIN}/` },
      { "@type": "ListItem", position: 2, name: "Blogs", item: `${ORIGIN}/blogs` },
      { "@type": "ListItem", position: 3, name: headline, item: url },
    ],
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(article) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbs) }} />
    </>
  );
}
