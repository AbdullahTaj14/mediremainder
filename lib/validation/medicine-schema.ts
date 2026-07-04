import { z } from "zod";

export const medicineSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(60),
  dosage: z.string().trim().min(1, "Dosage is required").max(40),
  category: z.string().trim().min(1, "Category is required"),
  color: z.string().trim().min(1, "Color is required"),
  notes: z.string().trim().max(280).optional(),
  times: z
    .array(z.string().regex(/^\d{2}:\d{2}$/, "Invalid time"))
    .min(1, "Add at least one reminder time"),
  days: z
    .array(z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3), z.literal(4), z.literal(5), z.literal(6)]))
    .min(1, "Select at least one day"),
  alarmSound: z.string().trim().min(1),
  active: z.boolean(),
});

export type MedicineFormValues = z.infer<typeof medicineSchema>;
