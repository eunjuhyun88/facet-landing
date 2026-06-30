import { useLenis } from "./hooks/useLenis";
import "./components.css";

import { Intro } from "./components/Intro";
import { Nav } from "./components/Nav";
import { ScrollProgress } from "./components/ScrollProgress";
import { Hero } from "./components/Hero";
import { Marquee } from "./components/Marquee";
import { Stats } from "./components/Stats";
import { Grind } from "./components/Grind";
import { HowItWorks } from "./components/HowItWorks";
import { Library } from "./components/Library";
import { Why } from "./components/Why";
import { Pricing } from "./components/Pricing";
import { CTA } from "./components/CTA";
import { Footer } from "./components/Footer";

export default function App() {
  useLenis();

  return (
    <>
      <Intro />
      <ScrollProgress />
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Stats />
        <Grind />
        <HowItWorks />
        <Library />
        <Why />
        <Pricing />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
