const site = "https://www.p-jain.dev";
// JPEG, not WebP: some link previews (LinkedIn, iMessage) skip WebP images.
const image = site + "/images/paarangat-jain.jpg";

const person = {
  "@type": "Person",
  "@id": site + "/#person",
  name: "Paarangat Jain",
  url: site + "/",
  image,
  jobTitle: "Software Developer",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Melbourne",
    addressCountry: "AU",
  },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Monash University" },
  sameAs: [
    "https://github.com/pjrus",
    "https://www.linkedin.com/in/paarangat-jain-6aa1321ba/",
  ],
};

// path is "/" or ends with "/", matching the URL the static host serves.
export function pageHead(title: string, description: string, path = "/") {
  const url = site + path;
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:site_name", content: "Paarangat Jain" },
      { property: "og:locale", content: "en_AU" },
      { property: "og:type", content: "profile" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { property: "og:image", content: image },
      { property: "og:image:width", content: "300" },
      { property: "og:image:height", content: "300" },
      { property: "og:image:alt", content: "Portrait of Paarangat Jain" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            person,
            {
              "@type": path === "/" ? "WebPage" : "ProfilePage",
              "@id": url,
              url,
              name: title,
              description,
              mainEntity: { "@id": person["@id"] },
            },
          ],
        }),
      },
    ],
  };
}
