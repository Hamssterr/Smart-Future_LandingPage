import * as z from "zod";
import { unifiedContactSchema } from "@/lib/contact-validations";

export type UnifiedContactFormValues = z.infer<typeof unifiedContactSchema>;
