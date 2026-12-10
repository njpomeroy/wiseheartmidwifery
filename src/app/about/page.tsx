import type { Metadata } from "next";
import Image from "next/image";
import { asset } from "@/components/sites/wiseheartmidwifery/asset";
import { CtaBanner } from "@/components/sites/wiseheartmidwifery/cta-banner";
import { Block, Fe } from "@/components/sites/wiseheartmidwifery/fluid";

export const metadata: Metadata = {
  title: { absolute: "About: Logan, UT Homebirth Midwife | Wise Heart Midwifery" },
  description:
    "About the midwife and our philosophy of care at Wise Heart Midwifery.  Homebirth, waterbirth, VBAC, and personalized herbal education with a Logan, UT midwife.",
};

export default function AboutPage() {
  return (
    <>
      <section className="wh-section wh-section--first">
        <Fe mRows={28} dRows={23} gap={11}>
          <Block m="3/2/5/10" d="2/2/5/14" mz={2} dz={2} dv="center" className="wh-rte">
            <h1>About</h1>
          </Block>
          <Block m="5/2/13/10" d="5/2/18/13" mz={3} dz={3} className="wh-rte">
            {/* Placeholder: replace with the midwife's full name and credentials. */}
            <h2 className="wh-h4">[Midwife full name], [Credentials]</h2>
            <p className="wh-justify">
              I am the daughter of a natural childbirth instructor and the big sister to two homebirthed
              siblings.{"  "}Growing up, I knew that birth was one of the most momentous things that could happen
              in life and I was excited to be able to start my own family when I was older.{"  "}When those babies
              were born I came to realize how important it was to find providers who shared my vision and
              philosophy, that whether there were harmony or disjunction there, this had real consequences in the
              outcomes of my births.{"  "}I was blessed to work with several midwives who not only shared my
              vision and provided me with excellent education and resources, but who also strongly encouraged me to
              listen to and trust my inner voice in making decisions for my care.{"  "}This foundation of
              empowerment, autonomy, and trust blessed me not only during my births, but in countless ways along my
              motherhood journey.
            </p>
            <p className="wh-justify">
              Following the birth of my youngest, I completed my education as a Master Herbalist and then
              officially began my training in midwifery.{"  "}This has been a life-changing journey.{"  "}
              During{"  "}these years of attending births I have been able to get to know, witness and support
              incredible people as they step with conviction, wisdom, good humor, and joy into the roles of Mother
              and Father.{"  "}I continue to learn from and be inspired by women who intuitively navigate the
              wild and beautiful design of physiological childbirth.{"  "}I am always grateful for the privilege
              to stand on the sacred ground where new families are born and to enable birth on your terms.
            </p>
          </Block>
          <Block m="14/2/28/10" d="2/15/22/26" mz={1} dz={1} mv="center" dv="center" className="wh-block--image">
            <Image
              src={asset("/sites/wiseheartmidwifery/images/about-labor-support.webp")}
              alt="Labor support during homebirth - Logan midwife"
              fill
              priority
              sizes="(min-width: 768px) 42vw, 88vw"
            />
          </Block>
        </Fe>
      </section>
      <CtaBanner
        heading="Get Started"
        button="View services"
        href="/services"
        mRows={17}
        dRows={14}
        headingArea={{ m: "7/2/9/10", d: "5/2/8/26" }}
        buttonArea={{ m: "9/2/11/10", d: "8/11/10/17" }}
      />
    </>
  );
}
