import { awards, certifications, education, profile, siteUrl, skillGroups } from "@/data/profile";

export const seoTitle = `${profile.name} | Software Engineer, Backend & AI/ML Developer`;
export const seoDescription =
  "Muhammad Abdullah Awan is a software engineer from Muzaffarabad, AJK, Pakistan, building secure backends and full-stack apps with Laravel, CodeIgniter 4, FastAPI, Django, React and Next.js, plus AI/ML features.";

export const seoKeywords = [
  "Muhammad Abdullah Awan",
  "Abdullah Awan",
  "Abdullah Awan software engineer",
  "software engineer Pakistan",
  "backend developer Pakistan",
  "backend engineer Azad Kashmir",
  "software engineer Muzaffarabad",
  "Laravel developer",
  "CodeIgniter 4 developer",
  "PHP developer",
  "FastAPI developer",
  "Django developer",
  "Next.js developer",
  "full-stack developer",
  "AI ML engineer",
  "NLP Roman Urdu transliteration",
  "UAJK software engineering",
  "portfolio",
];

/** schema.org structured data so search engines understand who this site is about. */
export function jsonLd() {
  const sameAs = [profile.contact.github, profile.contact.linkedin, profile.contact.x].filter(Boolean);
  const person = {
    "@type": "Person",
    "@id": `${siteUrl}/#person`,
    name: profile.name,
    alternateName: ["Abdullah Awan", "Abdullah"],
    url: `${siteUrl}/`,
    image: `${siteUrl}/og-image.png`,
    jobTitle: "Software Engineer",
    description: seoDescription,
    hasOccupation: { "@type": "Occupation", name: "Software Engineer", occupationLocation: { "@type": "Country", name: profile.country } },
    award: awards.map((a) => a.title),
    hasCredential: certifications.map((c) => ({ "@type": "EducationalOccupationalCredential", name: c.title, credentialCategory: "certificate", url: c.href })),
    knowsLanguage: ["Urdu", "English", "Hindko", "Arabic"],
    alumniOf: [{ "@type": "CollegeOrUniversity", name: education[0].school }],
    address: {
      "@type": "PostalAddress",
      addressLocality: profile.city,
      addressRegion: profile.region,
      addressCountry: profile.country,
    },
    knowsAbout: Array.from(new Set(skillGroups.flatMap((g) => g.items))),
    sameAs,
    ...(profile.contact.email ? { email: `mailto:${profile.contact.email}` } : {}),
  };
  return {
    "@context": "https://schema.org",
    "@graph": [
      person,
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: `${siteUrl}/`,
        name: `${profile.name} Portfolio`,
        inLanguage: "en",
        publisher: { "@id": `${siteUrl}/#person` },
      },
      {
        "@type": "ProfilePage",
        "@id": `${siteUrl}/#profilepage`,
        url: `${siteUrl}/`,
        name: seoTitle,
        description: seoDescription,
        inLanguage: "en",
        isPartOf: { "@id": `${siteUrl}/#website` },
        mainEntity: { "@id": `${siteUrl}/#person` },
        dateModified: new Date().toISOString().slice(0, 10),
      },
    ],
  };
}
