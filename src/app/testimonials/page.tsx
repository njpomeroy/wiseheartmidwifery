import type { Metadata } from "next";
import { CtaBanner } from "@/components/sites/wiseheartmidwifery/cta-banner";

export const metadata: Metadata = {
  title: { absolute: "Client Testimonials | Wise Heart Midwifery" },
  description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
  // Placeholder text: keep out of search results until real testimonials replace it.
  robots: { index: false, follow: true },
};

/* Placeholder testimonials (Lorem ipsum). Replace each one with a real client quote and permission to use it. */
const TESTIMONIALS = [
  {
    quote:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    name: "Lorem I.",
  },
  {
    quote:
      "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
    name: "Dolor S.",
  },
  {
    quote:
      "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.",
    name: "Amet C.",
  },
  {
    quote:
      "Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.",
    name: "Adipiscing E.",
  },
];

export default function TestimonialsPage() {
  return (
    <>
      <section className="wh-section wh-section--first">
        <div className="wh-page wh-rte">
          <h1>Client Testimonials</h1>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio praesent libero.</p>
          <div className="wh-testimonials">
            {TESTIMONIALS.map((t) => (
              <figure key={t.name} className="wh-testimonial">
                <blockquote>
                  <p>
                    <em>“{t.quote}”</em>
                  </p>
                </blockquote>
                <figcaption>— {t.name}</figcaption>
              </figure>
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
