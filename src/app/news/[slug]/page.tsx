import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Clock, CalendarDays } from "lucide-react";
import { mockNews } from "@/types/news";
import { RelatedNews } from "@/components/News/related-news";
import { BackButton } from "@/components/back-button";
import { formatCategory, formatDate } from "@/lib/helper";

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
      title: "News Not Found",
      description: "The article you are looking for does not exist.",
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
          width: 800,
          height: 600,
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
  const words = text.split(" ").length;
  const minutes = Math.ceil(words / 200);
  return `${minutes} min read`;
}

export default async function NewsDetailPage({ params }: PageProps) {
  // Await params for Next.js 15 breaking changes
  const resolvedParams = await params;
  const { slug } = resolvedParams;

  const article = mockNews.find((n) => n.slug === slug);

  if (!article) {
    notFound();
  }

  // Get 3 related news (excluding current)
  const relatedNews = mockNews.filter((n) => n.id !== article.id).slice(0, 3);

  // Mocked article content
  const content = `
    <p>Smart technology is rapidly evolving, bringing unprecedented levels of convenience and personalization to our daily lives. With the introduction of the latest generative models, devices are no longer just tools—they are intelligent companions that understand context and anticipate needs.</p>
    
    <h2>A New Era of Personal Intelligence</h2>
    <p>The integration of on-device AI means that your data stays secure while you benefit from lightning-fast processing. This architecture allows devices to learn your routines seamlessly.</p>
    
    <blockquote>"The goal is not to have you spend more time on your devices, but to make the time you do spend exponentially more productive and meaningful."</blockquote>
    
    <p>Key advancements include:</p>
    <ul>
      <li>Context-aware notifications that prioritize what matters most to you.</li>
      <li>Advanced health tracking with predictive wellness algorithms.</li>
      <li>Seamless multi-device ecosystems with zero-configuration pairing.</li>
    </ul>

    <p>As we move forward, the boundaries between hardware and software will continue to blur, creating a unified experience that feels completely natural.</p>
  `;

  return (
    <article className="min-h-screen bg-slate-50 dark:bg-slate-950 pb-24">
      {/* Article Hero */}
      <div className="mx-auto max-w-5xl px-4 pt-18 sm:px-6 lg:px-8">
        <BackButton />

        <div className="mb-8 flex items-center gap-3">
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

        <h1 className="mb-6 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white">
          {article.title}
        </h1>

        {article.shortDescription && (
          <p className="mb-10 max-w-3xl text-xl leading-relaxed text-slate-600 dark:text-slate-300">
            {article.shortDescription}
          </p>
        )}

        <div className="relative aspect-video w-full overflow-hidden rounded-[2rem] shadow-xl">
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

      {/* Main Content */}
      <div className="mx-auto mt-16 max-w-[800px] px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-none text-lg leading-relaxed text-slate-700 dark:text-slate-300 [&>blockquote]:mb-10 [&>blockquote]:border-l-4 [&>blockquote]:border-primary [&>blockquote]:bg-primary/5 [&>blockquote]:p-6 [&>blockquote]:text-xl [&>blockquote]:font-medium [&>blockquote]:italic [&>blockquote]:text-slate-900 dark:[&>blockquote]:text-white [&>h2]:mb-6 [&>h2]:mt-12 [&>h2]:text-3xl [&>h2]:font-bold [&>h2]:tracking-tight [&>h2]:text-slate-900 dark:[&>h2]:text-white [&>p]:mb-8 [&>ul>li]:mb-3 [&>ul>li]:marker:text-primary [&>ul]:mb-8 [&>ul]:list-inside [&>ul]:list-disc">
          <div dangerouslySetInnerHTML={{ __html: content }} />
        </div>

        {/* Product Promotion Callout */}
        {article.isPromotion && (
          <div className="mt-12 rounded-3xl border border-blue-200 bg-blue-50/50 p-8 shadow-sm dark:border-blue-900/50 dark:bg-blue-950/20">
            <h3 className="mb-2 text-2xl font-bold text-slate-900 dark:text-white">
              Special Promotion Inside
            </h3>
            <p className="mb-6 text-slate-600 dark:text-slate-300">
              Take advantage of our exclusive offers mentioned in this article.
              Shop our latest collection of smart devices now and save big!
            </p>
            <Link
              href="/product"
              className="inline-flex items-center justify-center rounded-full bg-primary px-8 py-3.5 text-sm font-medium text-primary-foreground shadow-lg shadow-primary/25 transition-transform hover:-translate-y-0.5">
              Shop the Collection
            </Link>
          </div>
        )}
      </div>

      {/* Related News */}
      {relatedNews.length > 0 && (
        <div className="mx-auto mt-24 max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex items-center justify-between border-t border-slate-200 pt-16 dark:border-slate-800">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              Related News
            </h2>
          </div>

          <RelatedNews relatedNews={relatedNews} />
        </div>
      )}
    </article>
  );
}
