export const EMAIL = "wiseheartmidwifery@gmail.com";
export const PHONE_DISPLAY = "(435) 232-6678";
export const PHONE_TEL = "+14352326678";

/* Tappable email and phone links (mailto: and tel:). */
export function EmailLink() {
  return <a href={`mailto:${EMAIL}`}>{EMAIL}</a>;
}

export function PhoneLink() {
  return <a href={`tel:${PHONE_TEL}`}>{PHONE_DISPLAY}</a>;
}
