
import CarouselFeature from "@/components/CarouselFeature";
import CTA from "@/components/CTA";

import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import LatestInsights from "@/components/LatestInsights";
import { MobileSecuritySection } from "@/components/MobileSecurity";
import ReadStory from "@/components/ReadStory";
import Spyware from "@/components/Spyware";

export default function Home() {
  return <main>
    <Header />
    <Hero />
    <CarouselFeature />
    <MobileSecuritySection />
    <Spyware />
    <ReadStory />
    <CTA />
    <LatestInsights />
    <Footer />
  </main>;
}