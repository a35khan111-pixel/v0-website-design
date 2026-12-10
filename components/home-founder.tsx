import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Eyebrow, Heading } from "./home-ui"

export function HomeFounder() {
  return (
    <section className="bg-white py-20 lg:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 lg:grid-cols-[5fr_7fr] lg:gap-16">
        <div className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-[2rem] shadow-2xl shadow-[#14262b]/10">
          <Image
            src="/images/sakina-portrait.jpg"
            alt="Sakina Khan, founder of Reading Resolved"
            fill
            sizes="(max-width: 1024px) 100vw, 40vw"
            className="object-cover"
          />
        </div>
        <div className="flex flex-col gap-5">
          <Eyebrow>Meet our founder</Eyebrow>
          <Heading className="text-5xl md:text-6xl">Hi, I&rsquo;m Sakina</Heading>
          <p className="text-lg leading-relaxed text-[#4a5a5e]">
            For 25 years, I have sat across from families just like yours. Parents who were
            exhausted, confused and worried about their child&rsquo;s future.
          </p>
          <p className="text-lg leading-relaxed text-[#4a5a5e]">
            I started Reading Resolved because too many bright children were losing their
            confidence in a system that was never designed for how they learn.
          </p>
          <p className="text-lg font-semibold leading-relaxed text-[#14262b]">
            You&rsquo;ve found the right place. Let&rsquo;s help your child discover what
            they&rsquo;re capable of, together.
          </p>
          <Link
            href="/about"
            className="inline-flex w-fit items-center gap-2 text-base font-bold text-[#007f8b] hover:underline"
          >
            Meet the whole team
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
