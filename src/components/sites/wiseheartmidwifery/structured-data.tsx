import { EMAIL } from "./contact-links";
import { SOCIAL_LINKS } from "./icons";

export const SITE_URL = "https://www.wiseheartmidwifery.com/";
export const SITE_DESCRIPTION =
  "Experience personalized, holistic homebirth midwifery care for pregnancy, birth, and postpartum in Utah and Idaho. Book a free consultation today.";

/* Counties from the site footer ("Serving—"). */
const COUNTIES = [
  "Cache County, UT",
  "Box Elder County, UT",
  "Rich County, UT",
  "Weber County, UT",
  "Franklin County, ID",
  "Oneida County, ID",
  "Bear Lake County, ID",
];

const WEBSITE = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Wise Heart Midwifery",
  url: SITE_URL,
  description: SITE_DESCRIPTION,
};

/*
 * No founder Person: the site publishes only a first name ("Jeanette").
 * No address: the site does not publish one.
 */
const BUSINESS = {
  "@context": "https://schema.org",
  "@type": "MedicalBusiness",
  name: "Wise Heart Midwifery",
  url: SITE_URL,
  description: SITE_DESCRIPTION,
  telephone: "+1-435-232-6678",
  email: EMAIL,
  areaServed: COUNTIES.map((name) => ({ "@type": "AdministrativeArea", name })),
  sameAs: [SOCIAL_LINKS.instagram, SOCIAL_LINKS.facebook],
};

function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

/* Sitewide structured data (the equivalent of Squarespace header Code Injection). */
export function StructuredData() {
  return (
    <>
      <JsonLd data={WEBSITE} />
      <JsonLd data={BUSINESS} />
    </>
  );
}
