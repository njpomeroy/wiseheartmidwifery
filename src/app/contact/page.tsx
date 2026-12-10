import type { Metadata } from "next";
import Image from "next/image";
import { asset } from "@/components/sites/wiseheartmidwifery/asset";
import { EmailLink, PhoneLink } from "@/components/sites/wiseheartmidwifery/contact-links";
import { ContactForm } from "@/components/sites/wiseheartmidwifery/contact-form";
import { Block, Fe } from "@/components/sites/wiseheartmidwifery/fluid";

export const metadata: Metadata = {
  title: { absolute: "Contact: Logan, UT Homebirth Midwife | Wise Heart Midwifery" },
  description:
    "How to contact Wise Heart Midwifery for a free consultation.    Homebirth, waterbirth, VBAC, and personalized herbal education with a Logan, UT midwife.",
};

export default function ContactPage() {
  return (
    <section className="wh-section wh-section--first">
      <Fe mRows={37} dRows={23} gap={11}>
        <Block m="3/2/5/10" d="2/2/5/14" mz={1} dz={1} dv="center" className="wh-rte">
          <h1>Contact Us</h1>
        </Block>
        <Block m="5/2/10/10" d="5/2/9/12" mz={4} dz={4} className="wh-rte">
          <p>
            Interested in learning more about homebirth and the services that we provide? Consults are always free!
          </p>
          <p>
            <EmailLink />
            <br />
            <br />
            Jeanette <PhoneLink />
          </p>
        </Block>
        <Block m="10/2/23/10" d="10/2/22/12" mz={2} dz={2} dv="end">
          <ContactForm submitLabel="SEND" />
        </Block>
        <Block m="23/2/37/10" d="2/15/22/26" mv="center" dv="center" className="wh-block--image wh-block--contain">
          <Image
            src={asset("/sites/wiseheartmidwifery/images/logo-white.webp")}
            alt="Wise Heart Midwifery logo - Logan midwife"
            fill
            sizes="(min-width: 768px) 42vw, 88vw"
          />
        </Block>
      </Fe>
    </section>
  );
}
