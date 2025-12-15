import { ColorPalette, PageSection } from "@/lib/generator";
import { cn } from "@/lib/utils";
import {
  ArrowRight,
  BadgeCheck,
  Blocks,
  CalendarDays,
  Compass,
  Gem,
  Gauge,
  Layers,
  Palette,
  Quote,
  Sparkles,
  Workflow,
} from "lucide-react";

const iconComponents = {
  Sparkle: Sparkles,
  Blocks,
  Gauge,
  Layers,
  Workflow,
  Gem,
  Palette,
  Compass,
  Calendar: CalendarDays,
};

type SectionRendererProps = {
  sections: PageSection[];
  palette: ColorPalette;
};

export default function SectionRenderer({
  sections,
  palette,
}: SectionRendererProps) {
  return (
    <div className="relative space-y-6">
      {sections.map((section) => (
        <article
          key={section.id}
          className={cn(
            "rounded-3xl border border-zinc-900/10 bg-white/60 p-6 transition dark:border-white/10 dark:bg-zinc-900/40",
            section.type === "hero" && "p-10",
            section.type === "cta" && "p-10",
            section.type === "pricing" && "p-8"
          )}
        >
          {renderSection(section, palette)}
        </article>
      ))}
    </div>
  );
}

function renderSection(section: PageSection, palette: ColorPalette) {
  switch (section.type) {
    case "hero":
      return (
        <div
          className="relative overflow-hidden rounded-3xl border border-zinc-900/10 p-10 text-white shadow-2xl dark:border-white/10"
          style={{
            background: `linear-gradient(135deg, ${palette.primary}, ${palette.accent})`,
          }}
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.18),transparent)]" />
          <div className="relative max-w-2xl space-y-4">
            {section.eyebrow && (
              <p className="text-xs uppercase tracking-[0.45em] text-white/80">
                {section.eyebrow}
              </p>
            )}
            <h2 className="text-4xl font-semibold leading-tight">
              {section.heading}
            </h2>
            {section.subheading && (
              <p className="text-lg text-white/80">{section.subheading}</p>
            )}
            {section.body && (
              <p className="max-w-xl text-sm text-white/70">{section.body}</p>
            )}
            <div className="flex flex-wrap gap-3 pt-2">
              {section.primaryCta && (
                <a
                  href={section.primaryCta.href}
                  className="inline-flex items-center gap-2 rounded-full bg-white/15 px-5 py-2 text-sm font-medium text-white transition hover:bg-white/25"
                >
                  {section.primaryCta.label}
                  <ArrowRight className="h-4 w-4" />
                </a>
              )}
              {section.secondaryCta && (
                <a
                  href={section.secondaryCta.href}
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-sm text-white/80 transition hover:bg-white/10"
                >
                  {section.secondaryCta.label}
                </a>
              )}
            </div>
          </div>
        </div>
      );
    case "features":
      return (
        <section className="space-y-6">
          <HeaderBlock section={section} />
          <div className="grid gap-4 md:grid-cols-2">
            {(section.items ?? []).map((item) => {
              const Icon =
                (item.icon &&
                  iconComponents[
                    item.icon as keyof typeof iconComponents
                  ]) ||
                Sparkles;
              return (
                <div
                  key={item.id}
                  className="rounded-2xl border border-zinc-900/10 bg-white/70 p-5 transition hover:-translate-y-1 hover:bg-white dark:border-white/10 dark:bg-zinc-900/50"
                >
                  <div className="mb-3 flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-zinc-900/10 bg-white text-indigo-500 dark:border-white/10 dark:bg-zinc-900/70 dark:text-indigo-300">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-zinc-900 dark:text-white">
                        {item.label}
                      </p>
                      {item.sublabel && (
                        <p className="text-xs text-zinc-500 dark:text-zinc-400">
                          {item.sublabel}
                        </p>
                      )}
                    </div>
                  </div>
                  {item.description && (
                    <p className="text-sm text-zinc-600 dark:text-zinc-400">
                      {item.description}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      );
    case "stats":
      return (
        <section className="space-y-6">
          <HeaderBlock section={section} />
          <div className="grid gap-4 md:grid-cols-3">
            {(section.items ?? []).map((item) => (
              <div
                key={item.id}
                className="rounded-2xl border border-zinc-900/10 bg-white/70 p-5 text-center dark:border-white/10 dark:bg-zinc-900/50"
              >
                <p className="text-xs uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
                  {item.label}
                </p>
                <p
                  className="mt-3 text-3xl font-semibold"
                  style={{ color: palette.primary }}
                >
                  {item.metric}
                </p>
                {item.description && (
                  <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                    {item.description}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      );
    case "testimonials":
      return (
        <section className="space-y-6">
          <HeaderBlock section={section} />
          <div className="grid gap-4 md:grid-cols-3">
            {(section.items ?? []).map((item) => (
              <figure
                key={item.id}
                className="relative h-full rounded-2xl border border-zinc-900/10 bg-white p-5 text-left shadow-sm dark:border-white/10 dark:bg-zinc-900/50"
              >
                <Quote
                  className="absolute -left-3 -top-3 h-7 w-7 rounded-full border border-zinc-900/10 bg-white/90 p-1 text-zinc-400 dark:border-white/10 dark:bg-zinc-900/70"
                />
                <blockquote className="mt-3 text-sm text-zinc-600 dark:text-zinc-300">
                  {item.description}
                </blockquote>
                <figcaption className="mt-4 text-xs font-medium text-zinc-500 dark:text-zinc-400">
                  {item.label}
                  <span className="block text-[11px] font-normal uppercase tracking-widest text-zinc-400 dark:text-zinc-500">
                    {item.sublabel}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      );
    case "pricing":
      return (
        <section className="space-y-6">
          <HeaderBlock section={section} />
          <div className="grid gap-4 md:grid-cols-3">
            {(section.items ?? []).map((item, index) => (
              <div
                key={item.id}
                className={cn(
                  "rounded-3xl border bg-white/70 p-6 shadow-sm transition hover:-translate-y-1 dark:border-white/10 dark:bg-zinc-900/50",
                  index === 1 &&
                    "border-indigo-300/60 bg-gradient-to-b from-indigo-500/8 to-white dark:from-indigo-500/10"
                )}
              >
                <p className="text-xs uppercase tracking-[0.35em] text-zinc-500 dark:text-zinc-400">
                  {item.label}
                </p>
                {item.sublabel && (
                  <p className="mt-3 text-2xl font-semibold text-zinc-900 dark:text-white">
                    {item.sublabel}
                  </p>
                )}
                {item.description && (
                  <p className="mt-4 text-sm text-zinc-600 dark:text-zinc-400">
                    {item.description}
                  </p>
                )}
                <button className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full border border-zinc-900/10 px-4 py-2 text-sm font-medium text-zinc-700 transition hover:border-indigo-400/60 hover:text-indigo-500 dark:border-white/10 dark:text-zinc-200">
                  Get started
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </section>
      );
    case "faq":
      return (
        <section className="space-y-6">
          <HeaderBlock section={section} />
          <div className="space-y-3">
            {(section.items ?? []).map((item) => (
              <details
                key={item.id}
                className="group rounded-2xl border border-zinc-900/10 bg-white/70 p-5 transition hover:border-indigo-400/40 dark:border-white/10 dark:bg-zinc-900/40"
              >
                <summary className="flex cursor-pointer items-center justify-between text-sm font-medium text-zinc-700 outline-none transition group-open:text-indigo-500 dark:text-zinc-200">
                  {item.label}
                  <BadgeCheck className="h-4 w-4 text-indigo-400 opacity-0 transition group-open:opacity-100" />
                </summary>
                {item.description && (
                  <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-400">
                    {item.description}
                  </p>
                )}
              </details>
            ))}
          </div>
        </section>
      );
    case "cta":
      return (
        <section
          className="rounded-3xl p-10 text-center text-white shadow-lg"
          style={{
            background: `linear-gradient(135deg, ${palette.primary}, ${palette.accent})`,
          }}
        >
          <HeaderBlock section={section} isLight />
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            {section.primaryCta && (
              <a
                href={section.primaryCta.href}
                className="inline-flex items-center gap-2 rounded-full bg-white/15 px-5 py-2 text-sm font-medium text-white transition hover:bg-white/25"
              >
                {section.primaryCta.label}
                <ArrowRight className="h-4 w-4" />
              </a>
            )}
            {section.secondaryCta && (
              <a
                href={section.secondaryCta.href}
                className="inline-flex items-center gap-2 rounded-full border border-white/30 px-4 py-2 text-sm text-white/90 transition hover:bg-white/10"
              >
                {section.secondaryCta.label}
              </a>
            )}
          </div>
        </section>
      );
    case "process":
      return (
        <section className="space-y-6">
          <HeaderBlock section={section} />
          <ol className="space-y-4">
            {(section.items ?? []).map((item, index) => (
              <li
                key={item.id}
                className="flex items-start gap-4 rounded-2xl border border-zinc-900/10 bg-white/70 p-5 dark:border-white/10 dark:bg-zinc-900/40"
              >
                <span
                  className="flex h-9 w-9 items-center justify-center rounded-full text-sm font-semibold text-white"
                  style={{ background: palette.secondary }}
                >
                  {index + 1}
                </span>
                <div>
                  <p className="text-sm font-semibold text-zinc-800 dark:text-white">
                    {item.label}
                  </p>
                  {item.description && (
                    <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                      {item.description}
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </section>
      );
    case "gallery":
      return (
        <section className="space-y-6">
          <HeaderBlock section={section} />
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
            {(section.items ?? []).map((item) => (
              <div
                key={item.id}
                className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-zinc-900/10 bg-gradient-to-br from-zinc-100 via-white to-zinc-50 p-4 text-sm text-zinc-700 dark:border-white/10 dark:from-zinc-900 dark:via-zinc-950 dark:to-zinc-900/60"
              >
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(148,163,184,0.25),transparent_70%)]" />
                <div className="relative flex flex-col justify-end">
                  <p className="font-medium text-zinc-800 dark:text-zinc-100">
                    {item.label}
                  </p>
                  {item.sublabel && (
                    <p className="text-xs text-zinc-500 dark:text-zinc-400">
                      {item.sublabel}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      );
    case "contact":
      return (
        <section className="space-y-6">
          <HeaderBlock section={section} />
          <div className="grid gap-4 md:grid-cols-3">
            {(section.items ?? []).map((item) => (
              <div
                key={item.id}
                className="rounded-2xl border border-zinc-900/10 bg-white/70 p-5 dark:border-white/10 dark:bg-zinc-900/40"
              >
                <p className="text-sm font-semibold text-zinc-800 dark:text-zinc-100">
                  {item.label}
                </p>
                {item.sublabel && (
                  <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                    {item.sublabel}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      );
    case "split":
      return (
        <section className="grid gap-6 md:grid-cols-2 md:items-center">
          <div className="space-y-4">
            <HeaderBlock section={section} />
            {section.body && (
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                {section.body}
              </p>
            )}
            {section.primaryCta && (
              <a
                href={section.primaryCta.href}
                className="inline-flex items-center gap-2 rounded-full border border-zinc-900/10 px-4 py-2 text-sm font-medium text-zinc-700 hover:border-indigo-400/40 hover:text-indigo-500 dark:border-white/10 dark:text-zinc-200"
              >
                {section.primaryCta.label}
                <ArrowRight className="h-4 w-4" />
              </a>
            )}
          </div>
          <div className="relative h-48 rounded-3xl border border-zinc-900/10 bg-gradient-to-br from-zinc-100 via-white to-zinc-50 dark:border-white/10 dark:from-zinc-900 dark:to-zinc-950">
            <div className="absolute inset-0 flex items-center justify-center text-xs uppercase tracking-[0.45em] text-zinc-400 dark:text-zinc-600">
              {section.media?.description ?? "Editorial storytelling frame"}
            </div>
          </div>
        </section>
      );
    case "content":
      return (
        <section className="space-y-6">
          <HeaderBlock section={section} />
          {section.body && (
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              {section.body}
            </p>
          )}
          {(section.items ?? []).length > 0 && (
            <ul className="grid gap-4 md:grid-cols-2">
              {section.items?.map((item) => (
                <li
                  key={item.id}
                  className="rounded-2xl border border-zinc-900/10 bg-white/70 p-4 dark:border-white/10 dark:bg-zinc-900/40"
                >
                  <p className="text-sm font-semibold text-zinc-800 dark:text-white">
                    {item.label}
                  </p>
                  {item.description && (
                    <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                      {item.description}
                    </p>
                  )}
                </li>
              ))}
            </ul>
          )}
        </section>
      );
    default:
      return (
        <section className="space-y-4">
          <HeaderBlock section={section} />
          {section.body && (
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              {section.body}
            </p>
          )}
        </section>
      );
  }
}

function HeaderBlock({
  section,
  isLight = false,
}: {
  section: PageSection;
  isLight?: boolean;
}) {
  return (
    <div className="space-y-3">
      {section.eyebrow && (
        <p
          className={cn(
            "text-xs uppercase tracking-[0.35em]",
            isLight ? "text-white/75" : "text-zinc-500 dark:text-zinc-400"
          )}
        >
          {section.eyebrow}
        </p>
      )}
      <h3
        className={cn(
          "text-2xl font-semibold text-zinc-900 dark:text-zinc-100",
          isLight && "text-white"
        )}
      >
        {section.heading}
      </h3>
      {section.body && (
        <p
          className={cn(
            "max-w-2xl text-sm text-zinc-600 dark:text-zinc-400",
            isLight && "text-white/75"
          )}
        >
          {section.body}
        </p>
      )}
    </div>
  );
}
