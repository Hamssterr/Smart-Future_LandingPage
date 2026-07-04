"use client";

import {
  SearchCheck,
  Package,
  Wrench,
  ShieldCheck,
  PackageCheck,
} from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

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
      title: "Sửa chữa | Thay thế",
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
    hidden: {
      opacity: 0,
    },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: {
      opacity: 0,
      y: 24,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.45,
      },
    },
  };

  return (
    <section className="w-full bg-background py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-10 text-center sm:mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Quy trình bảo hành
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base">
            Quy trình sửa chữa và bảo hành minh bạch, chuyên nghiệp và nhanh
            chóng.
          </p>
        </motion.div>

        <div className="relative">
          {/* Desktop Timeline */}
          <div className="absolute left-0 right-0 top-10 hidden h-[2px] bg-border lg:block" />

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-8 lg:grid-cols-5">
            {processServices.map((item, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className={cn(
                  "relative flex items-center gap-4 rounded-2xl border border-border/50",
                  "bg-card p-4 shadow-sm transition-all duration-300",
                  "hover:shadow-md hover:border-primary/20",
                  "lg:flex-col lg:items-center lg:border-0 lg:bg-transparent",
                  "lg:p-0 lg:shadow-none lg:text-center",
                  "lg:hover:shadow-none lg:hover:border-transparent",
                )}>
                {/* Icon Circle */}
                <div
                  className={cn(
                    "group relative z-10 flex h-12 w-12 shrink-0 items-center justify-center",
                    "rounded-full border border-border bg-background shadow-sm",
                    "transition-all duration-300",
                    "hover:-translate-y-1 hover:shadow-lg hover:ring-2",
                    "hover:ring-primary/20",
                    "lg:h-20 lg:w-20",
                  )}>
                  <item.icon className="h-5 w-5 text-primary transition-transform duration-300 group-hover:scale-110 lg:h-9 lg:w-9" />
                </div>

                {/* Content */}
                <div className="flex-1 lg:flex lg:flex-col lg:items-center">
                  {/* Step Badge Desktop */}
                  <div className="hidden rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary lg:inline-flex">
                    Bước {index + 1}
                  </div>

                  {/* Title */}
                  <h3 className="text-sm font-medium leading-6 text-slate-900 dark:text-white lg:mt-3 lg:max-w-[180px] lg:text-sm lg:font-semibold">
                    <span className="font-semibold text-primary lg:hidden">
                      {index + 1}.{" "}
                    </span>
                    {item.title}
                  </h3>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
