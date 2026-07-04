import Link from "next/link";
import Image from "next/image";
import { formatCategory, formatDate } from "@/lib/helper";
import { BackButton } from "@/components/back-button";
import { mockNews } from "../../../public/data/news";

export const metadata = {
  title: "Tin tức & Sự kiện | Smart Technology Future",
  description:
    "Cập nhật những thông tin, sự kiện và xu hướng công nghệ mới nhất.",
};

export default function NewsPage() {
  return (
    <main className="min-h-screen bg-slate-50 pb-24 pt-24 dark:bg-slate-950 sm:pt-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <BackButton />

        <div className="mb-16 text-center">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Tin tức & Sự kiện
          </h1>
          <p className="mt-4 text-lg text-slate-600 dark:text-slate-400">
            Cập nhật những thông tin mới nhất về công nghệ, sản phẩm và các sự
            kiện nổi bật.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {mockNews.map((article, index) => (
            <Link
              key={article.id}
              href={`/news/${article.slug}`}
              className="group flex flex-col overflow-hidden rounded-[2rem] border border-slate-100 bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] transition-all hover:-translate-y-1 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900/50">
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <Image
                  src={article.image}
                  alt={article.title}
                  fill
                  priority={index < 2}
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-slate-900 backdrop-blur-sm dark:bg-slate-950/80 dark:text-white">
                  {formatCategory(article.category)}
                </div>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <div className="mb-3 text-sm font-medium text-slate-500 dark:text-slate-400">
                  {formatDate(article.publishedAt)}
                </div>
                <h3 className="mb-3 text-xl font-bold leading-snug text-slate-900 transition-colors group-hover:text-primary dark:text-white dark:group-hover:text-primary">
                  {article.title}
                </h3>
                <p className="mt-auto line-clamp-3 text-slate-600 dark:text-slate-400">
                  {article.shortDescription}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
