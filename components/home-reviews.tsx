import Link from "next/link"
import { ArrowRight, Star } from "lucide-react"
import { Eyebrow, Heading } from "./home-ui"

const reviews = [
  {
    quote: "For the first time, I could understand what she had written.",
    author: "Susan White, parent",
  },
  {
    quote: "Today, she’s reading novels on her own and takes pride in her progress.",
    author: "Catriona Salman, parent",
  },
  {
    quote: "Sakina didn’t just teach him; she helped him rebuild his confidence and abilities.",
    author: "Arshia Khalid, parent",
  },
  {
    quote: "Our daughter is almost finished reading (voluntarily) her first chapter book with over 100 pages!",
    author: "Judith Versloot, PhD, parent",
  },
  {
    quote: "He made great progress with Sakina and she was always patient and made the lessons fun.",
    author: "Lena McKendry, parent",
  },
  {
    quote: "The attention paid to my daughter makes her feel cared for and has helped to build her confidence.",
    author: "Ms. Amuna, parent",
  },
]

export function HomeReviews() {
  return (
    <section className="bg-[#00A7B7]/[0.06] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow>Family stories</Eyebrow>
          <Heading className="mt-3 text-5xl md:text-6xl">In their own words</Heading>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {reviews.map((r) => (
            <figure
              key={r.author}
              className="flex flex-col justify-between gap-6 rounded-3xl bg-white p-7 shadow-sm"
            >
              <div className="flex flex-col gap-4">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <blockquote className="text-lg font-medium leading-snug text-[#14262b]">
                  {"“"}{r.quote}{"”"}
                </blockquote>
              </div>
              <figcaption className="text-sm font-semibold text-[#007f8b]">{r.author}</figcaption>
            </figure>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link
            href="/success-stories"
            className="inline-flex items-center gap-2 text-base font-bold text-[#007f8b] hover:underline"
          >
            Read all family stories
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
