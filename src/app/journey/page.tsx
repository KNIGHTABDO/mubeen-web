import { AmbientVideoShell } from "@/components/ambient-video-shell";
import { JourneyClient } from "@/components/journey-client";
import { SiteNav } from "@/components/site-nav";

export default function JourneyPage() {
  return (
    <AmbientVideoShell>
      <SiteNav ctaHref="/" ctaLabel="Back Home" />
      <main className="flex flex-1 flex-col">
        <JourneyClient />
      </main>
    </AmbientVideoShell>
  );
}
