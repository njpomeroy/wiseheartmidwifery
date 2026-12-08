import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";

/*
 * A small copy of the Squarespace "Fluid Engine" grid.
 * Mobile: 8 content columns between two gutter columns, rows of at least 24px.
 * Desktop (>= 768px): 24 content columns, rows of at least 2.15% of the container width.
 * Grid areas use the same numbers as the source CSS (see docs/research/wiseheartmidwifery/fe-layout.json).
 */

type CSSVars = CSSProperties & Record<`--${string}`, string | number>;

type Align = "start" | "center" | "end";

const flex: Record<Align, string> = {
  start: "flex-start",
  center: "center",
  end: "flex-end",
};

export function Fe({
  mRows,
  dRows,
  gap = 0,
  mGap,
  children,
}: {
  mRows: number;
  dRows: number;
  /** Row and column gap in px (the source uses the same gap on mobile and desktop). */
  gap?: number;
  /** Optional [rowGap, columnGap] when they differ. */
  mGap?: [number, number];
  children: ReactNode;
}) {
  const style: CSSVars = {
    "--m-rows": mRows,
    "--d-rows": dRows,
    "--rg": `${mGap ? mGap[0] : gap}px`,
    "--cg": `${mGap ? mGap[1] : gap}px`,
  };
  return (
    <div className="wh-fe" style={style}>
      {children}
    </div>
  );
}

export function Block({
  m,
  d,
  mz = 0,
  dz = 0,
  mv = "start",
  dv = "start",
  className,
  children,
}: {
  /** Mobile grid-area, for example "1/2/9/10". */
  m: string;
  /** Desktop grid-area. */
  d: string;
  mz?: number;
  dz?: number;
  /** Vertical alignment of the block content on mobile. */
  mv?: Align;
  /** Vertical alignment of the block content on desktop. */
  dv?: Align;
  className?: string;
  children: ReactNode;
}) {
  const style: CSSVars = {
    "--m-area": m,
    "--d-area": d,
    "--m-z": mz,
    "--d-z": dz,
    "--m-v": flex[mv],
    "--d-v": flex[dv],
  };
  return (
    <div className={cn("wh-block", className)} style={style}>
      {/* Inner wrapper keeps normal block flow, so text margins collapse like on the source. */}
      <div className="wh-block__inner">{children}</div>
    </div>
  );
}
