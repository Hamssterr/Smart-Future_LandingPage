import Image from "next/image";
import Link from "next/link";
import { News } from "@/types/news";
import { formatCategory } from "@/lib/helper";
import { Button } from "@/components/ui/button";
import { mockNews } from "../../../public/data/news";

function NewsCard({
  news,
  isLarge = false,
}: {
  news: News;
  isLarge?: boolean;
}) {
  return (
    <Link
      href={`/news/${news.slug}`}
      className={`group relative flex w-full overflow-hidden rounded-[24px] border border-border/40 shadow-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/10 ${
        isLarge ? "h-[450px] lg:h-full" : "h-[200px] flex-1 lg:h-auto"
      }`}>
      {/* Background Image */}
      <div className="absolute inset-0 bg-slate-100 dark:bg-slate-900">
        <Image
          src={news.image}
          alt={news.title}
          fill
          sizes={
            isLarge
              ? "(max-width: 1024px) 100vw, 60vw"
              : "(max-width: 1024px) 100vw, 40vw"
          }
          priority={isLarge}
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
      </div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-linear-to-t from-slate-950/90 via-slate-950/20 to-transparent transition-opacity duration-500 group-hover:from-slate-950/95" />

      {/* Content */}
      <div className="relative z-10 flex h-full w-full flex-col justify-between p-6 sm:p-8">
        {/* Badge */}
        <div className="flex justify-start">
          <span
            className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wider backdrop-blur-md ${
              news.isPromotion
                ? "bg-orange-500/20 text-orange-200 border border-orange-500/30"
                : news.isLatest
                  ? "bg-blue-500/20 text-blue-200 border border-blue-500/30"
                  : "bg-white/20 text-white border border-white/30"
            }`}>
            {news.isLatest
              ? "Mới nhất"
              : news.isPromotion
                ? "Khuyến mãi"
                : formatCategory(news.category)}
          </span>
        </div>

        {/* Title */}
        <div className="mt-auto">
          <h3
            className={`font-semibold tracking-tight text-white transition-colors duration-300 group-hover:text-primary-foreground ${
              isLarge
                ? "line-clamp-3 text-2xl sm:text-3xl lg:text-4xl lg:leading-tight"
                : "line-clamp-2 text-lg sm:text-xl"
            }`}>
            {news.title}
          </h3>
        </div>
      </div>
    </Link>
  );
}

export function NewsSection() {
  const latestNews = mockNews[0];
  const sideNews = mockNews.slice(1, 4);

  return (
    <section className="relative overflow-hidden bg-slate-50 py-24 sm:py-32 dark:bg-slate-950/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center mb-16 sm:mb-20">
          <h2 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl dark:text-foreground">
            Tin tức & Khuyến mãi mới nhất
          </h2>
          <p className="mt-6 text-lg leading-8 text-slate-600 dark:text-muted-foreground">
            Cập nhật những tin tức về công nghệ thông minh, sản phẩm ra mắt và
            các ưu đãi đặc biệt.
          </p>
        </div>

        {/* Editorial Layout Grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:h-[640px]">
          {/* Left Large Card (60%) */}
          <div className="lg:col-span-7">
            <NewsCard news={latestNews} isLarge={true} />
          </div>

          {/* Right Stacked Cards (40%) */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            {sideNews.map((news) => (
              <NewsCard key={news.id} news={news} isLarge={false} />
            ))}
          </div>
        </div>

        {/* View All Button */}
        <div className="mt-12 flex justify-center sm:mt-16">
          <Button
            render={<Link href="/news" />}
            nativeButton={false}
            variant="outline"
            size="lg"
            className="rounded-full px-8 font-medium">
            Xem tất cả tin tức
          </Button>
        </div>
      </div>
    </section>
  );
}
