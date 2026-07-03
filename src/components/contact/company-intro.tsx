import Image from "next/image";
import { CheckCircle2 } from "lucide-react";

export function CompanyIntro() {
  const highlights = [
    "Tư vấn sản phẩm công nghệ ",
    "Dịch vụ sửa chữa chuyên nghiệp",
    "Hỗ trợ bảo hành chính hãng",
    "Đối tác công nghệ đáng tin cậy",
  ];

  return (
    <div className="mb-20 overflow-hidden bg-slate-900 text-white shadow-2xl dark:border-y dark:border-white/10 dark:bg-slate-950/50">
      <div className="grid grid-cols-1 lg:grid-cols-2">
        {/* Left Section */}
        <div className="flex flex-col justify-center px-6 py-12 sm:px-12 sm:py-16 lg:pl-16 lg:pr-12 xl:pl-32 2xl:pl-48">
          <h1 className="mb-4 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            Smart Technology Future
          </h1>

          <p className="mb-8 text-lg font-medium text-slate-300 sm:text-xl">
            Điểm đến đáng tin cậy dành cho các sản phẩm công nghệ thông minh,
            dịch vụ sửa chữa và hỗ trợ bảo hành chuyên nghiệp.
          </p>

          {/* <p className="mb-10 text-base leading-relaxed text-slate-400">
            Chúng tôi cung cấp các thiết bị công nghệ hiện đại, dịch vụ tư vấn
            lựa chọn sản phẩm phù hợp, sửa chữa thiết bị và hỗ trợ bảo hành sau
            bán hàng. Mục tiêu của chúng tôi là mang đến trải nghiệm công nghệ
            tiện lợi, hiện đại và đáng tin cậy cho mọi khách hàng.
          </p> */}

          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {highlights.map((item, index) => (
              <li key={index} className="flex items-center gap-3">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-blue-400" />
                <span className="font-medium text-slate-200">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Right Section - Image */}
        <div className="relative min-h-[300px] w-full lg:min-h-[500px]">
          <Image
            src="/Image/contact.jpg"
            alt="Smart Technology Future"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover object-center"
          />

          {/* Overlay giúp hòa trộn ảnh với phần nội dung */}
          <div className="absolute inset-0 bg-linear-to-r from-slate-900 to-transparent lg:w-1/4" />
        </div>
      </div>
    </div>
  );
}
