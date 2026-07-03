"use client";

import {
  SearchCheck,
  Package,
  Wrench,
  ShieldCheck,
  PackageCheck,
} from "lucide-react";
import { motion } from "framer-motion";

export function ProcessService() {
  const processServices = [
    {
      icon: SearchCheck,
      title: "Kiểm tra tổng quan trước sửa chữa",
    },
    {
      icon: Package,
      title: "Đặt linh kiện",
    },
    {
      icon: Wrench,
      title: "Sửa chữa / Thay thế",
    },
    {
      icon: ShieldCheck,
      title: "Kiểm tra tổng quan sau sửa chữa",
    },
    {
      icon: PackageCheck,
      title: "Trả sản phẩm",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <section className="w-full bg-background py-20">
      <div className="mx-auto max-w-7xl px-4">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Quy Trình Bảo Hành
          </h2>

          <p className="mt-4 text-muted-foreground">
            Quy trình sửa chữa và bảo hành minh bạch, chuyên nghiệp và nhanh
            chóng.
          </p>
        </motion.div>

        <div className="relative">
          {/* Line desktop */}
          <div className="absolute left-0 right-0 top-10 hidden h-[2px] bg-border lg:block" />

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5"
          >
            {processServices.map((item, index) => (
              <motion.div
                variants={itemVariants}
                key={index}
                className="relative flex flex-col items-center text-center"
              >
                {/* Circle Icon */}
                <div className="group relative z-10 flex h-20 w-20 cursor-default items-center justify-center rounded-full border border-border bg-card shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:ring-2 hover:ring-primary/20">
                  <item.icon className="h-9 w-9 text-primary transition-transform duration-300 group-hover:scale-110" />
                </div>

                {/* Step Number */}
                <div className="mt-4 inline-flex rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                  Bước {index + 1}
                </div>

                {/* Title */}
                <h3 className="mt-3 max-w-[180px] text-sm font-semibold leading-6 text-slate-900 dark:text-white">
                  {item.title}
                </h3>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
