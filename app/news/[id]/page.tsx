import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import type { Metadata } from "next"
import { getNewsItem, formatPostDate } from "@/lib/site-data"

export const revalidate = 60

export async function generateMetadata({ params }: { params: { id: string } }): Promise<Metadata> {
  const item = await getNewsItem(Number(params.id))
  if (!item) return { title: "News" }
  const description = item.body.replace(/\s+/g, " ").slice(0, 160)
  return {
    title: item.title,
    description,
    openGraph: {
      title: item.title,
      description,
      ...(item.image_url ? { images: [{ url: item.image_url }] } : {}),
    },
  }
}

export default async function NewsDetail({ params }: { params: { id: string } }) {
  const item = await getNewsItem(Number(params.id))
  if (!item) return notFound()
  return (
    <div className="min-h-screen bg-background">
      <article className="section-padding container-premium max-w-3xl">
        <Link href="/news" className="text-sm font-semibold text-primary hover:underline">&larr; All news</Link>
        <h1 className="mt-4 text-3xl font-bold text-foreground md:text-4xl">{item.title}</h1>
        <p className="mt-2 text-sm font-medium text-primary">{formatPostDate(item.posted_at)}</p>
        {item.image_url && (
          <div className="relative mt-8 aspect-video overflow-hidden rounded-2xl shadow-xl">
            <Image src={item.image_url} alt={item.title} fill className="object-cover" priority />
          </div>
        )}
        <div className="mt-8 whitespace-pre-line text-lg leading-8 text-muted-foreground">{item.body}</div>
      </article>
    </div>
  )
}
