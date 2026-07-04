import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Clock, CalendarDays } from "lucide-react";
import { RelatedNews } from "@/components/News/related-news";
import { BackButton } from "@/components/back-button";
import { formatCategory, formatDate } from "@/lib/helper";
import { mockNews } from "../../../../public/data/news";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const article = mockNews.find((n) => n.slug === resolvedParams.slug);

  if (!article) {
    return {
      title: "Không tìm thấy bài viết",
      description: "Bài viết bạn đang tìm kiếm không tồn tại.",
    };
  }

  return {
    title: article.title,
    description: article.shortDescription || article.title,
    openGraph: {
      title: article.title,
      description: article.shortDescription || article.title,
      images: [
        {
          url: article.image,
          width: 1200,
          height: 630,
          alt: article.title,
        },
      ],
      type: "article",
      publishedTime: article.publishedAt,
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.shortDescription || article.title,
      images: [article.image],
    },
  };
}

function getReadingTime(text: string) {
  const plainText = text.replace(/<[^>]*>/g, " ");
  const words = plainText.trim().split(/\s+/).length;
  const minutes = Math.max(1, Math.ceil(words / 200));

  return `${minutes} phút đọc`;
}

export default async function NewsDetailPage({ params }: PageProps) {
  const resolvedParams = await params;
  const { slug } = resolvedParams;

  const article = mockNews.find((n) => n.slug === slug);

  if (!article) {
    notFound();
  }

  const relatedNews = mockNews.filter((n) => n.id !== article.id).slice(0, 3);

  const content = article.content;

  return (
    <article className="min-h-screen bg-slate-50 pb-24 dark:bg-slate-950">
      <div className="mx-auto max-w-5xl px-4 pt-24 sm:px-6 lg:px-8">
        <div className="mb-10">
          <BackButton />
        </div>

        <div className="mb-8 flex flex-wrap items-center gap-3">
          <span className="inline-flex rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary dark:bg-primary/20">
            {formatCategory(article.category)}
          </span>

          <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <CalendarDays className="h-4 w-4" />
            <span>{formatDate(article.publishedAt)}</span>
          </div>

          <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <Clock className="h-4 w-4" />
            <span>{getReadingTime(content)}</span>
          </div>
        </div>

        <h1 className="max-w-4xl text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white">
          {article.title}
        </h1>

        {article.shortDescription && (
          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-600 sm:text-xl dark:text-slate-300">
            {article.shortDescription}
          </p>
        )}

        <div className="relative mt-10 aspect-video w-full overflow-hidden rounded-3xl shadow-2xl shadow-slate-900/10 dark:shadow-black/30">
          <Image
            src={article.image}
            alt={article.title}
            fill
            sizes="(max-width: 1024px) 100vw, 1024px"
            className="object-cover"
            priority
          />
        </div>
      </div>

      <div className="mx-auto mt-16 max-w-[820px] px-4 sm:px-6 lg:px-8">
        <div
          className="mx-auto max-w-none text-lg leading-relaxed text-slate-700 dark:text-slate-300 [&_blockquote]:mb-10 [&_blockquote]:rounded-2xl [&_blockquote]:border-l-4 [&_blockquote]:border-primary [&_blockquote]:bg-primary/5 [&_blockquote]:p-6 [&_blockquote]:text-xl [&_blockquote]:font-medium [&_blockquote]:italic [&_blockquote]:text-slate-900 dark:[&_blockquote]:text-white [&_h2]:mb-6 [&_h2]:mt-12 [&_h2]:text-3xl [&_h2]:font-bold [&_h2]:tracking-tight [&_h2]:text-slate-900 dark:[&_h2]:text-white [&_p]:mb-8 [&_ul]:mb-8 [&_ul]:list-inside [&_ul]:list-disc [&_li]:mb-3 [&_li]:marker:text-primary"
          dangerouslySetInnerHTML={{ __html: content }}
        />

        {article.isPromotion && (
          <div className="mt-12 rounded-3xl border border-blue-200 bg-blue-50/70 p-8 shadow-sm dark:border-blue-900/50 dark:bg-blue-950/20">
            <h3 className="mb-2 text-2xl font-bold text-slate-900 dark:text-white">
              Ưu đãi đặc biệt trong bài viết
            </h3>

            <p className="mb-6 text-slate-600 dark:text-slate-300">
              Khám phá các sản phẩm công nghệ thông minh đang có ưu đãi và nhận
              tư vấn để chọn thiết bị phù hợp nhất với nhu cầu của bạn.
            </p>

            <Link
              href="/product"
              className="inline-flex items-center justify-center rounded-full bg-primary px-8 py-3.5 text-sm font-medium text-primary-foreground shadow-lg shadow-primary/25 transition-transform hover:-translate-y-0.5">
              Xem sản phẩm
            </Link>
          </div>
        )}
      </div>

      {relatedNews.length > 0 && (
        <div className="mx-auto mt-24 max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 border-t border-slate-200 pt-16 dark:border-slate-800">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              Bài viết liên quan
            </h2>
          </div>

          <RelatedNews relatedNews={relatedNews} />
        </div>
      )}
    </article>
  );
}
