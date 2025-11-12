export const metadata = {
  title: "Home - Open PRO",
  description: "Page description",
};

import Hero from "@/components/hero-home";
import Workflows from "@/components/workflows";
import Features from "@/components/features";
import Testimonials from "@/components/testimonials";
import CarouselCard from "@/components/CarouselCard";

export default function Home() {
  return (
    <>

      <Hero />
      <CarouselCard />
      <Workflows />
      <Testimonials />
      <Features />
    </>
  );
}
