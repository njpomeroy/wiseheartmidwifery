import type { Metadata } from "next";
import { Accordion } from "@/components/sites/wiseheartmidwifery/accordion";
import { CtaBanner } from "@/components/sites/wiseheartmidwifery/cta-banner";

export const metadata: Metadata = {
  title: { absolute: "Expanded Services & FAQ | Wise Heart Midwifery" },
  description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
  // Placeholder text: keep out of search results until real content replaces it.
  robots: { index: false, follow: true },
};

/* Placeholder content (Lorem ipsum). Replace with the practice's own service details and answers. */
const SERVICES = [
  {
    title: "Lorem ipsum dolor",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.",
  },
  {
    title: "Consectetur adipiscing",
    text: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt.",
  },
  {
    title: "Sed do eiusmod",
    text: "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto.",
  },
];

const FAQS = [
  {
    q: "Lorem ipsum dolor sit amet?",
    a: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  {
    q: "Consectetur adipiscing elit?",
    a: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
  },
  {
    q: "Sed do eiusmod tempor incididunt?",
    a: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
  },
  {
    q: "Ut labore et dolore magna aliqua?",
    a: "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
  },
  {
    q: "Quis nostrud exercitation ullamco?",
    a: "Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores.",
  },
];

export default function ServicesFaqPage() {
  return (
    <>
      <section className="wh-section wh-section--first">
        <div className="wh-page wh-rte">
          <h1>Expanded Services &amp; FAQ</h1>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio praesent libero.</p>

          <h2>Expanded Services</h2>
          {SERVICES.map((s) => (
            <div key={s.title}>
              <h3 className="wh-h4">{s.title}</h3>
              <p className="wh-justify">{s.text}</p>
            </div>
          ))}

          <h2>Frequently Asked Questions</h2>
          <div className="wh-faq">
            {FAQS.map((f) => (
              <Accordion key={f.q} title={f.q}>
                {f.a}
              </Accordion>
            ))}
          </div>
        </div>
      </section>
      <CtaBanner
        heading="Book a free consultation"
        button="Book now"
        href="/contact"
        mRows={18}
        dRows={12}
        headingArea={{ m: "7/2/10/10", d: "5/2/8/26" }}
        buttonArea={{ m: "10/2/13/10", d: "8/11/10/17" }}
      />
    </>
  );
}
