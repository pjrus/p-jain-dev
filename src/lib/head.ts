export function pageHead(title: string, description: string, path = "") {
  const url = "https://www.p-jain.dev" + path;
  const image = "https://www.p-jain.dev/images/paarangat-jain.webp";
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { property: "og:image", content: image },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: "Paarangat Jain",
          image,
          url,
          jobTitle: "Software Developer",
        }),
      },
    ],
  };
}
