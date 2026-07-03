"use client";

import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { motion } from "framer-motion";

export function ContactInfo() {
  const contactDetails = [
    {
      icon: MapPin,
      title: "Địa chỉ",
      details: ["123 Lê Văn Lương, Phước Kiển", "Hồ Chí Minh City, Vietnam"],
    },
    {
      icon: Phone,
      title: "Số điện thoại",
      details: ["+84 123 456 789", "+84 987 654 321"],
    },
    {
      icon: Mail,
      title: "Email",
      details: ["support@technology.future", "contact@technology.future"],
    },
    {
      icon: Clock,
      title: "Giờ làm việc",
      details: ["Mon - Fri: 8:00 AM - 8:00 PM", "Sat - Sun: 9:00 AM - 6:00 PM"],
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: { opacity: 1, scale: 1 },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      className="mb-24 overflow-hidden rounded-[2.5rem] border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:border-slate-800">
      <div className="grid grid-cols-1 gap-px bg-slate-100 md:grid-cols-2 lg:grid-cols-4 dark:bg-slate-800">
        {contactDetails.map((item, index) => {
          const Icon = item.icon;
          return (
            <motion.div
              variants={itemVariants}
              key={index}
              className="group flex flex-col items-center bg-white p-10 text-center transition-colors hover:bg-slate-50 dark:bg-slate-900/90 dark:hover:bg-slate-800/80">
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-blue-50 text-blue-600 transition-transform group-hover:scale-110 dark:bg-blue-900/30 dark:text-blue-400">
                <Icon className="h-8 w-8" />
              </div>
              <h3 className="mb-4 text-xl font-bold text-slate-900 dark:text-white">
                {item.title}
              </h3>
              {item.details.map((line, i) => (
                <p
                  key={i}
                  className="text-base text-slate-600 dark:text-slate-400">
                  {line}
                </p>
              ))}
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
