"use client";

import { useId, useState } from "react";

/* One-item accordion, as used under each card on the home page. */
export function Accordion({ title, children }: { title: string; children: string }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <ul className="wh-accordion">
      <li>
        <button
          type="button"
          id={`${id}-btn`}
          className="wh-accordion__button"
          aria-expanded={open}
          aria-controls={`${id}-panel`}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="wh-accordion__title">{title}</span>
          <span className="wh-accordion__icon" aria-hidden="true">
            <span />
            <span />
          </span>
        </button>
        <div
          id={`${id}-panel`}
          role="region"
          aria-labelledby={`${id}-btn`}
          className="wh-accordion__panel"
          data-open={open}
        >
          <div>
            <p>{children}</p>
          </div>
        </div>
      </li>
    </ul>
  );
}
