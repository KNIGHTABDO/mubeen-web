import type { ReactNode } from "react";

const HERO_VIDEO_URL =
  "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4";

type AmbientVideoShellProps = {
  children: ReactNode;
  gradient?: string;
};

export function AmbientVideoShell({
  children,
  gradient = "from-black/84 via-black/62 to-black/86",
}: AmbientVideoShellProps) {
  return (
    <div className="hero-grid page-noise min-h-[100dvh] overflow-hidden bg-[var(--background)]">
      <video
        autoPlay
        loop
        muted
        playsInline
        className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover opacity-45"
        src={HERO_VIDEO_URL}
      />
      <div
        className={`absolute inset-0 z-0 bg-gradient-to-b ${gradient}`}
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.12),transparent_26%),radial-gradient(circle_at_bottom_right,rgba(255,255,255,0.08),transparent_24%)]"
        aria-hidden="true"
      />
      <div className="relative z-10 flex min-h-[100dvh] flex-col">{children}</div>
    </div>
  );
}

