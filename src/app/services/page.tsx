import { Metadata } from "next";
import { ServiceSection } from "@/components/services/service-section";
import { ProcessService } from "@/components/services/process-service";

export const metadata: Metadata = {
  title: "Dịch vụ sửa chữa TopCare",
  description:
    "Dịch vụ sửa chữa uy tín chuẩn Apple: iPhone, iPad, Macbook, Watch, AirPods. Xem bảng giá tham khảo.",
};

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-white dark:bg-slate-950">
      <ServiceSection />
      <ProcessService />
    </main>
  );
}
