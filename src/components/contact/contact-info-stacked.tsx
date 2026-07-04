"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { HelpCircle, MessageCircle, Phone } from "lucide-react";

import { Button } from "@/components/ui/button";

const contactCards = [
  {
    title: "Gọi cho chúng tôi",
    description: "Liên hệ trực tiếp với đội ngũ hỗ trợ.",
    value: "+84 123 456 789",
    icon: Phone,
    links: [
      "Tìm văn phòng gần nhất",
      "Hỗ trợ kỹ thuật & thanh toán",
      "Quản lý bảo hành và dịch vụ",
    ],
  },
  {
    title: "Chat trực tuyến",
    description:
      "Nhận thông tin sản phẩm và trò chuyện trực tiếp với chuyên viên tư vấn.",
    icon: MessageCircle,
    button: "Bắt đầu chat",
  },
  {
    title: "Góp ý & phản hồi",
    description:
      "Chúng tôi luôn lắng nghe ý kiến của bạn để cải thiện dịch vụ.",
    icon: HelpCircle,
    button: "Gửi phản hồi",
    outline: true,
  },
];

export function ContactInfoStacked() {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      variants={{
        hidden: { opacity: 0 },
        visible: {
          opacity: 1,
          transition: { staggerChildren: 0.14 },
        },
      }}
      className="flex flex-col gap-5">
      {contactCards.map((card) => (
        <motion.div
          key={card.title}
          variants={{
            hidden: { opacity: 0, y: 24, scale: 0.98 },
            visible: {
              opacity: 1,
              y: 0,
              scale: 1,
              transition: { type: "spring", stiffness: 260, damping: 22 },
            },
          }}
          whileHover={{
            y: -8,
            scale: 1.015,
          }}
          whileTap={{ scale: 0.99 }}
          className="group relative overflow-hidden rounded-2xl border border-border/60 bg-background/80 p-6 shadow-sm backdrop-blur-xl transition-all duration-500 hover:border-primary/30 hover:shadow-2xl hover:shadow-primary/10">
          <div className="absolute inset-0 bg-linear-to-br from-primary/8 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          <div className="absolute -right-16 -top-16 h-36 w-36 rounded-full bg-primary/10 blur-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

          <div className="relative z-10">
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary transition-all duration-300 group-hover:scale-110 group-hover:rotate-6 group-hover:bg-primary group-hover:text-primary-foreground">
              <card.icon className="h-6 w-6" />
            </div>

            <h3 className="mb-2 text-lg font-bold text-slate-900 dark:text-white">
              {card.title}
            </h3>

            <p className="mb-4 text-sm leading-6 text-slate-600 dark:text-slate-400">
              {card.description}
            </p>

            {card.value && (
              <p className="mb-4 text-2xl font-bold text-slate-900 dark:text-white">
                {card.value}
              </p>
            )}

            {card.links && (
              <div className="flex flex-col space-y-2 text-sm font-medium text-primary">
                {card.links.map((item) => (
                  <Link key={item} href="#" className="hover:underline">
                    {item}
                  </Link>
                ))}
              </div>
            )}

            {card.button && (
              <Button
                size="sm"
                variant={card.outline ? "outline" : "default"}
                className="rounded-full font-semibold uppercase tracking-wider transition-all duration-300 group-hover:-translate-y-0.5">
                {card.button}
              </Button>
            )}
          </div>
        </motion.div>
      ))}

      <motion.div
        variants={{
          hidden: { opacity: 0, y: 24, scale: 0.98 },
          visible: {
            opacity: 1,
            y: 0,
            scale: 1,
            transition: { type: "spring", stiffness: 260, damping: 22 },
          },
        }}
        whileHover={{ y: -8, scale: 1.015 }}
        className="group relative overflow-hidden rounded-2xl bg-blue-600 p-6 text-white shadow-xl shadow-blue-600/20">
        <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-white/20 blur-3xl transition-transform duration-700 group-hover:scale-150" />

        <div className="relative z-10">
          <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-white/15 transition-all duration-300 group-hover:scale-110 group-hover:rotate-6">
            <HelpCircle className="h-6 w-6" />
          </div>

          <h3 className="mb-2 text-xl font-bold">Cần sự trợ giúp?</h3>

          <p className="mb-6 text-sm leading-6 text-blue-100">
            Chat với chuyên viên tư vấn hoặc gọi cho chúng tôi qua số +84 123
            456 789.
          </p>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Button variant="secondary" className="rounded-full font-semibold">
              Trò chuyện ngay
            </Button>

            <Button
              variant="ghost"
              className="rounded-full font-semibold text-white hover:bg-white/15 hover:text-white">
              Tìm hiểu thêm
            </Button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
