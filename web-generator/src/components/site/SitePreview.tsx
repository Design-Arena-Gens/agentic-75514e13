import { GeneratedPage, GeneratedSite } from "@/lib/generator";
import { Route, Wand2 } from "lucide-react";
import SectionRenderer from "./SectionRenderer";

type SitePreviewProps = {
  site: GeneratedSite | null;
  page?: GeneratedPage;
};

export default function SitePreview({ site, page }: SitePreviewProps) {
  if (!site || !page) {
    return (
      <div className="flex h-full min-h-[520px] flex-col items-center justify-center rounded-2xl border border-dashed border-zinc-900/10 bg-zinc-50/60 text-center text-sm text-zinc-500 dark:border-white/10 dark:bg-zinc-900/30 dark:text-zinc-400">
        <div className="max-w-sm space-y-3 px-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-zinc-900/10 bg-white px-3 py-1 text-xs font-medium uppercase tracking-wide text-zinc-600 dark:border-white/10 dark:bg-zinc-900/60">
            <Wand2 className="h-4 w-4" />
            Awaiting prompt
          </div>
          <p className="text-base font-medium text-zinc-600 dark:text-zinc-200">
            Describe the experience
          </p>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            We generate a complete site map, sections, and tonal direction
            instantly. The preview mirrors the actual component architecture.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-full min-h-[620px] flex-col gap-6 rounded-2xl border border-zinc-900/10 bg-white/80 p-6 dark:border-white/10 dark:bg-zinc-950/60">
      <div className="flex flex-col gap-3 rounded-2xl border border-zinc-900/10 bg-white/40 p-5 dark:border-white/10 dark:bg-zinc-900/30">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div
              className="h-10 w-10 rounded-full border border-zinc-900/10 shadow-inner dark:border-white/10"
              style={{ background: site.palette.accent }}
            />
            <div>
              <p className="text-xs uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
                {site.brand}
              </p>
              <p className="text-lg font-semibold text-zinc-900 dark:text-white">
                {page.name}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 rounded-full border border-zinc-900/10 px-3 py-1 text-xs font-medium uppercase tracking-wide text-zinc-500 dark:border-white/10 dark:text-zinc-300">
            <Route className="h-4 w-4" />
            {page.route}
          </div>
        </div>
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          {page.purpose}
        </p>
      </div>
      <SectionRenderer palette={site.palette} sections={page.sections} />
    </div>
  );
}
