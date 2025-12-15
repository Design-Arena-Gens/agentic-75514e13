import Builder from "@/components/builder/Builder";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-gradient-to-br from-zinc-100 via-white to-zinc-200 text-zinc-900 dark:from-zinc-950 dark:via-zinc-900 dark:to-black">
      <div className="pointer-events-none absolute inset-x-0 top-20 mx-auto h-[620px] max-w-5xl bg-gradient-to-br from-indigo-500/15 via-fuchsia-500/10 to-cyan-500/15 blur-3xl" />
      <main className="relative mx-auto flex min-h-screen w-full max-w-[1320px] flex-col px-6 pb-16 pt-16 sm:px-8 lg:px-12">
        <Builder />
      </main>
    </div>
  );
}
