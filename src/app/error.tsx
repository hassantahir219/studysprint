"use client"; // Error boundaries must be Client Components

export default function Error({ retry }: { error: unknown; retry: () => void }) {
  return (
    <main className="mx-auto flex w-full max-w-xl flex-col gap-4 px-4 py-12">
      <h1 className="text-2xl font-semibold">Something went wrong</h1>
      <p className="text-neutral-500">We couldn&apos;t load your decks.</p>
      <button
        type="button"
        onClick={() => retry()}
        className="self-start rounded-md bg-neutral-900 px-4 py-2 text-white dark:bg-neutral-100 dark:text-neutral-900"
      >
        Try again
      </button>
    </main>
  );
}
