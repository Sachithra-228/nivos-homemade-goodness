import { ChefHat, HeartIcon } from "./icons";

/**
 * Text/SVG placeholder for the NIVOs wordmark (chunky chocolate letters, heart in the "O",
 * chef's hat above, script "Homemade Goodness" below). Swap for /public/brand/logo.png when supplied.
 * Elements carry data-attrs so GSAP can animate them (hat drop, letter bounce, heart pulse).
 */
export function Logo({ size = "md", tagline = true, className = "" }: { size?: "sm" | "md" | "xl"; tagline?: boolean; className?: string }) {
  const text = size === "xl" ? "text-7xl sm:text-8xl md:text-9xl" : size === "md" ? "text-4xl" : "text-[1.7rem]";
  const hat = size === "xl" ? "w-16 sm:w-20 md:w-24 -mb-3 sm:-mb-4" : size === "md" ? "w-9 -mb-2" : "w-7 -mb-1.5";
  const sub = size === "xl" ? "text-2xl sm:text-3xl md:text-4xl" : size === "md" ? "text-base" : "text-[0.8rem]";
  const heart = size === "xl" ? "w-[0.32em]" : "w-[0.34em]";

  return (
    <span className={`inline-flex flex-col items-center leading-none text-choc select-none ${className}`} aria-label="NIVOs Homemade Goodness" role="img">
      <ChefHat data-logo-hat className={`${hat} text-choc relative z-10`} />
      <span className={`font-display font-bold tracking-tight ${text} flex items-end`} aria-hidden="true" style={{ textShadow: "0 3px 0 rgb(246 201 211 / .9)" }}>
        {["N", "I", "V"].map((l) => (
          <span key={l} data-logo-letter className="inline-block">
            {l}
          </span>
        ))}
        <span data-logo-letter className="relative inline-block">
          O
          <HeartIcon data-logo-heart className={`heartbeat absolute left-1/2 top-1/2 ${heart} -translate-x-1/2 -translate-y-[46%] text-berry`} />
        </span>
        <span data-logo-letter className="inline-block text-[0.62em] leading-[1.25]">
          s
        </span>
      </span>
      {tagline && (
        <span data-logo-tag className={`font-script font-bold text-choc-soft ${sub} -mt-0.5`} aria-hidden="true">
          Homemade Goodness
        </span>
      )}
    </span>
  );
}
