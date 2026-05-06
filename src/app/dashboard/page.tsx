import { AmbientVideoShell } from "@/components/ambient-video-shell";
import { DashboardClient } from "@/components/dashboard-client";
import { SiteNav } from "@/components/site-nav";

export default function DashboardPage() {
  return (
    <AmbientVideoShell>
      <SiteNav ctaHref="/" ctaLabel="Back Home" />
      <main className="flex flex-1 flex-col">
        <DashboardClient />
      </main>
    </AmbientVideoShell>
  );
}
