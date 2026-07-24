import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Members } from "@/components/sections/members";
import { Inspira } from "@/components/sections/inspira";
import { Pizarron } from "@/components/sections/pizarron";
import { GratitudeWall } from "@/components/sections/gratitude-wall";
import { Services } from "@/components/sections/services";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Members />
      <Inspira />
      <Pizarron />
      <GratitudeWall />
      <Services />
    </>
  );
}
