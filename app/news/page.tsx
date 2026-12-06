import Image from "next/image"
import Link from "next/link"
import type { Metadata } from "next"
import { getNews, formatPostDate } from "@/lib/site-data"

export const revalidate = 60
export const metadata: Metadata = { title: "News" }

export default async function NewsPage() {
  const news = (await getNews(50)) ?? []
  return (
    <div className="min-h-screen bg-background">
      <section className="section-padding container-premium max-w-4xl">
        <h1 className="text-primary mb-10 text-center text-4xl font-bold">News &amp; Updates</h1>
        {news.length === 0 && <p className="text-center text-muted-foreground">No news yet. Please check back soon.</p>}
        <div className="grid gap-6">
          {news.map((n) => (
            <Link key={n.id} href={`/news/${n.id}`} className="block">
              <div className="card-premium flex items-start gap-6 transition-all duration-300 hover:shadow-xl">
                {n.image_url && (
                  <div className="relative h-24 w-24 flex-shrink-0 overflow-hidden rounded-lg">
                    <Image src={n.image_url} alt={n.title} fill className="object-cover" />
                  </div>
                )}
                <div className="flex-1">
                  <div className="mb-2 flex items-baseline justify-between">
                    <h2 className="text-lg font-semibold text-foreground">{n.title}</h2>
                    <span className="ml-4 whitespace-nowrap text-xs font-medium text-primary">{formatPostDate(n.posted_at)}</span>
                  </div>
                  <p className="line-clamp-3 leading-relaxed text-muted-foreground">{n.body}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
        <p className="mt-10 text-center">
          <Link href="/" className="font-semibold text-primary hover:underline">&larr; Back to home</Link>
        </p>
      </section>
    </div>
  )
}
