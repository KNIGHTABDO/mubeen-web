import { AmbientVideoShell } from "@/components/ambient-video-shell";
import { HeroHome } from "@/components/hero-home";
import { SiteNav } from "@/components/site-nav";

export default function Home() {
  return (
    <AmbientVideoShell>
      <SiteNav ctaHref="/journey" ctaLabel="Begin Journey" />
      <main className="flex flex-1 flex-col">
        <HeroHome />
      </main>
    </AmbientVideoShell>
  );
}
