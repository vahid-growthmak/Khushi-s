import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Intro } from "@/components/Intro";
import { Journey } from "@/components/Journey";
import { Menu } from "@/components/Menu";
import { Inclusive } from "@/components/Inclusive";
import { RoomBar } from "@/components/RoomBar";
import { Club } from "@/components/Club";
import { GatherGift } from "@/components/GatherGift";
import { Testimonials } from "@/components/Testimonials";
import { Reservation } from "@/components/Reservation";
import { Footer } from "@/components/Footer";
import { ADDRESS_LINE, EMAIL, PHONE } from "@/lib/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: "Khushi's",
  description:
    "Scotland's oldest Indian restaurant, family-run since 1947, in Edinburgh's Old Town.",
  servesCuisine: ["Indian", "North Indian", "Punjabi"],
  priceRange: "££",
  telephone: PHONE,
  email: EMAIL,
  foundingDate: "1947",
  address: {
    "@type": "PostalAddress",
    streetAddress: ADDRESS_LINE,
    addressLocality: "Edinburgh",
    postalCode: "EH1 2QP",
    addressCountry: "GB",
  },
  openingHours: ["Mo-Sa 12:00-22:00", "Su 12:00-21:30"],
  acceptsReservations: "True",
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />
      <main id="main">
        <Hero />
        <Intro />
        <Journey />
        <Menu />
        <Inclusive />
        <RoomBar />
        <Club />
        <GatherGift />
        <Testimonials />
        <Reservation />
      </main>
      <Footer />
    </>
  );
}
