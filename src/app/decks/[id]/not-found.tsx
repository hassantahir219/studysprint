import Link from "next/link";

export default function DeckNotFound() {
  return (
    <main className="mx-auto flex w-full max-w-xl flex-col gap-4 px-4 py-12">
      <h1 className="text-2xl font-semibold">Deck not found</h1>
      <p className="text-neutral-500">This deck doesn&apos;t exist.</p>
      <Link href="/" className="text-sm hover:underline">
        ← All decks
      </Link>
    </main>
  );
}
