"use client";

import { useCallback, useMemo, useState } from "react";
import {
  GeneratedPage,
  GeneratedSite,
  generateSiteFromPrompt,
} from "@/lib/generator";
import { promptExamples } from "@/lib/examples";
import { cn } from "@/lib/utils";
import { Loader2, Palette, Sparkles, Stars } from "lucide-react";
import PageNavigator from "../site/PageNavigator";
import SitePreview from "../site/SitePreview";
import SiteSummary from "./SiteSummary";

export default function Builder() {
  const [prompt, setPrompt] = useState("");
  const [site, setSite] = useState<GeneratedSite | null>(null);
  const [activePageId, setActivePageId] = useState<string>();
  const [isGenerating, setIsGenerating] = useState(false);

  const activePage: GeneratedPage | undefined = useMemo(() => {
    if (!site) return undefined;
    if (activePageId) {
      return site.pages.find((page) => page.id === activePageId);
    }
    return site.pages[0];
  }, [site, activePageId]);

  const handleGenerate = useCallback(
    async (incomingPrompt?: string) => {
      const nextPrompt = (incomingPrompt ?? prompt).trim();
      if (!nextPrompt.length) return;
      setIsGenerating(true);
      try {
        await new Promise((resolve) => setTimeout(resolve, 320));
        const result = generateSiteFromPrompt(nextPrompt);
        setSite(result);
        setActivePageId(result.pages[0]?.id);
      } finally {
        setIsGenerating(false);
      }
    },
    [prompt]
  );

  const handleExampleClick = useCallback(
    (value: string) => {
      setPrompt(value);
      void handleGenerate(value);
    },
    [handleGenerate]
  );

  return (
    <div className="mx-auto flex w-full max-w-[1200px] flex-1 flex-col gap-12 pb-16">
      <header className="mt-10 space-y-6 rounded-3xl border border-zinc-900/10 bg-white/90 p-10 shadow-[0_20px_45px_-25px_rgba(15,23,42,0.45)] dark:border-white/10 dark:bg-zinc-950/80 dark:text-zinc-100">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-zinc-900/10 bg-zinc-900/5 px-3 py-1 text-xs font-medium uppercase tracking-wide text-zinc-700 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300">
              <Sparkles className="h-4 w-4" />
              Prompt-to-Website Builder
            </p>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight text-zinc-900 dark:text-white">
              Generate production-ready websites from natural language prompts.
            </h1>
            <p className="mt-3 max-w-2xl text-base text-zinc-600 dark:text-zinc-400">
              Describe your brand, product, or experience. Our generator maps
              narrative, visual language, and page architecture automatically.
              The output is structured, editable, and ready for integration.
            </p>
          </div>
          {site && (
            <div className="hidden rounded-2xl bg-gradient-to-br from-indigo-500/15 via-fuchsia-500/15 to-cyan-500/15 px-6 py-4 text-sm text-indigo-800 dark:text-indigo-100 lg:block">
              <p className="flex items-center gap-2 font-medium">
                <Stars className="h-4 w-4" />
                Latest build snapshot
              </p>
              <p className="mt-2 text-xs text-zinc-600 dark:text-zinc-300">
                {site.title}
              </p>
            </div>
          )}
        </div>
        <div
          id="generate"
          className="grid gap-6 rounded-2xl border border-zinc-900/10 bg-white/90 p-6 shadow-inner dark:border-white/10 dark:bg-zinc-900/60"
        >
          <label htmlFor="prompt" className="text-sm font-medium text-zinc-700 dark:text-zinc-200">
            Describe the website you need
          </label>
          <textarea
            id="prompt"
            value={prompt}
            onChange={(event) => setPrompt(event.target.value)}
            placeholder="Example: Build a sleek SaaS marketing site for a collaborative analytics platform serving enterprise product teams..."
            className="h-40 w-full resize-none rounded-2xl border border-zinc-900/10 bg-zinc-50/80 px-4 py-3 text-sm text-zinc-900 outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-500/20 dark:border-white/10 dark:bg-zinc-950/60 dark:text-white"
          />
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
              <Palette className="h-4 w-4" />
              {site ? site.palette.name : "AI drafts layout, tone, and styles intelligently"}
            </div>
            <button
              onClick={() => handleGenerate()}
              disabled={!prompt.trim().length || isGenerating}
              className={cn(
                "inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm font-medium transition",
                "bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-500 text-white shadow-lg shadow-indigo-500/25 hover:shadow-xl",
                isGenerating && "cursor-progress opacity-70"
              )}
            >
              {isGenerating ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Generating
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4" />
                  Generate website
                </>
              )}
            </button>
          </div>
        </div>
        <div className="flex flex-col gap-3">
          <p className="text-xs font-semibold uppercase text-zinc-500 dark:text-zinc-400">
            Example prompts
          </p>
          <div className="flex flex-wrap gap-3">
            {promptExamples.map((example) => (
              <button
                key={example.id}
                onClick={() => handleExampleClick(example.prompt)}
                className="group flex flex-1 min-w-[200px] flex-col items-start gap-1 rounded-2xl border border-zinc-900/10 bg-white/70 p-4 text-left transition hover:-translate-y-1 hover:border-indigo-500/50 hover:shadow-lg dark:border-white/10 dark:bg-zinc-900/60"
              >
                <span className="text-sm font-medium text-zinc-900 transition group-hover:text-indigo-500 dark:text-zinc-100">
                  {example.label}
                </span>
                <span className="text-xs text-zinc-500 dark:text-zinc-400">
                  {example.description}
                </span>
              </button>
            ))}
          </div>
        </div>
      </header>

      <main className="grid items-start gap-10 lg:grid-cols-[360px,1fr]">
        <aside className="space-y-6 rounded-3xl border border-zinc-900/10 bg-white/80 p-6 shadow-[0_20px_45px_-20px_rgba(15,23,42,0.45)] backdrop-blur-md dark:border-white/10 dark:bg-zinc-950/70">
          <SiteSummary site={site} />
          <div className="h-px w-full bg-gradient-to-r from-transparent via-zinc-900/10 to-transparent dark:via-white/10" />
          <PageNavigator
            site={site}
            activePageId={activePage?.id}
            onSelect={(pageId) => setActivePageId(pageId)}
          />
        </aside>
        <section
          id="preview"
          className="min-h-[620px] rounded-3xl border border-zinc-900/10 bg-white/95 p-6 shadow-[0_20px_60px_-30px_rgba(15,23,42,0.6)] transition dark:border-white/10 dark:bg-zinc-900/80"
        >
          <SitePreview site={site} page={activePage} />
        </section>
      </main>
    </div>
  );
}
