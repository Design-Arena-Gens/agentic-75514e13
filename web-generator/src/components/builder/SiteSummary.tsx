import { GeneratedSite } from "@/lib/generator";
import { cn } from "@/lib/utils";

type SiteSummaryProps = {
  site: GeneratedSite | null;
};

export default function SiteSummary({ site }: SiteSummaryProps) {
  if (!site) {
    return (
      <div className="rounded-2xl border border-dashed border-zinc-900/10 bg-white/60 p-6 text-sm text-zinc-500 dark:border-white/10 dark:bg-zinc-900/30 dark:text-zinc-400">
        <p className="font-medium text-zinc-700 dark:text-zinc-200">
          Awaiting a prompt
        </p>
        <p className="mt-2 text-xs">
          Describe the brand, audience, and tone. We will map a complete website
          architecture with sections, messaging, and design direction.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
          Build synopsis
        </p>
        <h2 className="mt-2 text-lg font-semibold text-zinc-900 dark:text-zinc-100">
          {site.brand}
        </h2>
        <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
          {site.description}
        </p>
      </div>
      <dl className="grid grid-cols-1 gap-3 text-xs text-zinc-600 dark:text-zinc-400">
        <div className="rounded-2xl border border-zinc-900/10 bg-white/60 p-3 dark:border-white/10 dark:bg-zinc-900/30">
          <dt className="font-medium text-zinc-700 dark:text-zinc-200">
            Audience
          </dt>
          <dd className="mt-1 text-[0.8rem]">{site.audience}</dd>
        </div>
        <div className="rounded-2xl border border-zinc-900/10 bg-white/60 p-3 dark:border-white/10 dark:bg-zinc-900/30">
          <dt className="font-medium text-zinc-700 dark:text-zinc-200">
            Tone
          </dt>
          <dd className="mt-1 text-[0.8rem] capitalize">{site.tone}</dd>
        </div>
        <div className="rounded-2xl border border-zinc-900/10 bg-white/60 p-3 dark:border-white/10 dark:bg-zinc-900/30">
          <dt className="font-medium text-zinc-700 dark:text-zinc-200">
            Story
          </dt>
          <dd className="mt-1 text-[0.8rem]">{site.problem}</dd>
        </div>
        <div className="rounded-2xl border border-zinc-900/10 bg-white/60 p-3 dark:border-white/10 dark:bg-zinc-900/30">
          <dt className="font-medium text-zinc-700 dark:text-zinc-200">
            Solution
          </dt>
          <dd className="mt-1 text-[0.8rem]">{site.solution}</dd>
        </div>
      </dl>
      <div>
        <p className="text-xs font-medium uppercase text-zinc-500 dark:text-zinc-400">
          Palette — {site.palette.name}
        </p>
        <div className="mt-2 flex flex-wrap gap-2">
          {[
            site.palette.primary,
            site.palette.secondary,
            site.palette.accent,
            site.palette.surface,
            site.palette.muted,
          ].map((color, index) => (
            <div
              key={color}
              className={cn(
                "flex h-9 w-9 items-center justify-center rounded-full border border-black/5 text-[10px] uppercase tracking-tight text-white dark:border-white/10",
                index > 2 && "text-zinc-900"
              )}
              style={{ background: color }}
            >
              {index + 1}
            </div>
          ))}
        </div>
      </div>
      <div>
        <p className="text-xs font-medium uppercase text-zinc-500 dark:text-zinc-400">
          Keywords
        </p>
        <div className="mt-2 flex flex-wrap gap-2 text-[10px] uppercase tracking-widest">
          {site.keywords.slice(0, 8).map((keyword) => (
            <span
              key={keyword}
              className="rounded-full border border-zinc-900/10 bg-zinc-900/5 px-3 py-1 text-zinc-600 dark:border-white/10 dark:bg-zinc-900/40 dark:text-zinc-300"
            >
              {keyword}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
