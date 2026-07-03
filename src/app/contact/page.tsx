import { Metadata } from "next";
import { CompanyIntro } from "@/components/contact/company-intro";
import { ContactInfo } from "@/components/contact/contact-info";
import { ProductConsultationForm } from "@/components/contact/product-consultation-form";
import { ServiceRequestForm } from "@/components/contact/service-request-form";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Smart Technology Future for product consultation, repair services, and warranty support.",
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-slate-50 pb-24 pt-16 dark:bg-slate-950">
      <CompanyIntro />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ContactInfo />

        <div className="grid grid-cols-1 gap-8 xl:grid-cols-2">
          <ProductConsultationForm />
          <ServiceRequestForm />
        </div>
      </div>
    </main>
  );
}
