import Image from "next/image";
import Link from "next/link";
import { News } from "@/types/news";
import { formatCategory, formatDate } from "@/lib/helper";

interface RelatedNewsProps {
  relatedNews: News[];
}

export function RelatedNews({ relatedNews }: RelatedNewsProps) {
  if (!relatedNews || relatedNews.length === 0) return null;

  return (
    <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
      {relatedNews.map((news) => (
        <Link
          key={news.id}
          href={`/news/${news.slug}`}
          className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-slate-800 dark:bg-slate-900">
          <div className="relative aspect-16/10 w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
            <Image
              src={news.image}
              alt={news.title}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute left-4 top-4">
              <span className="inline-flex rounded-full bg-black/50 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-white backdrop-blur-md">
                {formatCategory(news.category)}
              </span>
            </div>
          </div>
          <div className="flex flex-1 flex-col p-6">
            <h3 className="mb-2 line-clamp-2 text-lg font-bold text-slate-900 transition-colors group-hover:text-primary dark:text-slate-100">
              {news.title}
            </h3>
            <div className="mt-auto pt-4 text-sm text-slate-500 dark:text-slate-400">
              {formatDate(news.publishedAt)}
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}
