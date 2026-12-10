import type { Metadata } from "next";
import Image from "next/image";
import { CtaBanner } from "@/components/sites/wiseheartmidwifery/cta-banner";
import { asset } from "@/components/sites/wiseheartmidwifery/asset";
import { Block, Fe } from "@/components/sites/wiseheartmidwifery/fluid";

export const metadata: Metadata = {
  title: { absolute: "Logan, UT Homebirth Midwife Services | Wise Heart Midwifery" },
  description:
    "Services provided by Wise Heart Midwifery: prenatal care, labor support, homebirth, postpartum care, newborn care, placenta encapsulation, and personalized herbal education with a Logan, UT midwife.",
};

const IMG = asset("/sites/wiseheartmidwifery/images");

const SERVICES: { text: string; justify: boolean }[] = [
  {
    text: "Comprehensive care for pregnancy and postpartum.   Hour-long prenatal and postpartum visits allow us to thoroughly assess your health and baby’s growth and development, and to get to know you and learn how we can best support you in your specific needs and goals.",
    justify: true,
  },
  { text: "Support for families expecting twins, and for breech babies.", justify: true },
  {
    text: "Continuous labor support from active labor onset until you and your baby are stable and safely tucked into bed.",
    justify: false,
  },
  { text: "Newborn care from birth to six weeks.", justify: false },
  {
    text: "Personalized guidance in nutrition, including for those with allergies/sensitivities.",
    justify: true,
  },
  {
    text: "Instruction in the use of herbs, homeopathics, and other natural healing modalities, tailored to your specific needs.",
    justify: true,
  },
  { text: "Placenta encapsulation services available.", justify: true },
  { text: "Lactation support.", justify: true },
];

type Photo = { src: string; alt: string };

const ROWS: { mRows: number; mAreas: string[]; photos: Photo[] }[] = [
  {
    mRows: 40,
    mAreas: ["1/2/13/10", "15/2/27/10", "29/2/41/10"],
    photos: [
      { src: "services-auscultation.webp", alt: "Prenatal fetal auscultation - Logan midwife" },
      { src: "services-herbal-tincture.webp", alt: "Herbs for pregnancy and postpartum - Logan midwife" },
      { src: "services-cutting-cord.webp", alt: "Father cutting umbilical cord - Logan midwife" },
    ],
  },
  {
    mRows: 42,
    mAreas: ["3/2/15/10", "17/2/29/10", "31/2/43/10"],
    photos: [
      { src: "services-homeopathics.webp", alt: "Homeopathic medicine for prenatal and postpartum - Logan midwife" },
      { src: "services-prenatal-education.webp", alt: "Personalized prenatal education and care - Logan midwife" },
      { src: "services-red-raspberry-leaf.webp", alt: "Red raspberry leaf-an excellent pregnancy herb - Logan midwife" },
    ],
  },
  {
    mRows: 42,
    mAreas: ["3/2/15/10", "17/2/29/10", "31/2/43/10"],
    photos: [
      { src: "newborn-exam.webp", alt: "Newborn exam by your side - Logan midwife" },
      { src: "services-dried-herbs.webp", alt: "Personalized herbal education - Logan midwife" },
      { src: "services-weighing-baby.webp", alt: "Weighing baby after homebirth - Logan midwife" },
    ],
  },
];

const D_AREAS = ["1/2/15/10", "1/10/15/18", "1/18/15/26"];

export default function ServicesPage() {
  return (
    <>
      <section className="wh-section wh-section--first">
        <Fe mRows={13} dRows={17}>
          <Block m="3/2/5/10" d="5/2/8/14" mz={1} dz={1} dv="center" className="wh-rte">
            <h1>Our Services</h1>
          </Block>
          <Block m="5/2/13/10" d="3/14/17/26" mz={2} dz={2} className="wh-rte">
            <ul>
              {SERVICES.map((s) => (
                <li key={s.text}>
                  <p className={s.justify ? "wh-justify" : undefined}>{s.text}</p>
                </li>
              ))}
            </ul>
          </Block>
        </Fe>
      </section>
      {ROWS.map((row, r) => (
        <section className="wh-section" key={r}>
          <Fe mRows={row.mRows} dRows={14} gap={11}>
            {row.photos.map((p, i) => (
              <Block
                key={p.src}
                m={row.mAreas[i]}
                d={D_AREAS[i]}
                mz={9 + i}
                dz={9 + i}
                mv="center"
                dv="center"
                className="wh-block--image"
              >
                <Image src={`${IMG}/${p.src}`} alt={p.alt} fill sizes="(min-width: 768px) 31vw, 88vw" />
              </Block>
            ))}
          </Fe>
        </section>
      ))}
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
