import { GeneratedSite } from "@/lib/generator";
import { cn } from "@/lib/utils";
import { Compass, FileText } from "lucide-react";

type PageNavigatorProps = {
  site: GeneratedSite | null;
  activePageId?: string;
  onSelect: (pageId: string) => void;
};

export default function PageNavigator({
  site,
  activePageId,
  onSelect,
}: PageNavigatorProps) {
  if (!site) {
    return (
      <div className="rounded-2xl border border-dashed border-zinc-900/10 p-6 text-sm text-zinc-500 dark:border-white/10 dark:text-zinc-400">
        <p className="flex items-center gap-2 font-medium text-zinc-600 dark:text-zinc-200">
          <Compass className="h-4 w-4" />
          Architecture preview
        </p>
        <p className="mt-2 text-xs">
          We map your IA across home, story, conversion, and expansion
          pages—including CTA strategies and section composition.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-xs font-semibold uppercase text-zinc-500 dark:text-zinc-400">
          Page architecture
        </p>
        <span className="text-xs text-zinc-500 dark:text-zinc-400">
          {site.pages.length} pages
        </span>
      </div>
      <div className="space-y-2">
        {site.pages.map((page) => {
          const isActive = page.id === activePageId;
          return (
            <button
              key={page.id}
              onClick={() => onSelect(page.id)}
              className={cn(
                "group w-full rounded-2xl border px-4 py-3 text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/70",
                isActive
                  ? "border-indigo-500/60 bg-indigo-500/5 text-indigo-600 dark:border-indigo-400/60 dark:bg-indigo-500/10 dark:text-indigo-200"
                  : "border-zinc-900/10 bg-white/60 text-zinc-600 hover:border-indigo-400/40 hover:bg-indigo-500/5 hover:text-indigo-500 dark:border-white/10 dark:bg-zinc-900/30 dark:text-zinc-300"
              )}
            >
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium text-zinc-800 transition dark:text-zinc-100">
                  {page.name}
                </span>
                <FileText className="h-4 w-4 opacity-60" />
              </div>
              <p className="mt-1 text-xs leading-relaxed text-zinc-500 transition group-hover:text-zinc-700 dark:text-zinc-400">
                {page.headline}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
}
