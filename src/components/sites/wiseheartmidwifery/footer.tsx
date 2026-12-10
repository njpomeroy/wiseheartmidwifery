import { Block, Fe } from "./fluid";
import { EmailLink, PhoneLink } from "./contact-links";
import { SocialLinks } from "./icons";

const CITIES =
  "Logan, Wellsville, Mendon, Hyrum, Paradise, Providence, Nibley, North Logan, Hyde Park, Richmond, Lewiston, Smithfield, Millville, River Heights, Petersboro, Tremonton, Brigham City, Willard, Perry, Honeyville, Corinne, Mantua, Portage, Garland, Fielding, Elwood, Thatcher, Garden City, Ogden, Eden, Farr West, Plain City, West Haven, Pleasant View, Riverdale, Hooper, Washington Terrace, Marriot-Slaterville, Preston, Franklin, Clifton, Dayton, Weston, Oxford, Malad City, Fish Haven, Saint Charles, and others…";

export function Footer() {
  return (
    <footer className="wh-footer">
      <section className="wh-section wh-section--small">
        <Fe mRows={19} dRows={10} gap={11}>
          <Block m="2/2/4/10" d="3/2/5/17" mz={8} dz={8} mv="center" className="wh-rte">
            <h2>Wise Heart Midwifery</h2>
          </Block>
          <Block m="4/2/7/10" d="5/2/8/10" mz={9} dz={9} className="wh-rte">
            <p>
              Made with <a href="https://squarespace.com">Squarespace</a>
            </p>
            <p className="wh-small wh-credits">
              Photo credits: Abi Cherry, Mikela McConkie, Delilah Mac, Amanda Mauch
            </p>
          </Block>
          <Block m="8/2/10/10" d="9/2/11/6" mz={10} dz={10}>
            <SocialLinks />
          </Block>
          <Block m="10/2/14/10" d="3/17/8/21" className="wh-rte">
            <h2 className="wh-h4">Serving—</h2>
            <p>Utah Counties: Cache, Box Elder, Rich, and Weber</p>
            <p>Idaho Counties: Franklin, Oneida, and Bear Lake</p>
          </Block>
          <Block m="15/2/19/10" d="3/21/7/26" mz={2} dz={2} className="wh-rte">
            <h2 className="wh-h4">Contact</h2>
            <p>
              <EmailLink />
              <br />
              Jeanette: <PhoneLink />
            </p>
          </Block>
        </Fe>
      </section>
      <section className="wh-section wh-section--small">
        <Fe mRows={11} dRows={3} gap={11}>
          <Block m="2/2/10/10" d="1/2/3/26" mv="center" dv="center" className="wh-rte">
            <p className="wh-small">Providing homebirth midwifery services for: {CITIES}</p>
          </Block>
          <Block m="10/2/12/10" d="1/21/4/26" mz={1} dz={1} mv="center" dv="center">
            <SocialLinks small />
          </Block>
        </Fe>
      </section>
    </footer>
  );
}
