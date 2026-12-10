import { Check } from "lucide-react"
import { Eyebrow, Heading } from "./home-ui"

const plans = [
  {
    name: "Dyslexia Intervention",
    duration: "45 minute sessions",
    price: "$70",
    features: [
      "Personalized learning profile",
      "Phonemic awareness and phonics",
      "Fluency and spelling focus",
      "Online or in person",
    ],
  },
  {
    name: "Academic Support",
    duration: "45 minute sessions",
    price: "$70",
    features: [
      "All core subjects covered",
      "Study skills and executive functioning",
      "Test prep and essay coaching",
      "University admissions support",
    ],
  },
  {
    name: "Life and Emotional Coaching",
    duration: "60 minute sessions",
    price: "$125",
    features: [
      "Confidence and goal setting",
      "Handling peer pressure",
      "Learning to speak up for themselves",
      "Online or in person",
    ],
  },
]

export function HomePricing() {
  return (
    <section className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow>Simple pricing</Eyebrow>
          <Heading className="mt-3 text-5xl md:text-6xl">One clear price per session</Heading>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {plans.map((p) => (
            <div
              key={p.name}
              className="flex flex-col rounded-3xl p-8 shadow-lg shadow-[#14262b]/[0.06] ring-1 ring-[#14262b]/[0.06]"
            >
              <Heading as="h3" className="text-3xl">{p.name}</Heading>
              <p className="mt-1 text-sm text-[#4a5a5e]">{p.duration}</p>
              <p className="mt-6">
                <span className="font-[family-name:var(--font-rr-heading)] text-6xl text-[#00A7B7]">
                  {p.price}
                </span>
                <span className="ml-2 text-sm text-[#4a5a5e]">per session</span>
              </p>
              <ul className="mt-6 flex flex-col gap-3">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm text-[#14262b]">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#00A7B7]" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
