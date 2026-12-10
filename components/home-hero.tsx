import Image from "next/image"
import { Star } from "lucide-react"
import { BookButton, Heading, MessageButton } from "./home-ui"

const stats = [
  { value: "25+", label: "Years of experience" },
  { value: "773", label: "Families supported" },
  { value: "5.0", label: "Google rating" },
]

export function HomeHero() {
  return (
    <section className="bg-white">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-14 lg:grid-cols-2 lg:gap-16 lg:py-20">
        <div className="flex flex-col gap-6">
          <p className="w-fit rounded-full bg-[#00A7B7]/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.15em] text-[#007f8b]">
            Dyslexia specialists in Mississauga and online
          </p>
          <Heading as="h1" className="text-6xl md:text-7xl lg:text-8xl">
            Your child can read.{" "}
            <span className="text-[#00A7B7]">They just learn differently.</span>
          </Heading>
          <p className="max-w-xl text-lg leading-relaxed text-[#4a5a5e]">
            We teach reading, spelling and confidence through Orton Gillingham
            and Structured Word Inquiry, one child at a time.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <BookButton />
            <MessageButton />
          </div>
          <div className="flex items-center gap-2 text-sm text-[#4a5a5e]">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
              ))}
            </div>
            <span className="font-semibold text-[#14262b]">5.0</span>
            <span>from 22 Google reviews</span>
          </div>
        </div>

        <div className="relative">
          <div className="relative aspect-square overflow-hidden rounded-[2rem] shadow-2xl shadow-[#14262b]/10">
            <Image
              src="/images/hero-child.jpg"
              alt="A child reading with a Reading Resolved teacher"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-6 left-6 right-6 grid grid-cols-3 rounded-2xl bg-white p-5 shadow-xl shadow-[#14262b]/10">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <p className="font-[family-name:var(--font-rr-heading)] text-4xl text-[#00A7B7]">
                  {s.value}
                </p>
                <p className="text-xs font-medium text-[#4a5a5e]">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
