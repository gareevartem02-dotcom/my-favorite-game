import Header from '@/components/Header';
import BrawlerCard from '@/components/BrawlerCard';
import { brawlers as brawlerData, tips, news } from '@/data';

const whyReasons = [
  {
    icon: '⚡',
    title: 'Быстрые матчи',
    text: 'Раунд занимает пару минут — идеально размяться в перерыве или затянуть вечерний марафон с друзьями.',
  },
  {
    icon: '🎨',
    title: 'Яркий стиль',
    text: 'Каждый бравлер — характер: смешной, дерзкий, запоминающийся. Карты и скины радуют глаз и не дают заскучать.',
  },
  {
    icon: '🎮',
    title: 'Режимы на любой вкус',
    text: 'Захват кристаллов, шоу-даун, осада, футбол — скучно не бывает, каждый режим учится играть по-новому.',
  },
  {
    icon: '🤝',
    title: 'Друзья и команда',
    text: 'Бравл собирает клуб, где играют вместе, делятся тактиками и болеют друг за друга в клубных лигах.',
  },
];

export default function App() {
  return (
    <div className="min-h-screen">
      <Header />

      <main>
        <section id="home" className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24">
          <div className="container-x grid items-center gap-10 lg:grid-cols-2">
            <div className="animate-pop">
              <span className="chip mb-4">Фан-сайт игрока Brawl Stars</span>
              <h1 className="font-display text-4xl leading-tight text-white sm:text-5xl lg:text-6xl">
                БРАВЛ <span className="text-brawlyellow">ЗОНА</span>
              </h1>
              <p className="mt-4 max-w-md text-lg leading-relaxed text-slate-300">
                Мой личный сайт о любимой игре: любимые бравлеры, честные советы для новичков и
                свежие новости обновлений.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#brawlers" className="btn-yellow">
                  Смотреть бравлеров
                </a>
                <a
                  href="#tips"
                  className="inline-flex items-center gap-2 rounded-xl border border-brawlteal/50 bg-brawlteal/10 px-5 py-3 font-extrabold text-brawlteal transition-all duration-200 hover:bg-brawlteal/20 hover:-translate-y-0.5"
                >
                  Советы новичкам
                </a>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-brawlyellow/20 via-transparent to-brawlteal/20 blur-2xl" />
              <img
                src="https://images.pexels.com/photos/9071735/pexels-photo-9071735.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
                alt="Геймер играет в турнире при неоновом свете"
                className="relative w-full rounded-3xl border border-white/10 shadow-2xl shadow-black/50 object-cover aspect-[4/3]"
                loading="eager"
              />
              <div className="absolute -bottom-5 -left-3 animate-floaty rounded-2xl border border-white/10 bg-night-900/95 px-4 py-3 shadow-xl shadow-black/40 sm:-left-6">
                <p className="text-xs font-bold text-slate-400">Кубков собрано</p>
                <p className="font-display text-2xl text-brawlyellow">42 500+</p>
              </div>
            </div>
          </div>
        </section>

        <section id="brawlers" className="py-16 sm:py-24">
          <div className="container-x">
            <div className="mb-10 text-center">
              <h2 className="section-title">Любимые бравлеры</h2>
              <p className="mx-auto mt-3 max-w-xl text-slate-300">
                Шестёрка, с которой я играю чаще всего — от верной Шелли до скользкого Леона.
              </p>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {brawlerData.map((b) => (
                <BrawlerCard key={b.name} brawler={b} />
              ))}
            </div>
          </div>
        </section>

        <section id="why" className="py-16 sm:py-24">
          <div className="container-x grid items-center gap-10 lg:grid-cols-2">
            <div className="relative order-2 lg:order-1">
              <img
                src="https://images.pexels.com/photos/7862673/pexels-photo-7862673.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
                alt="Двое друзей играют в соревновательный матч"
                className="w-full rounded-3xl border border-white/10 object-cover aspect-[4/3] shadow-2xl shadow-black/50"
                loading="lazy"
              />
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="section-title">Почему мне нравится эта игра</h2>
              <p className="mt-4 leading-relaxed text-slate-300">
                Brawl Stars — та редкая игра, где за пять минут успеваешь и посмеяться, и понервничать,
                и порадоваться победе с друзьями.
              </p>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {whyReasons.map((r) => (
                  <div
                    key={r.title}
                    className="card p-4 transition-transform duration-300 hover:-translate-y-1"
                  >
                    <span className="text-2xl">{r.icon}</span>
                    <h3 className="mt-2 font-display text-base text-brawlyellow-soft">{r.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-300">{r.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="tips" className="py-16 sm:py-24">
          <div className="container-x">
            <div className="mb-10 text-center">
              <h2 className="section-title">Советы для новичков</h2>
              <p className="mx-auto mt-3 max-w-xl text-slate-300">
                Шесть простых правил, которые сразу поднимут твою игру — проверено на себе.
              </p>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {tips.map((t, i) => (
                <div
                  key={t.title}
                  className="card group relative overflow-hidden p-5 transition-all duration-300 hover:-translate-y-1 hover:border-brawlyellow/50"
                >
                  <span className="absolute -right-2 -top-4 font-display text-7xl text-white/5 transition-colors group-hover:text-brawlyellow/10">
                    {i + 1}
                  </span>
                  <span className="text-3xl">{t.icon}</span>
                  <h3 className="mt-3 font-display text-lg text-brawlyellow-soft">{t.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">{t.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="news" className="py-16 sm:py-24">
          <div className="container-x">
            <div className="mb-10 text-center">
              <h2 className="section-title">Новости обновлений</h2>
              <p className="mx-auto mt-3 max-w-xl text-slate-300">
                Следить за сезонами, балансом и новыми режимами — половина удовольствия.
              </p>
            </div>
            <div className="grid gap-5 md:grid-cols-3">
              {news.map((n) => (
                <article
                  key={n.title}
                  className="card group flex flex-col p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brawlteal/50"
                >
                  <div className="flex items-center justify-between">
                    <span className="chip">{n.tag}</span>
                    <time className="text-xs font-bold text-slate-400">{n.date}</time>
                  </div>
                  <h3 className="mt-4 font-display text-xl leading-snug text-white group-hover:text-brawlteal transition-colors">
                    {n.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">{n.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-night-900/60 py-10">
        <div className="container-x flex flex-col items-center gap-3 text-center">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-brawlyellow text-lg">⭐</span>
          <p className="font-display text-lg text-white">
            BRAWL <span className="text-brawlyellow">ZONE</span>
          </p>
          <p className="max-w-md text-sm leading-relaxed text-slate-400">
            Неофициальный фан-сайт. Brawl Stars — товарный знак Supercell. Supercell не спонсирует и
            не поддерживает этот сайт.
          </p>
        </div>
      </footer>
    </div>
  );
}
