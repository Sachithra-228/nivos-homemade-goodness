import type { ReactNode } from "react";
import { Sparks } from "./icons";

/** Berry ribbon banner used for chapter titles (like the NIVOs posts). */
export function Ribbon({ children, icon, className = "" }: { children: ReactNode; icon?: ReactNode; className?: string }) {
  return (
    <span className={`relative inline-flex items-center ${className}`}>
      <span aria-hidden="true" className="absolute -left-4 top-2 h-full w-8 bg-berry-dark [clip-path:polygon(0_0,100%_0,100%_100%,0_100%,35%_50%)]" />
      <span aria-hidden="true" className="absolute -right-4 top-2 h-full w-8 bg-berry-dark [clip-path:polygon(0_0,100%_0,65%_50%,100%_100%,0_100%)]" />
      <span className="relative inline-flex items-center gap-3 rounded-md bg-berry px-6 py-2.5 text-white shadow-soft">
        {icon && <span className="size-7 shrink-0 text-blush">{icon}</span>}
        <span className="font-display text-2xl font-semibold tracking-wide sm:text-3xl">{children}</span>
      </span>
    </span>
  );
}

export function ChapterHeading({
  chapter,
  title,
  icon,
  tagline,
  light = false,
  titleId,
}: {
  titleId?: string;
  chapter?: string;
  title: string;
  icon?: ReactNode;
  tagline?: string;
  light?: boolean;
}) {
  return (
    <header className="mb-10 flex flex-col items-center text-center sm:mb-14" data-heading>
      {chapter && (
        <p data-heading-eyebrow className={`font-script text-2xl font-bold sm:text-3xl ${light ? "text-blush" : "text-choc-soft"}`}>
          {chapter}
        </p>
      )}
      <div data-heading-ribbon className="mt-2">
        <Ribbon icon={icon}>
          <h2 id={titleId}>{title}</h2>
        </Ribbon>
      </div>
      {tagline && (
        <p data-heading-tagline className={`mt-5 flex items-center gap-2 text-base sm:text-lg ${light ? "text-cream/90" : "text-choc-soft"}`}>
          <Sparks className="w-6 -scale-x-100 text-berry" />
          {tagline}
          <Sparks className="w-6 text-berry" />
        </p>
      )}
    </header>
  );
}
