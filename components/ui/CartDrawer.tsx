"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useCart } from "@/store/cart";
import { calculateTotals, BULK_MIN_PIECES, BULK_PERCENT } from "@/lib/pricing";
import { formatLkr } from "@/lib/format";
import { checkoutSchema, type CheckoutInput } from "@/lib/checkout";
import { buildOrderMessage, waLink } from "@/lib/whatsapp";
import { site } from "@/lib/site";
import { HeartIcon, WhatsAppIcon } from "./icons";
import { setScrollLocked } from "./SmoothScroll";

type Errors = Partial<Record<keyof CheckoutInput, string>>;

function todayLocal() {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
}

const inputCls =
  "mt-1 w-full rounded-2xl border border-choc/20 bg-white px-4 py-3 text-base text-choc placeholder:text-choc-soft/60 focus:border-berry focus:outline-none focus:ring-2 focus:ring-berry/30";

export function CartDrawer() {
  const { lines, isOpen, close, setQty, remove, clear } = useCart();
  const reduce = useReducedMotion();
  const [step, setStep] = useState<"cart" | "checkout">("cart");
  const [form, setForm] = useState<CheckoutInput>({ name: "", fulfilment: "delivery", address: "", date: "", time: "", notes: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const totals = calculateTotals(lines);

  useEffect(() => {
    setScrollLocked(isOpen);
    if (!isOpen) return;
    const prev = document.activeElement as HTMLElement | null;
    setTimeout(() => closeRef.current?.focus(), 50);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "Tab" && panelRef.current) {
        const f = panelRef.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled]), input, textarea, select");
        const first = f[0];
        const last = f[f.length - 1];
        if (!first || !last) return;
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      setScrollLocked(false);
      prev?.focus();
    };
  }, [isOpen, close]);

  useEffect(() => {
    if (lines.length === 0) setStep("cart");
  }, [lines.length]);

  const update = <K extends keyof CheckoutInput>(k: K, v: CheckoutInput[K]) => {
    setForm((f) => ({ ...f, [k]: v }));
    setErrors((e) => ({ ...e, [k]: undefined }));
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = checkoutSchema.safeParse(form);
    if (!parsed.success) {
      const errs: Errors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof CheckoutInput;
        errs[key] ??= issue.message;
      }
      setErrors(errs);
      const firstKey = Object.keys(errs)[0];
      if (firstKey) document.getElementById(`co-${firstKey}`)?.focus();
      return;
    }
    const msg = buildOrderMessage(parsed.data, lines);
    window.open(waLink(msg), "_blank", "noopener,noreferrer");
    setSent(true);
  };

  const bulkProgress = Math.min(1, totals.pieceCount / BULK_MIN_PIECES);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[70]">
          <motion.div
            className="absolute inset-0 bg-choc/50 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            aria-hidden="true"
          />
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="cart-title"
            data-lenis-prevent
            className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-cream shadow-lift sm:rounded-l-[2rem]"
            initial={reduce ? { opacity: 0 } : { x: "100%" }}
            animate={reduce ? { opacity: 1 } : { x: 0 }}
            exit={reduce ? { opacity: 0 } : { x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 34 }}
          >
            <div className="flex items-center justify-between border-b border-choc/10 px-5 py-4">
              <h2 id="cart-title" className="font-display text-2xl font-bold text-choc">
                {step === "cart" ? "Your treats" : "Almost there!"}
              </h2>
              <button
                ref={closeRef}
                type="button"
                onClick={close}
                className="grid size-10 place-items-center rounded-full bg-blush/60 text-2xl leading-none text-choc hover:bg-blush"
                aria-label="Close cart"
              >
                ×
              </button>
            </div>

            <div className="flex-1 overflow-y-auto overscroll-contain px-5 py-4">
              {lines.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <HeartIcon className="heartbeat size-14 text-blush" />
                  <p className="mt-4 font-script text-3xl font-bold text-choc">Your box is empty</p>
                  <p className="mt-2 text-choc-soft">Add some homemade goodness to get started.</p>
                  <button type="button" onClick={close} className="mt-6 rounded-full bg-berry px-6 py-3 font-semibold text-white">
                    Browse the menu
                  </button>
                </div>
              ) : step === "cart" ? (
                <>
                  <ul className="space-y-3">
                    <AnimatePresence initial={false}>
                      {lines.map((l) => (
                        <motion.li
                          key={l.variantId}
                          layout={!reduce}
                          initial={{ opacity: 0, x: 30 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: 60, height: 0, marginTop: 0 }}
                          className="flex gap-3 rounded-2xl bg-white p-2.5 shadow-sm"
                        >
                          <div className="relative size-16 shrink-0 overflow-hidden rounded-xl bg-peach">
                            <Image src={l.image} alt="" fill sizes="64px" className="object-cover" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-start justify-between gap-2">
                              <p className="font-semibold leading-tight text-choc">
                                {l.name}
                                <span className="block text-xs font-normal text-choc-soft">
                                  {l.variantLabel} · {formatLkr(l.priceLkr)}
                                </span>
                              </p>
                              <button type="button" onClick={() => remove(l.variantId)} className="text-xs text-choc-soft underline-offset-2 hover:text-berry hover:underline" aria-label={`Remove ${l.name} (${l.variantLabel})`}>
                                Remove
                              </button>
                            </div>
                            <div className="mt-2 flex items-center justify-between">
                              <div className="flex items-center rounded-full border border-choc/15 bg-cream">
                                <button type="button" onClick={() => setQty(l.variantId, l.qty - 1)} className="grid size-8 place-items-center rounded-full text-lg font-bold text-choc hover:bg-blush" aria-label={`Decrease ${l.name} quantity`}>
                                  –
                                </button>
                                <input
                                  type="number"
                                  inputMode="numeric"
                                  min={0}
                                  value={l.qty}
                                  onChange={(e) => setQty(l.variantId, Number(e.target.value) || 0)}
                                  className="w-11 bg-transparent text-center font-semibold text-choc [appearance:textfield] focus:outline-none [&::-webkit-inner-spin-button]:appearance-none"
                                  aria-label={`${l.name} quantity`}
                                />
                                <button type="button" onClick={() => setQty(l.variantId, l.qty + 1)} className="grid size-8 place-items-center rounded-full text-lg font-bold text-choc hover:bg-blush" aria-label={`Increase ${l.name} quantity`}>
                                  +
                                </button>
                              </div>
                              <p className="font-display text-lg font-bold text-berry">{formatLkr(l.priceLkr * l.qty)}</p>
                            </div>
                          </div>
                        </motion.li>
                      ))}
                    </AnimatePresence>
                  </ul>

                  <div className="mt-5 rounded-2xl bg-peach p-4">
                    <p className="text-sm font-medium text-choc">
                      {totals.bulkEligible ? (
                        <>🎉 Bulk discount unlocked: {BULK_PERCENT}% off!</>
                      ) : (
                        <>
                          Add <strong>{totals.piecesToBulk}</strong> more piece{totals.piecesToBulk === 1 ? "" : "s"} for {BULK_PERCENT}% off
                        </>
                      )}
                    </p>
                    <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-white" role="progressbar" aria-valuemin={0} aria-valuemax={BULK_MIN_PIECES} aria-valuenow={Math.min(totals.pieceCount, BULK_MIN_PIECES)} aria-label="Pieces toward bulk discount">
                      <motion.div className="h-full rounded-full bg-berry" animate={{ width: `${bulkProgress * 100}%` }} transition={{ type: "spring", stiffness: 120, damping: 20 }} />
                    </div>
                    <p className="mt-1 text-xs text-choc-soft">
                      {totals.pieceCount} / {BULK_MIN_PIECES} pieces (puddings and 1 kg cakes count as 1)
                    </p>
                  </div>
                  <button type="button" onClick={clear} className="mt-3 text-xs text-choc-soft underline hover:text-berry">
                    Clear cart
                  </button>
                </>
              ) : sent ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <WhatsAppIcon className="size-14 text-whatsapp" />
                  <p className="mt-4 font-script text-3xl font-bold text-choc">Thank you!</p>
                  <p className="mt-2 text-choc-soft">
                    Your order opened in WhatsApp. Just press <strong>send</strong> and we&rsquo;ll confirm it with the delivery charge.
                  </p>
                  <div className="mt-6 flex flex-wrap justify-center gap-3">
                    <button type="button" onClick={() => setSent(false)} className="rounded-full border border-choc/20 px-5 py-2.5 font-semibold text-choc">
                      Back to order
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        clear();
                        setSent(false);
                        close();
                      }}
                      className="rounded-full bg-berry px-5 py-2.5 font-semibold text-white"
                    >
                      Done, clear cart
                    </button>
                  </div>
                </div>
              ) : (
                <form id="checkout-form" noValidate onSubmit={submit} className="space-y-4">
                  <div>
                    <label htmlFor="co-name" className="text-sm font-semibold text-choc">
                      Your name
                    </label>
                    <input id="co-name" autoComplete="name" className={inputCls} value={form.name} onChange={(e) => update("name", e.target.value)} aria-invalid={!!errors.name} aria-describedby={errors.name ? "err-name" : undefined} />
                    {errors.name && <p id="err-name" className="mt-1 text-sm text-berry">{errors.name}</p>}
                  </div>

                  <fieldset>
                    <legend className="text-sm font-semibold text-choc">Delivery or pickup</legend>
                    <div className="mt-1 grid grid-cols-2 gap-1 rounded-full bg-white p-1 ring-1 ring-choc/15">
                      {(["delivery", "pickup"] as const).map((opt) => (
                        <label key={opt} className={`relative cursor-pointer rounded-full py-2.5 text-center font-semibold capitalize transition ${form.fulfilment === opt ? "text-white" : "text-choc"}`}>
                          <input type="radio" name="fulfilment" value={opt} checked={form.fulfilment === opt} onChange={() => update("fulfilment", opt)} className="sr-only" />
                          {form.fulfilment === opt && <motion.span layoutId="fulfil-pill" className="absolute inset-0 -z-0 rounded-full bg-berry" transition={{ type: "spring", stiffness: 400, damping: 30 }} />}
                          <span className="relative">{opt === "delivery" ? "🚚 Delivery" : "🏠 Pickup"}</span>
                        </label>
                      ))}
                    </div>
                    <p className="mt-1 text-xs text-choc-soft">
                      {form.fulfilment === "delivery" ? `Within ${site.deliveryRadiusKm} km of Kaduwela. Charges vary by location.` : `Pickup from ${site.address.full}.`}
                    </p>
                  </fieldset>

                  {form.fulfilment === "delivery" && (
                    <div>
                      <label htmlFor="co-address" className="text-sm font-semibold text-choc">
                        Delivery address
                      </label>
                      <textarea id="co-address" rows={2} autoComplete="street-address" className={inputCls} value={form.address} onChange={(e) => update("address", e.target.value)} aria-invalid={!!errors.address} aria-describedby={errors.address ? "err-address" : undefined} />
                      {errors.address && <p id="err-address" className="mt-1 text-sm text-berry">{errors.address}</p>}
                    </div>
                  )}

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="co-date" className="text-sm font-semibold text-choc">
                        Date
                      </label>
                      <input id="co-date" type="date" min={todayLocal()} className={inputCls} value={form.date} onChange={(e) => update("date", e.target.value)} aria-invalid={!!errors.date} aria-describedby={errors.date ? "err-date" : undefined} />
                      {errors.date && <p id="err-date" className="mt-1 text-sm text-berry">{errors.date}</p>}
                    </div>
                    <div>
                      <label htmlFor="co-time" className="text-sm font-semibold text-choc">
                        Time
                      </label>
                      <input id="co-time" type="time" className={inputCls} value={form.time} onChange={(e) => update("time", e.target.value)} aria-invalid={!!errors.time} aria-describedby={errors.time ? "err-time" : undefined} />
                      {errors.time && <p id="err-time" className="mt-1 text-sm text-berry">{errors.time}</p>}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="co-notes" className="text-sm font-semibold text-choc">
                      Notes <span className="font-normal text-choc-soft">(optional)</span>
                    </label>
                    <textarea id="co-notes" rows={2} placeholder="Gift packing, a birthday message, allergies…" className={inputCls} value={form.notes} onChange={(e) => update("notes", e.target.value)} />
                  </div>
                </form>
              )}
            </div>

            {lines.length > 0 && !sent && (
              <div className="border-t border-choc/10 bg-white/70 px-5 pb-5 pt-4">
                <dl className="space-y-1 text-sm">
                  <div className="flex justify-between text-choc-soft">
                    <dt>Subtotal</dt>
                    <dd>{formatLkr(totals.subtotal)}</dd>
                  </div>
                  {totals.bulkEligible && (
                    <div className="flex justify-between font-medium text-leaf">
                      <dt>Bulk discount ({BULK_PERCENT}%)</dt>
                      <dd>–{formatLkr(totals.discount)}</dd>
                    </div>
                  )}
                  <div className="flex justify-between pt-1 font-display text-xl font-bold text-choc">
                    <dt>Total</dt>
                    <dd>{formatLkr(totals.total)}</dd>
                  </div>
                  <p className="text-xs text-choc-soft">Delivery charge confirmed on WhatsApp.</p>
                </dl>
                {step === "cart" ? (
                  <button type="button" onClick={() => setStep("checkout")} className="mt-3 w-full rounded-full bg-berry py-3.5 font-semibold text-white shadow-soft transition hover:bg-berry-dark">
                    Continue to order details
                  </button>
                ) : (
                  <div className="mt-3 flex gap-2">
                    <button type="button" onClick={() => setStep("cart")} className="rounded-full border border-choc/20 px-4 font-semibold text-choc">
                      Back
                    </button>
                    <button type="submit" form="checkout-form" className="flex flex-1 items-center justify-center gap-2 rounded-full bg-whatsapp-dark py-3.5 font-semibold text-white shadow-soft transition hover:bg-[#0f7a40]">
                      <WhatsAppIcon className="size-5" /> Send order on WhatsApp
                    </button>
                  </div>
                )}
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
