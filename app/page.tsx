import { bebas, montserrat } from "@/components/home-fonts"
import { HomeHero } from "@/components/home-hero"
import { HomeSigns } from "@/components/home-signs"
import { HomeServices } from "@/components/home-services"
import { HomeReviews } from "@/components/home-reviews"
import { HomeFounder } from "@/components/home-founder"
import { HomeSteps } from "@/components/home-steps"
import { HomePricing } from "@/components/home-pricing"
import { HomeClosing } from "@/components/home-closing"
import { StickyCTA } from "@/components/sticky-cta"

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Reading Resolved",
  description:
    "Specialist dyslexia tutoring using the Orton-Gillingham Approach and Structured Word Inquiry. Serving Mississauga, Oakville, Brampton and across Ontario online and in person.",
  url: "https://www.readingresolved.com",
  telephone: "+16476325801",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Mississauga",
    addressRegion: "ON",
    addressCountry: "CA",
  },
  areaServed: ["Mississauga", "Oakville", "Brampton", "Milton", "Ontario"],
  serviceType: [
    "Dyslexia Tutoring",
    "Orton-Gillingham Instruction",
    "Structured Literacy",
    "Reading Intervention",
  ],
  priceRange: "$$",
}

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      <main
        className={`${bebas.variable} ${montserrat.variable} bg-white font-[family-name:var(--font-rr-body)] text-[#14262b]`}
      >
        <HomeHero />
        <HomeSigns />
        <HomeServices />
        <HomeReviews />
        <HomeFounder />
        <HomeSteps />
        <HomePricing />
        <HomeClosing />
      </main>
      <StickyCTA />
    </>
  )
}
