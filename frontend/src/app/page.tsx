import MasonryFeed from "@/components/MasonryFeed";

export default function Home() {
  return (
    <div className="space-y-6">
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-pink-500 via-rose-500 to-orange-400 p-8 text-white shadow-lg">
        <div className="absolute -top-8 -right-8 h-32 w-32 rounded-full bg-white/20 blur-2xl" />
        <div className="absolute -bottom-10 left-20 h-28 w-28 rounded-full bg-white/15 blur-2xl" />
        <h1 className="text-3xl font-bold md:text-4xl">Discover and save visual ideas</h1>
        <p className="mt-2 max-w-2xl text-sm md:text-base">
          Explore design, art, food, travel and more through a modern Pinterest-inspired feed.
        </p>
        <p className="mt-4 inline-block rounded-full bg-white/20 px-3 py-1 text-xs font-medium">
          Trending today: interiors, posters, travel boards
        </p>
      </section>
      <MasonryFeed />
    </div>
  );
}
