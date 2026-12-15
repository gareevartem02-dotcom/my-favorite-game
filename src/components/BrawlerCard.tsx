import { Brawler } from '@/data';

const accentStyles: Record<Brawler['accent'], { ring: string; bar: string }> = {
  yellow: { ring: 'hover:border-brawlyellow/60', bar: 'bg-brawlyellow' },
  teal: { ring: 'hover:border-brawlteal/60', bar: 'bg-brawlteal' },
  red: { ring: 'hover:border-brawlred/60', bar: 'bg-brawlred' },
};

export default function BrawlerCard({ brawler }: { brawler: Brawler }) {
  const accent = accentStyles[brawler.accent];

  return (
    <article
      className={`card group p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/40 ${accent.ring}`}
    >
      <div className="flex items-start gap-4">
        <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-night-800 text-3xl transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
          {brawler.emoji}
        </div>
        <div className="min-w-0">
          <h3 className="font-display text-xl text-white">{brawler.name}</h3>
          <p className="text-sm font-bold text-slate-400">
            {brawler.role} · {brawler.rarity}
          </p>
        </div>
      </div>

      <p className="mt-4 text-sm leading-relaxed text-slate-300">{brawler.description}</p>

      <div className="mt-4 space-y-2">
        {brawler.stats.map((s) => (
          <div key={s.label} className="flex items-center gap-3">
            <span className="w-16 shrink-0 text-xs font-bold text-slate-400">{s.label}</span>
            <div className="h-2 flex-1 overflow-hidden rounded-full bg-night-800">
              <div
                className={`h-full rounded-full transition-all duration-500 ${accent.bar}`}
                style={{ width: `${(s.value / 5) * 100}%` }}
              />
            </div>
            <span className="w-4 text-right text-xs font-bold text-slate-400">{s.value}</span>
          </div>
        ))}
      </div>
    </article>
  );
}
