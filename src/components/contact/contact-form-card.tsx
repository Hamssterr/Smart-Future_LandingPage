import { ReactNode } from "react";

interface ContactFormCardProps {
  title: string;
  description: string;
  children: ReactNode;
}

export function ContactFormCard({
  title,
  description,
  children,
}: ContactFormCardProps) {
  return (
    <div className="flex w-full flex-col rounded-[2.5rem] bg-white p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 sm:p-12 dark:border-slate-800 dark:bg-slate-900/50">
      <div className="mb-10 text-center">
        <h2 className="mb-4 text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
          {title}
        </h2>
        <p className="text-base text-slate-600 dark:text-slate-400">
          {description}
        </p>
      </div>
      {children}
    </div>
  );
}
