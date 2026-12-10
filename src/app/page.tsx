import Image from "next/image";
import Link from "next/link";
import { Accordion } from "@/components/sites/wiseheartmidwifery/accordion";
import { ContactForm } from "@/components/sites/wiseheartmidwifery/contact-form";
import { asset } from "@/components/sites/wiseheartmidwifery/asset";
import { Block, Fe } from "@/components/sites/wiseheartmidwifery/fluid";

const IMG = asset("/sites/wiseheartmidwifery/images");

const CARDS = [
  {
    img: `${IMG}/home-prenatal.webp`,
    alt: "Personalized prenatal care - Logan midwife",
    title: "Prenatal",
    q: "During pregnancy...",
    a: "Hour-long visits allow us to provide excellent prenatal care, get to know each other, thoroughly discuss your options and concerns, and together make a plan for your birth that is just right for you.",
    areas: {
      img: ["1/2/12/10", "1/2/12/10"],
      title: ["12/2/14/10", "12/2/14/10"],
      acc: ["14/2/17/10", "14/2/16/10"],
    },
  },
  {
    img: `${IMG}/home-labor.webp`,
    alt: "Continuous support through labor and birth - Logan midwife",
    title: "Labor & Birth",
    q: "When labor begins...",
    a: "We are available when you need our guidance and support, from the first “maybe this is it” phone call, to tucking you and your little one into bed at the end of it all.",
    areas: {
      img: ["17/2/28/10", "1/10/12/18"],
      title: ["28/2/30/10", "12/10/14/18"],
      acc: ["30/2/33/10", "14/10/16/18"],
    },
  },
  {
    img: `${IMG}/newborn-exam.webp`,
    alt: "Comprehensive newborn and postpartum care - Logan midwife",
    title: "Postpartum",
    q: "After baby is born...",
    a: "We provide in-home visits for the first week, regularly checking in on your recovery and baby’s adjustment to life earthside, then additional visits until six weeks postpartum.",
    areas: {
      img: ["33/2/44/10", "1/18/12/26"],
      title: ["44/2/46/10", "12/18/14/26"],
      acc: ["46/2/49/10", "14/18/16/26"],
    },
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero: inset background image */}
      <section className="wh-hero" aria-label="Wise Heart Midwifery">
        <div className="wh-hero__image">
          <Image
            src={`${IMG}/hero-logo-drawing.webp`}
            alt="Wise Heart Midwifery logo over a drawing of a mother and newborn"
            fill
            priority
            sizes="92vw"
          />
        </div>
      </section>

      {/* Tagline */}
      <section className="wh-section wh-pad-tagline">
        <Fe mRows={12} dRows={10} mGap={[4, 10]}>
          <Block m="1/2/9/10" d="1/3/7/26" className="wh-rte">
            <h1 className="wh-center">
              <em>Personalized, Holistic, Comprehensive Care for the Childbearing Cycle</em>
            </h1>
          </Block>
          <Block m="10/2/13/10" d="9/3/11/26" mz={1} dz={1} className="wh-rte">
            <h2 className="wh-h3 wh-center wh-tagline">
              {"Homebirth    ~    Waterbirth    ~   VBAC    ~   Herbal Education"}
            </h2>
          </Block>
        </Fe>
        {/* Phones hide the header button (below 960px), so show a booking button on the first screen. */}
        <div className="wh-mobile-cta">
          <Link href="/contact" className="wh-btn">
            Book a free consultation
          </Link>
        </div>
      </section>

      {/* Pregnancy & Birth */}
      <section className="wh-section">
        <Fe mRows={42} dRows={25}>
          <Block m="1/2/16/10" d="1/1/26/14" mz={1} dz={1} mv="center" dv="center" className="wh-block--image wh-block--contain">
            <Image
              src={`${IMG}/home-pregnancy-birth.webp`}
              alt="Continuous labor support at home - Logan midwife"
              fill
              sizes="(min-width: 768px) 50vw, 88vw"
            />
          </Block>
          <Block m="16/2/20/10" d="5/16/8/26" mz={2} dz={2} className="wh-rte">
            <h2 className="wh-h1">
              <em>Pregnancy &amp; Birth</em>
            </h2>
          </Block>
          <Block m="20/2/40/9" d="9/16/19/26" mz={3} dz={3} className="wh-rte">
            <p className="wh-justify">
              <em>
                …are uniquely powerful and receptive times in our lives. The care and support that we receive
                during our childbearing cycle can profoundly affect the way we grow into the role of Mother.
                During this period we may determine our relationship to our inner voice and intuition, the ways
                that we will gain and apply new knowledge (especially regarding our health and the health of our
                children), and our vital role as autonomous decision-makers for ourselves and families.
              </em>
            </p>
            <p className="wh-justify">
              <em>
                My life as a young mother was blessed by wise midwives and other care providers who continually
                returned my power to me and gave me the confidence I needed to take on the always-challenging work
                of raising a family. As your midwife, I strive to carry on that legacy and support you as you
                discover and strengthen your own heart’s wisdom!
              </em>
            </p>
          </Block>
          <Block m="40/2/43/10" d="20/16/23/26" mz={4} dz={4} mv="center" dv="center">
            <div className="wh-btn-row wh-btn-row--right">
              <Link href="/about" className="wh-btn">
                Meet your midwife
              </Link>
            </div>
          </Block>
        </Fe>
      </section>

      {/* Prenatal / Labor & Birth / Postpartum */}
      <section className="wh-section wh-section--medium wh-pad-cards">
        <Fe mRows={48} dRows={15} gap={11}>
          {CARDS.map((card, i) => (
            <CardBlocks key={card.title} card={card} z={i * 3} />
          ))}
        </Fe>
      </section>

      {/* Contact */}
      <section className="wh-section">
        <Fe mRows={21} dRows={17} gap={11}>
          <Block m="3/2/8/10" d="4/2/8/10" className="wh-rte">
            <h2 className="wh-h1">Contact Us</h2>
            <p>
              Interested in learning more about homebirth and the services that we provide? Consults are always
              free!
            </p>
          </Block>
          <Block m="8/2/21/10" d="4/14/16/26" mz={6} dz={6}>
            <ContactForm />
          </Block>
        </Fe>
      </section>
    </>
  );
}

function CardBlocks({ card, z }: { card: (typeof CARDS)[number]; z: number }) {
  return (
    <>
      <Block
        m={card.areas.img[0]}
        d={card.areas.img[1]}
        mz={z}
        dz={z}
        mv="center"
        dv="center"
        className="wh-block--image wh-block--rounded"
      >
        <Image src={card.img} alt={card.alt} fill sizes="(min-width: 768px) 31vw, 88vw" />
      </Block>
      <Block
        m={card.areas.title[0]}
        d={card.areas.title[1]}
        mz={z + 1}
        dz={z + 1}
        mv="center"
        dv="center"
        className="wh-rte"
      >
        <h3 className="wh-center">{card.title}</h3>
      </Block>
      <Block m={card.areas.acc[0]} d={card.areas.acc[1]} mz={z + 2} dz={z + 2}>
        <Accordion title={card.q}>{card.a}</Accordion>
      </Block>
    </>
  );
}
