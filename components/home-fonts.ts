import { Bebas_Neue, Montserrat } from "next/font/google"

export const bebas = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
  variable: "--font-rr-heading",
})

export const montserrat = Montserrat({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-rr-body",
})

export const CALENDLY_URL =
  "https://calendly.com/readingresolved/free-consultation-understanding-your-child-s-needs"
