/*
 * Prefix a file in `public/` with the site base path.
 * Next.js adds the base path to links, but not to plain image `src` strings or metadata icons.
 */
export function asset(path: string): string {
  return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;
}
