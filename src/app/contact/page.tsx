import { Metadata } from "next";
import { CompanyIntro } from "@/components/contact/company-intro";
import { UnifiedContactForm } from "@/components/contact/unified-contact-form";
import { ContactInfoStacked } from "@/components/contact/contact-info-stacked";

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
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Column: Form */}
          <div className="lg:col-span-7 xl:col-span-8">
            <UnifiedContactForm />
          </div>

          {/* Right Column: Contact Info Stacked */}
          <div className="lg:col-span-5 xl:col-span-4">
            <ContactInfoStacked />
          </div>
        </div>
      </div>
    </main>
  );
}
