import { z } from "zod";

export const checkoutSchema = z
  .object({
    name: z.string().trim().min(2, "Please enter your name").max(80),
    fulfilment: z.enum(["delivery", "pickup"]),
    address: z.string().trim().max(300).optional().default(""),
    date: z.string().min(1, "Please choose a date"),
    time: z.string().min(1, "Please choose a time"),
    notes: z.string().trim().max(500).optional().default(""),
  })
  .superRefine((v, ctx) => {
    if (v.fulfilment === "delivery" && v.address.length < 5) {
      ctx.addIssue({ code: "custom", path: ["address"], message: "Please enter a delivery address (within 5 km of Kaduwela)" });
    }
  });

export type CheckoutInput = z.input<typeof checkoutSchema>;
export type CheckoutData = z.output<typeof checkoutSchema>;
