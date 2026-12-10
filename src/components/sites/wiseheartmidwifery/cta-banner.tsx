import Image from "next/image";
import Link from "next/link";
import { asset } from "./asset";
import { Block, Fe } from "./fluid";

/* Full-width mountain photo with a dark overlay, a white heading and one button (About and Services pages). */
export function CtaBanner({
  heading,
  button,
  href,
  mRows,
  dRows,
  headingArea,
  buttonArea,
}: {
  heading: string;
  button: string;
  href: string;
  mRows: number;
  dRows: number;
  headingArea: { m: string; d: string };
  buttonArea: { m: string; d: string };
}) {
  return (
    <section className="wh-section">
      <div className="wh-section__bg">
        <Image src={asset("/sites/wiseheartmidwifery/images/mountains.webp")} alt="" fill sizes="100vw" />
        <div className="wh-section__overlay" />
      </div>
      <Fe mRows={mRows} dRows={dRows} gap={11}>
        <Block m={headingArea.m} d={headingArea.d} mz={1} dz={1} dv="center" className="wh-rte">
          <h2 className="wh-h1 wh-center wh-white">{heading}</h2>
        </Block>
        <Block m={buttonArea.m} d={buttonArea.d} mz={2} dz={2} mv="center" dv="center" className="wh-block--fill">
          <Link href={href} className="wh-btn wh-btn--stretch">
            {button}
          </Link>
        </Block>
      </Fe>
    </section>
  );
}
