import * as z from "zod";
import {
  productConsultationSchema,
  serviceRequestSchema,
} from "@/lib/contact-validations";

export type ProductConsultationFormValues = z.infer<
  typeof productConsultationSchema
>;
export type ServiceRequestFormValues = z.infer<typeof serviceRequestSchema>;
