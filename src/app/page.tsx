"use client";

import Rail from "@/components/teaser/Rail";
import Chapter01Arrival from "@/components/teaser/Chapter01Arrival";
import Chapter02Idea from "@/components/teaser/Chapter02Idea";
import Chapter03Countdown from "@/components/teaser/Chapter03Countdown";
import Chapter04Location from "@/components/teaser/Chapter04Location";
import Chapter05Contact from "@/components/teaser/Chapter05Contact";
import WaterCursorEffects from "@/components/ui/WaterCursorEffects";

export default function Home() {
  const scrollToChapter = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="relative min-h-screen bg-foam text-navy selection:bg-aqua/20 selection:text-navy">
      <WaterCursorEffects />
      <Rail />
      <main>
        <Chapter01Arrival onScrollDown={() => scrollToChapter("idea")} />
        <Chapter02Idea />
        <Chapter03Countdown />
        <Chapter04Location />
        <Chapter05Contact />
      </main>
    </div>
  );
}
