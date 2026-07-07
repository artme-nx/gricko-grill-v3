import { SiteHeader } from "@/components/site-header";
import { RevealInit } from "@/components/reveal-init";

const IMG = {
  hero: "https://images.unsplash.com/photo-1627947063935-55577ec3c2e1",
  skewerPlate: "https://images.unsplash.com/photo-1603360946369-dc9bb6258143",
  sausageGrill: "https://images.unsplash.com/photo-1533036126113-bed9f8f00b33",
  burger: "https://images.unsplash.com/photo-1619683257530-67fc2650a2f9",
  veggiesPlate: "https://images.unsplash.com/photo-1561626423-a51b45aef0a1",
  storyHands: "https://images.unsplash.com/photo-1632158930341-46604b637a0f",
  steakGrill: "https://images.unsplash.com/photo-1616252980327-ec70572e5df9",
  embersClose: "https://images.unsplash.com/photo-1622641146379-2672c7437900",
  tongsPeppers: "https://images.unsplash.com/photo-1626323107927-008ae2828ab6",
  coalsBurn: "https://images.unsplash.com/photo-1536096347608-f2d054f64a17",
  firepitNight: "https://images.unsplash.com/photo-1503773222577-b171024da4b8",
  colorfulSkewers: "https://images.unsplash.com/photo-1705359573325-f2006d5e459f",
  baklava: "https://images.unsplash.com/photo-1783199352933-1cbbc176eb0c",
};

function img(url: string, w: number, q = 80) {
  return `${url}?auto=format&fit=crop&w=${w}&q=${q}`;
}

const MENU = [
  {
    cat: "Ćevapi i ražnjići",
    image: IMG.skewerPlate,
    dishes: [
      { name: "Banjalučki ćevapi (10 kom)", desc: "Domaći ćevapi u toplom somunu, svježi luk i domaći ajvar." },
      { name: "Ljuti ćevapi", desc: "Ista receptura, jača verzija — za one koji vole pošten žar u ustima." },
      { name: "Ražnjići sa žara", desc: "Sočni komadi mesa na ražnju, marinirani po domaćem receptu." },
      { name: "Miješano meso za dvoje", desc: "Ćevapi, ražnjići i kobasica na jednom pladnju, za podijeliti." },
    ],
  },
  {
    cat: "S roštilja",
    image: IMG.sausageGrill,
    dishes: [
      { name: "Pljeskavica s roštilja", desc: "Velika, sočna pljeskavica, uz prilog po izboru." },
      { name: "Domaća kobasica", desc: "Dimljena kobasica pečena do hrskave korice." },
      { name: "Pileći file s žara", desc: "Mariniran pileći file, pečen do zlatne boje." },
      { name: "Miješani roštilj", desc: "Najbolje s vatre na jednom tanjuru, za prave gladne." },
    ],
  },
  {
    cat: "Burgeri i sendviči",
    image: IMG.burger,
    dishes: [
      { name: "Gričko burger", desc: "Domaća pljeskavica, sir, zelena salata i umak po izboru." },
      { name: "Kebab u lepinji", desc: "Meso s ražnja, svježi luk i domaći umak, sve u toploj lepinji." },
      { name: "Piletina u tortilji", desc: "Pileći file, salata i umak, umotano za brzi zalogaj." },
    ],
  },
  {
    cat: "Prilozi i za kraj",
    image: IMG.veggiesPlate,
    dishes: [
      { name: "Ajvar i kajmak", desc: "Domaći, uz topli somun s roštilja." },
      { name: "Pomfrit", desc: "Klasika uz svaki tanjur, hrskav i vruć." },
      { name: "Miješana salata", desc: "Svježe sezonsko povrće, jednostavno i pošteno." },
      { name: "Baklava", desc: "Orašasti plodovi, med i lisnato tijesto — sladak kraj obroka." },
    ],
  },
];

const GALLERY = [
  { src: IMG.steakGrill, alt: "Meso na roštilju iznad žara", tall: true },
  { src: IMG.embersClose, alt: "Žar i ugljen izbliza" },
  { src: IMG.tongsPeppers, alt: "Ražnjići i paprike na roštilju" },
  { src: IMG.coalsBurn, alt: "Užareni ugljen", wide: true },
  { src: IMG.colorfulSkewers, alt: "Marinirani ražnjići na žaru" },
  { src: IMG.firepitNight, alt: "Vatra navečer" },
  { src: IMG.baklava, alt: "Baklava, slatki kraj obroka" },
];

export default function Home() {
  return (
    <>
      <RevealInit />
      <SiteHeader />

      {/* HERO */}
      <section className="relative h-screen min-h-[640px] overflow-hidden flex items-end">
        <div className="absolute inset-0">
          <img
            id="heroImg"
            src={img(IMG.hero, 1900)}
            alt="Meso na roštilju u dimu i plamenu žive vatre"
            className="h-full w-full object-cover scale-[1.14] will-change-transform"
          />
          <div className="absolute inset-0" style={{ background: "var(--hero-vignette)" }} />
          <div className="absolute inset-0" style={{ background: "var(--hero-glow)" }} />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-20">
          <span className="text-label reveal block mb-5" style={{ color: "var(--ember)" }}>
            Zadar · Roštilj na živoj vatri
          </span>
          <h1
            className="font-display reveal max-w-[16ch] uppercase"
            style={{ fontSize: "var(--hero-title-size)", lineHeight: "var(--hero-title-leading)", color: "var(--foreground)" }}
          >
            Žar, dim i <span style={{ color: "var(--ember)" }}>vatra</span>.
          </h1>
          <p className="reveal mt-6 max-w-[44ch] text-[1.05rem]" style={{ color: "var(--ash-300, #C9BEAF)" }}>
            Ćevapi, ražnjići i pljeskavice, pečeni nad pravim ugljenom. Poštene porcije, poštene cijene — roštilj kakav se pamti, u srcu Zadra.
          </p>
          <div className="reveal mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#kontakt"
              className="rounded-[var(--radius)] px-8 py-4 text-[0.8rem] uppercase tracking-[0.12em] font-semibold transition-transform hover:-translate-y-0.5"
              style={{ background: "var(--ember)", color: "var(--button-primary-fg)" }}
            >
              Rezerviraj stol
            </a>
            <a
              href="#jelovnik"
              className="border-b pb-1 text-[0.9rem] transition-colors hover:text-[var(--ember)]"
              style={{ borderColor: "var(--surface-line)", color: "var(--foreground)" }}
            >
              Pogledaj jelovnik →
            </a>
          </div>
        </div>
      </section>

      {/* STATS / SOCIAL PROOF */}
      <div className="border-b" style={{ background: "var(--card)", borderColor: "var(--surface-line)" }}>
        <div className="mx-auto flex max-w-6xl flex-wrap justify-center gap-14 px-6 py-8 text-center">
          <div>
            <div className="font-display text-4xl" data-count="4.5" data-dec="1" style={{ color: "var(--foreground)" }}>
              4.5
            </div>
            <div className="text-label mt-1" style={{ color: "var(--muted-foreground)" }}>★ TripAdvisor ocjena</div>
          </div>
          <div>
            <div className="font-display text-4xl" data-count="541" data-suffix="+" style={{ color: "var(--foreground)" }}>
              541+
            </div>
            <div className="text-label mt-1" style={{ color: "var(--muted-foreground)" }}>Recenzija</div>
          </div>
          <div>
            <div className="font-display text-4xl" style={{ color: "var(--foreground)" }}>#18</div>
            <div className="text-label mt-1" style={{ color: "var(--muted-foreground)" }}>Od 292 restorana u Zadru</div>
          </div>
        </div>
      </div>

      {/* MANIFESTO */}
      <section className="py-28 text-center">
        <div className="mx-auto max-w-3xl px-6">
          <span className="text-label reveal block mb-6" style={{ color: "var(--ember)" }}>Naša filozofija</span>
          <p className="font-display reveal text-[clamp(1.6rem,3.2vw,2.5rem)] leading-snug uppercase" style={{ color: "var(--foreground)" }}>
            Vatra je naš majstor, žar naš sat —{" "}
            <span style={{ color: "var(--ember)" }}>bez prečaca, bez žurbe.</span>
          </p>
        </div>
      </section>

      {/* MENU */}
      <section id="jelovnik" className="py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="reveal mb-16 text-center">
            <span className="text-label block mb-4" style={{ color: "var(--ember)" }}>Jelovnik</span>
            <h2 className="font-display text-[clamp(2.1rem,4.2vw,3.2rem)] uppercase" style={{ color: "var(--foreground)" }}>
              S vatre i <span style={{ color: "var(--ember)" }}>žara</span>
            </h2>
          </div>

          <div className="flex flex-col gap-8">
            {MENU.map((group, i) => (
              <div
                key={group.cat}
                className={`reveal grid grid-cols-1 md:grid-cols-2 overflow-hidden rounded-[calc(var(--radius)*2)] ${
                  i % 2 === 1 ? "md:[&>div:first-child]:order-2" : ""
                }`}
                style={{ background: "var(--card)" }}
              >
                <div className="min-h-[280px] md:min-h-[360px] overflow-hidden">
                  <img src={img(group.image, 900)} alt={group.cat} className="h-full w-full object-cover" loading="lazy" />
                </div>
                <div className="flex flex-col justify-center p-9 md:p-12">
                  <div className="text-label mb-4" style={{ color: "var(--ember)" }}>{group.cat}</div>
                  <div className="flex flex-col">
                    {group.dishes.map((d) => (
                      <div key={d.name} className="border-b py-4 last:border-none" style={{ borderColor: "var(--surface-line)" }}>
                        <div className="font-display text-xl uppercase" style={{ color: "var(--foreground)" }}>{d.name}</div>
                        <div className="mt-1 text-[0.92rem]" style={{ color: "var(--muted-foreground)" }}>{d.desc}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STORY */}
      <section id="prica" className="py-24" style={{ background: "var(--card)" }}>
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-16 px-6 md:grid-cols-2">
          <div className="reveal h-[420px] md:h-[540px] overflow-hidden rounded-[calc(var(--radius)*2)]">
            <img src={img(IMG.storyHands, 1000)} alt="Ruka okreće meso na roštilju iznad žive vatre" className="h-full w-full object-cover" loading="lazy" />
          </div>
          <div>
            <span className="text-label reveal block mb-5" style={{ color: "var(--ember)" }}>Naša priča</span>
            <h2 className="font-display reveal text-[clamp(1.9rem,3.6vw,2.8rem)] mb-6 uppercase" style={{ color: "var(--foreground)" }}>
              Roštilj bez <span style={{ color: "var(--ember)" }}>prečaca</span>
            </h2>
            <p className="reveal mb-4 max-w-[46ch]" style={{ color: "var(--muted-foreground)" }}>
              Gričko Grill je mala, obiteljska roštiljarnica u Zadru — bez glamura, bez izmišljanja. Ćevapi se peku po receptu iz Banje Luke, nad pravim ugljenom, onako kako to rade generacije prije nas.
            </p>
            <p className="reveal mb-4 max-w-[46ch]" style={{ color: "var(--muted-foreground)" }}>
              Nema puno stolova ni velikih riječi — ima poštenih porcija, brze usluge i mirisa dima koji se osjeti već s ulice. Gosti nam se vraćaju jer znaju što dobivaju: pravu vatru i pravu cijenu.
            </p>
            <p className="reveal font-display uppercase text-lg" style={{ color: "var(--ember)" }}>
              — 4.5 ★ · 541 recenzija na TripAdvisoru
            </p>
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section id="galerija" className="py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="reveal mb-14 text-center">
            <span className="text-label block mb-4" style={{ color: "var(--ember)" }}>Galerija</span>
            <h2 className="font-display text-[clamp(2.1rem,4.2vw,3.2rem)] uppercase" style={{ color: "var(--foreground)" }}>
              Dim, žar i <span style={{ color: "var(--ember)" }}>vatra</span>
            </h2>
          </div>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {GALLERY.map((g) => (
              <figure
                key={g.src}
                className={`reveal overflow-hidden rounded-[var(--radius)] ${g.tall ? "row-span-2 min-h-[220px]" : "h-[220px]"} ${
                  g.wide ? "col-span-2" : ""
                }`}
              >
                <img src={img(g.src, 700)} alt={g.alt} className="h-full w-full object-cover" loading="lazy" />
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* LOCATION */}
      <section id="kontakt" className="py-24" style={{ background: "var(--card)" }}>
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-0 overflow-hidden rounded-[calc(var(--radius)*2)] md:grid-cols-2" style={{ background: "var(--background)" }}>
          <div className="p-9 md:p-14">
            <span className="text-label reveal block mb-5" style={{ color: "var(--ember)" }}>Posjetite nas</span>
            <h2 className="font-display reveal text-[clamp(1.9rem,3.6vw,2.8rem)] mb-8 uppercase" style={{ color: "var(--foreground)" }}>
              Tu smo, u <span style={{ color: "var(--ember)" }}>Zadru</span>
            </h2>

            <div className="reveal mb-6">
              <div className="text-label mb-2" style={{ color: "var(--ember)" }}>Adresa</div>
              <p style={{ color: "var(--muted-foreground)" }}>Ulica dr. Franje Tuđmana 54, 23000 Zadar</p>
            </div>

            <div className="reveal mb-6">
              <div className="text-label mb-2" style={{ color: "var(--ember)" }}>Rezervacije i narudžbe</div>
              <a href="tel:+38523305087" className="font-display text-2xl mt-1 inline-block uppercase" style={{ color: "var(--ember)" }}>
                +385 23 305 087
              </a>
            </div>

            <div className="reveal mb-8">
              <div className="text-label mb-2" style={{ color: "var(--ember)" }}>Radno vrijeme</div>
              <div className="flex justify-between max-w-[280px] border-b border-dotted py-1.5" style={{ borderColor: "var(--surface-line)", color: "var(--foreground)" }}>
                <span>Svaki dan</span><span>10:00 – 23:00</span>
              </div>
              <p className="mt-2 text-[0.82rem]" style={{ color: "var(--muted-foreground)" }}>
                Radno vrijeme se povremeno mijenja — za sigurno, nazovite prije dolaska.
              </p>
            </div>

            <a
              href="tel:+38523305087"
              className="reveal inline-block rounded-[var(--radius)] px-8 py-4 text-[0.8rem] uppercase tracking-[0.12em] font-semibold"
              style={{ background: "var(--ember)", color: "var(--button-primary-fg)" }}
            >
              Rezerviraj stol
            </a>
          </div>
          <div className="reveal min-h-[360px]">
            <iframe
              src="https://maps.google.com/maps?q=Gricko+Grill,+Ulica+dr.+Franje+Tu%C4%91mana+54,+Zadar&output=embed"
              loading="lazy"
              title="Gričko Grill — Zadar"
              className="h-full w-full min-h-[360px] border-0 grayscale-[15%]"
            />
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="pt-20 pb-9" style={{ background: "var(--char-950, #0F0C0A)" }}>
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-1 gap-12 pb-14 md:grid-cols-3">
            <div>
              <div className="font-display text-2xl mb-4 uppercase" style={{ color: "var(--foreground)" }}>
                Gričko <span style={{ color: "var(--ember)" }}>Grill</span>
              </div>
              <p className="max-w-[34ch] text-sm" style={{ color: "var(--muted-foreground)" }}>
                Roštiljarnica na živoj vatri u Zadru. Ćevapi, ražnjići i pljeskavice, pečeni nad pravim ugljenom — svaki dan iznova.
              </p>
            </div>
            <div>
              <h4 className="text-label mb-5" style={{ color: "var(--ember)" }}>Izbornik</h4>
              <div className="flex flex-col gap-2.5 text-sm" style={{ color: "var(--muted-foreground)" }}>
                <a href="#jelovnik" className="hover:text-[var(--ember)]">Jelovnik</a>
                <a href="#prica" className="hover:text-[var(--ember)]">Naša priča</a>
                <a href="#galerija" className="hover:text-[var(--ember)]">Galerija</a>
                <a href="#kontakt" className="hover:text-[var(--ember)]">Kontakt</a>
              </div>
            </div>
            <div>
              <h4 className="text-label mb-5" style={{ color: "var(--ember)" }}>Kontakt</h4>
              <div className="flex flex-col gap-2.5 text-sm" style={{ color: "var(--muted-foreground)" }}>
                <a href="tel:+38523305087" className="font-display text-lg" style={{ color: "var(--foreground)" }}>+385 23 305 087</a>
                <p>Ulica dr. Franje Tuđmana 54, Zadar</p>
              </div>
            </div>
          </div>
          <div
            className="flex flex-wrap justify-between gap-3 border-t pt-6 text-xs"
            style={{ borderColor: "var(--surface-line)", color: "var(--muted-foreground)" }}
          >
            <span>© 2026 Gričko Grill · Zadar</span>
            <span>4.5 ★ TripAdvisor · 541+ recenzija</span>
          </div>
        </div>
      </footer>
    </>
  );
}
