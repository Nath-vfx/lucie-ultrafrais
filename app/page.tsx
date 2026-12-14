"use client";

import Hero from "@/components/templates/japanese-yakitori-restaurant-website-hibana/Hero";
import Marquee from "@/components/templates/japanese-yakitori-restaurant-website-hibana/Marquee";
import Thetare from "@/components/templates/japanese-yakitori-restaurant-website-hibana/TheTare";
import Featuredin from "@/components/templates/japanese-yakitori-restaurant-website-hibana/FeaturedIn";
import Skewerlist from "@/components/templates/japanese-yakitori-restaurant-website-hibana/SkewerList";
import Ourroots from "@/components/templates/japanese-yakitori-restaurant-website-hibana/OurRoots";
import Reviews from "@/components/templates/japanese-yakitori-restaurant-website-hibana/Reviews";
import Marqueetwo from "@/components/templates/japanese-yakitori-restaurant-website-hibana/MarqueeTwo";
import Stopby from "@/components/templates/japanese-yakitori-restaurant-website-hibana/StopBy";
import Footer from "@/components/templates/japanese-yakitori-restaurant-website-hibana/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <Marquee />
      <Thetare />
      <Featuredin />
      <Skewerlist />
      <Ourroots />
      <Reviews />
      <Marqueetwo />
      <Stopby />
      <Footer />
    </main>
  );
}
