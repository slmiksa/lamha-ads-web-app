import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { SaudiDotMap } from "@/components/SaudiDotMap";
import { Logo, SiteFooter, StoreButtons } from "@/components/site";
import { useContent } from "@/content/store";
import { defaultContent, type SiteContent } from "@/content/defaults";
import { getIcon } from "@/content/icons";
import { Megaphone, MapPin, Star, Sparkles, ArrowLeft, ShieldCheck, Menu, X } from "lucide-react";

const seo = defaultContent.home.seo;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: seo.title },
      { name: "description", content: seo.description },
      { property: "og:title", content: seo.ogTitle },
      { property: "og:description", content: seo.ogDescription },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const c = useContent();
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Nav c={c} />
      <Hero c={c} />
      <WhyLamha c={c} />
      <QrSection c={c} />
      <Features c={c} />
      <Influencer c={c} />
      <MediaSection c={c} />
      <Steps c={c} />
      <Packages c={c} />
      <Coverage c={c} />
      <Download c={c} />
      <SiteFooter />
    </div>
  );
}

function Nav({ c }: { c: SiteContent }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/85 backdrop-blur-xl">
      <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 py-3 sm:px-6 md:flex md:justify-between">
        <a href="#top" className="min-w-0">
          <Logo size={c.brand.logoSizeNav} />
        </a>
        <nav className="hidden items-center gap-1 text-sm text-muted-foreground lg:flex">
          {c.nav.links.map((i) => (
            <a
              key={i.href}
              href={i.href}
              className="rounded-xl px-4 py-2 transition-colors hover:bg-primary-soft hover:text-primary"
            >
              {i.label}
            </a>
          ))}
          <Link
            to="/social-media"
            className="rounded-xl px-3 py-2 transition-colors hover:bg-primary-soft hover:text-primary"
          >
            تابعنا عبر السوشال ميديا
          </Link>
        </nav>
        <div className="flex shrink-0 items-center gap-2">
          <Link
            to="/partners"
            className="hidden rounded-full px-3 py-2 text-sm font-bold text-muted-foreground transition-colors hover:text-foreground sm:inline-flex"
          >
            {c.nav.partnersLabel}
          </Link>
          <Link
            to="/support"
            className="hidden rounded-full px-3 py-2 text-sm font-bold text-muted-foreground transition-colors hover:text-foreground sm:inline-flex"
          >
            {c.nav.supportLabel}
          </Link>
          <a
            href="#download"
            className="rounded-full bg-primary px-4 py-2 text-xs font-bold text-primary-foreground transition-opacity hover:opacity-90 sm:px-5 sm:py-2.5 sm:text-sm"
          >
            {c.nav.ctaLabel}
          </a>
          <button
            type="button"
            aria-label="القائمة"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="grid size-10 shrink-0 place-items-center rounded-full bg-secondary text-foreground lg:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>
      {open && (
        <div className="border-t border-border/60 bg-background/95 px-4 py-3 backdrop-blur-xl lg:hidden">
          <nav className="mx-auto flex max-w-6xl flex-col gap-1 text-sm font-bold">
            {c.nav.links.map((i) => (
              <a
                key={i.href}
                href={i.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-2.5 text-foreground transition-colors hover:bg-secondary"
              >
                {i.label}
              </a>
            ))}
            <Link
              to="/partners"
              onClick={() => setOpen(false)}
              className="rounded-xl px-3 py-2.5 text-foreground transition-colors hover:bg-secondary"
            >
              {c.nav.partnersLabel}
            </Link>
            <Link
              to="/support"
              onClick={() => setOpen(false)}
              className="rounded-xl px-3 py-2.5 text-foreground transition-colors hover:bg-secondary"
            >
              {c.nav.supportLabel}
            </Link>
            <Link
              to="/social-media"
              onClick={() => setOpen(false)}
              className="rounded-xl px-3 py-2.5 text-foreground transition-colors hover:bg-secondary"
            >
              تابعنا عبر السوشال ميديا
            </Link>
            <Link
              to="/privacy"
              onClick={() => setOpen(false)}
              className="rounded-xl px-3 py-2.5 text-foreground transition-colors hover:bg-secondary"
            >
              {c.nav.privacyLabel}
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}

function Hero({ c }: { c: SiteContent }) {
  const h = c.home.hero;
  const [shotIndex, setShotIndex] = useState(0);
  const shots = h.shots.length ? h.shots : defaultContent.home.hero.shots;
  const shot = shots[Math.min(shotIndex, shots.length - 1)]!;

  return (
    <section id="top" className="relative overflow-hidden bg-background">
      <div aria-hidden className="mint-grid absolute inset-y-0 left-0 w-1/2 opacity-35" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 pb-12 pt-8 sm:px-6 sm:pb-16 sm:pt-10 md:grid-cols-2 md:gap-12 md:py-12">
        <div className="order-2 md:order-1">
          <div className="relative mx-auto h-[270px] w-[68%] max-w-[250px] overflow-hidden sm:h-auto sm:w-full sm:max-w-[300px] sm:overflow-visible md:max-w-[310px]">
            <div aria-hidden className="absolute inset-10 -z-10 rounded-full bg-primary-soft blur-3xl" />
            <PhoneFrame>
              <PhoneSlideshow shots={shots} index={shotIndex} setIndex={setShotIndex} ms={h.slideMs} />
            </PhoneFrame>

            <div
              key={`top-${shotIndex}`}
              className="float-card animate-fade-in absolute -right-5 top-14 flex items-center gap-2 border border-border px-3 py-2 sm:-right-12 sm:gap-3 sm:px-4 sm:py-3"
            >
              <span className="grid size-8 place-items-center rounded-xl bg-primary-soft text-xl sm:size-10 sm:text-2xl">
                {shot.topIcon}
              </span>
              <span className="text-right leading-tight">
                <span className="block text-[10px] text-muted-foreground sm:text-[11px]">{shot.topLabel}</span>
                <span className="block text-xs font-extrabold sm:text-sm">{shot.topValue}</span>
              </span>
            </div>

            <div
              key={`bottom-${shotIndex}`}
              className="float-card animate-fade-in absolute -left-5 bottom-6 flex items-center gap-2 border border-border px-3 py-2 sm:-left-12 sm:bottom-20 sm:gap-3 sm:px-4 sm:py-3"
            >
              <span className="grid size-8 place-items-center rounded-xl bg-gold-grad text-base sm:size-10 sm:text-lg">
                {shot.bottomIcon}
              </span>
              <span className="text-right leading-tight">
                <span className="block text-[10px] text-muted-foreground sm:text-[11px]">{shot.bottomLabel}</span>
                <span className="block text-xs font-extrabold sm:text-sm">{shot.bottomValue}</span>
              </span>
            </div>
          </div>
        </div>

        <div className="reveal-up order-1 text-center md:order-2 md:text-right">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary-soft px-4 py-2 text-xs font-bold text-primary">
            <span className="size-2 rounded-full bg-primary" /> {h.badge}
          </span>
          <h1 className="mt-7 font-display text-[2.55rem] leading-[1.2] sm:text-6xl md:text-7xl">
            {h.titleA} <span className="text-gradient-brand">{h.titleB}</span>
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-muted-foreground sm:text-lg md:mx-0 md:text-xl">
            {h.subtitle}
          </p>

          <PriceCard c={c} />

          <div className="mt-9 flex justify-center md:justify-start">
            <StoreButtons center />
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-5 text-sm text-muted-foreground md:justify-start">
            <span className="inline-flex items-center gap-2">
              <ShieldCheck className="size-4 text-primary" /> {h.trust1}
            </span>
            <span className="hidden h-4 w-px bg-border md:block" />
            <span className="inline-flex items-center gap-2">
              <MapPin className="size-4 text-primary" />{" "}
              {c.home.coverage.pins.length ? c.home.coverage.pins.map((p) => p.name).join(" · ") : h.trust2}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

function PhoneSlideshow({
  shots,
  index,
  setIndex,
  ms,
}: {
  shots: SiteContent["home"]["hero"]["shots"];
  index: number;
  setIndex: React.Dispatch<React.SetStateAction<number>>;
  ms: number;
}) {
  const len = shots.length;
  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % len), Math.max(800, ms || 3200));
    return () => clearInterval(id);
  }, [setIndex, len, ms]);

  return (
    <div className="absolute inset-0">
      {shots.map((shot, i) => (
        <img
          key={`${shot.src}-${i}`}
          src={shot.src}
          alt={shot.alt}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
            i === index ? "opacity-100" : "opacity-0"
          }`}
          loading={i === 0 ? "eager" : "lazy"}
        />
      ))}
      <div className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-foreground/40 px-2.5 py-1.5 backdrop-blur-sm">
        {shots.map((shot, i) => (
          <button
            key={`dot-${shot.src}-${i}`}
            type="button"
            aria-label={`عرض اللقطة ${i + 1}`}
            onClick={() => setIndex(i)}
            className={`h-1.5 rounded-full transition-all ${
              i === index ? "w-4 bg-background" : "w-1.5 bg-background/50"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

function PhoneFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="glow rounded-[2.75rem] border-[6px] border-foreground bg-foreground p-0 ring-8 ring-secondary">
      <div className="relative aspect-[9/19.5] overflow-hidden rounded-[2.25rem] bg-card">
        <div className="absolute left-1/2 top-2 z-10 h-6 w-24 -translate-x-1/2 rounded-full bg-foreground" />
        {children}
      </div>
    </div>
  );
}

function SectionTitle({ kicker, title, desc }: { kicker: string; title: string; desc?: string }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <span className="inline-block rounded-full bg-primary-soft px-4 py-1 text-sm font-bold text-primary">
        {kicker}
      </span>
      <h2 className="mt-4 font-display text-3xl leading-tight sm:text-4xl md:text-5xl">{title}</h2>
      {desc && <p className="mt-3 text-muted-foreground">{desc}</p>}
    </div>
  );
}

function Features({ c }: { c: SiteContent }) {
  const f = c.home.features;
  return (
    <section id="features" className="border-y border-border bg-secondary/60">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-6 sm:py-24">
        <SectionTitle kicker={f.kicker} title={f.title} desc={f.desc} />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {f.items.map((item, k) => {
            const Icon = getIcon(item.icon);
            return (
              <article key={k} className={`group min-h-56 overflow-hidden rounded-2xl border p-7 transition-all hover:-translate-y-1 hover:shadow-xl ${k === 0 || k === 5 ? "border-primary/20 bg-primary-soft md:col-span-2" : "border-border bg-card"}`}>
                <span className="grid size-12 place-items-center rounded-2xl bg-primary-soft text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <Icon className="size-6" />
                </span>
                <h3 className="mt-5 text-lg">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.desc}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Influencer({ c }: { c: SiteContent }) {
  const inf = c.home.influencer;
  return (
    <section id="influencer" className="mx-auto max-w-7xl px-5 py-16 sm:px-6 sm:py-24">
      <div className="grid min-w-0 items-center gap-8 overflow-hidden rounded-2xl bg-brand p-6 text-background sm:p-12">
        <div className="min-w-0">
          <span className="inline-flex items-center gap-2 rounded-full bg-gold-grad px-4 py-1.5 text-xs font-bold text-primary-foreground">
            <Sparkles className="size-3.5" /> {inf.badge}
          </span>
          <h2 className="mt-5 font-display text-2xl sm:text-3xl md:text-4xl">
            {inf.titleA} <span className="text-gold">{inf.titleB}</span>
          </h2>
          <p className="mt-4 max-w-2xl break-words leading-relaxed text-background/80">{inf.desc}</p>
          <ul className="mt-6 grid gap-3 text-sm md:grid-cols-3">
            {inf.bullets.map((t, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-primary-soft text-primary">
                  <Star className="size-3" />
                </span>
                <span className="min-w-0 break-words text-background/85">{t}</span>
              </li>
            ))}
          </ul>
        </div>

      </div>
    </section>
  );
}

function MediaSection({ c }: { c: SiteContent }) {
  const m = c.home.media;
  return (
    <section className="border-y border-border bg-secondary/60">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-6 sm:py-24">
        <SectionTitle kicker={m.kicker} title={m.title} desc={m.desc} />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {m.items.map((item, k) => {
            const Icon = getIcon(item.icon);
            return (
              <article key={k} className="surface-card group overflow-hidden transition-transform hover:-translate-y-1">
                <div className="bg-primary-soft p-9 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <Icon className="size-8" />
                </div>
                <div className="p-6">
                  <h3 className="text-lg">{item.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{item.desc}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Steps({ c }: { c: SiteContent }) {
  const s = c.home.steps;
  return (
    <section id="steps" className="mx-auto max-w-7xl px-5 py-16 sm:px-6 sm:py-24">
      <SectionTitle kicker={s.kicker} title={s.title} />
      <div className="mt-12 grid gap-5 md:grid-cols-4">
        {s.items.map((step, i) => (
          <div key={i} className="relative rounded-2xl border border-border bg-card p-7 shadow-sm">
            <span className="grid size-11 place-items-center rounded-2xl bg-brand font-display text-lg font-extrabold text-primary-foreground">
              {step.n}
            </span>
            <h3 className="mt-4 text-base">{step.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{step.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Packages({ c }: { c: SiteContent }) {
  const p = c.home.packages;
  const pp = c.home.packagePrices;
  const priceFor = (name: string) => pp.items.find((x) => x.match && name.includes(x.match));
  return (
    <section id="packages" className="border-y border-border bg-secondary/60">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-6 sm:py-24">
        <SectionTitle kicker={p.kicker} title={p.title} desc={p.desc} />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {p.items.map((item, i) => (
            <article
              key={i}
              className="surface-card p-7 transition-transform hover:-translate-y-1"
              style={
                item.gold
                  ? { borderColor: "color-mix(in oklab, var(--gold) 55%, transparent)" }
                  : undefined
              }
            >
              <div className="flex items-start gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-primary-soft text-primary">
                  <Megaphone className="size-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="text-lg">{item.name}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{item.note}</p>
                </div>
                {(() => {
                  const pr = priceFor(item.name);
                  if (!pr) return null;
                  return (
                    <div className="shrink-0 text-left leading-tight">
                      {pr.oldPrice && (
                        <span className="block text-sm font-bold text-muted-foreground line-through decoration-destructive decoration-2">
                          {pr.oldPrice}
                        </span>
                      )}
                      <span className="font-display text-2xl font-extrabold text-primary">{pr.price}</span>
                      <span className="block text-xs font-bold text-muted-foreground">{pr.unit}</span>
                    </div>
                  );
                })()}
              </div>
            </article>
          ))}
        </div>
        {pp.addon && (
          <div className="mx-auto mt-6 max-w-3xl rounded-2xl bg-gold-grad px-5 py-4 text-center text-sm font-bold text-foreground sm:text-base">
            {pp.addon}
          </div>
        )}
        {pp.note && <p className="mt-3 text-center text-xs text-muted-foreground">{pp.note}</p>}
      </div>
    </section>
  );
}

function Coverage({ c }: { c: SiteContent }) {
  const cov = c.home.coverage;
  return (
    <section id="coverage" className="mx-auto max-w-7xl px-5 py-16 sm:px-6 sm:py-24">
      <div className="grid items-center gap-10 rounded-2xl border border-primary/20 bg-primary-soft p-6 sm:p-10 md:grid-cols-2 md:gap-12">
        <div className="relative order-2 mx-auto w-full max-w-md md:order-1 md:max-w-none">
          <SaudiDotMap className="w-full text-muted-foreground" />
          {cov.pins.map((pin, i) => (
            <div key={i} className="absolute" style={{ left: `${pin.x}%`, top: `${pin.y}%` }}>
              <span className="absolute size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary ring-4 ring-primary/20" />
              <span className="pointer-events-none absolute bottom-[14px] left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-primary px-2 py-0.5 text-[9px] font-bold text-primary-foreground shadow-md sm:px-2.5 sm:py-1 sm:text-[11px]">
                {pin.name}
              </span>
            </div>
          ))}
        </div>

        <div className="order-1 text-center md:order-2 md:text-right">
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl">{cov.title}</h2>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">{cov.desc}</p>
          <ul className="mt-6 flex flex-wrap justify-center gap-2 md:justify-start">
            {cov.pins.map((pin, i) => (
              <li
                key={i}
                className="inline-flex items-center gap-2 rounded-full bg-primary-soft px-3.5 py-2 text-xs font-bold text-primary sm:text-sm"
              >
                <MapPin className="size-4 shrink-0" /> {pin.name}
              </li>
            ))}
          </ul>
          <a
            href="#download"
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-bold text-primary-foreground transition-opacity hover:opacity-90"
          >
            {cov.ctaLabel} <ArrowLeft className="size-4" />
          </a>
        </div>
      </div>
    </section>
  );
}

function PriceCard({ c }: { c: SiteContent }) {
  const pr = c.home.pricing;
  if (!pr.price) return null;
  return (
    <div className="mt-6 flex justify-center md:justify-start">
      <div className="inline-flex items-center gap-4 rounded-2xl border border-border bg-card px-5 py-3 shadow-lg">
        <div className="text-right leading-tight">
          <span className="block text-xs font-bold text-muted-foreground">{pr.label}</span>
          <span className="font-display text-3xl font-extrabold text-primary">{pr.price}</span>{" "}
          {pr.oldPrice && (
            <span className="text-lg font-bold text-muted-foreground line-through decoration-destructive decoration-2">
              {pr.oldPrice}
            </span>
          )}
        </div>
        {pr.note && (
          <span className="rounded-full bg-gold-grad px-3 py-1 text-xs font-extrabold text-foreground">{pr.note}</span>
        )}
      </div>
    </div>
  );
}

function WhyLamha({ c }: { c: SiteContent }) {
  const w = c.home.why;
  if (!w.title) return null;
  return (
    <section id="why" className="border-y border-border bg-secondary/60">
      <div className="mx-auto max-w-5xl px-5 py-16 sm:px-6 sm:py-20">
        <SectionTitle kicker={w.kicker} title={w.title} desc={w.desc} />
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          <div className="surface-card p-6 sm:p-8">
            <h3 className="text-xl">{w.otherTitle}</h3>
            <ul className="mt-4 space-y-3 text-sm font-bold text-muted-foreground sm:text-base">
              {w.other.map((t, i) => (
                <li key={i}>{t}</li>
              ))}
            </ul>
          </div>
          <div className="glow rounded-2xl bg-brand p-6 text-primary-foreground sm:p-8">
            <h3 className="text-xl">{w.lamhaTitle}</h3>
            <ul className="mt-4 space-y-3 text-sm font-bold text-primary-foreground/90 sm:text-base">
              {w.lamha.map((t, i) => (
                <li key={i}>{t}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function QrSection({ c }: { c: SiteContent }) {
  const q = c.home.qr;
  if (!q.title) return null;
  return (
    <section id="qr" className="mx-auto max-w-7xl px-5 py-16 sm:px-6 sm:py-24">
      <div className="grid items-center gap-10 md:grid-cols-2 md:gap-14">
        <div className="text-center md:text-right">
          <span className="inline-block rounded-full bg-primary-soft px-4 py-1 text-sm font-bold text-primary">{q.kicker}</span>
          <h2 className="mt-4 font-display text-3xl leading-tight sm:text-4xl md:text-5xl">{q.title}</h2>
          <p className="mt-3 text-muted-foreground">{q.desc}</p>
          <div className="mt-8 space-y-3 text-right">
            {q.steps.map((st, i) => (
              <div key={i} className="flex items-start gap-4 rounded-2xl bg-secondary/70 p-4">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-gold-grad font-display font-extrabold text-foreground">
                  {st.n}
                </span>
                <div>
                  <h3 className="text-base">{st.title}</h3>
                  <p className="text-sm text-muted-foreground">{st.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        {q.image && (
          <div className="relative overflow-hidden rounded-3xl shadow-2xl">
            <img src={q.image} alt={q.caption} className="h-[340px] w-full object-cover sm:h-[460px]" loading="lazy" />
            {q.zoomImage && (
              <div className="absolute bottom-4 left-4 size-32 overflow-hidden rounded-full ring-4 ring-[var(--gold)] sm:size-44">
                <img src={q.zoomImage} alt="" className="h-full w-full object-cover" loading="lazy" />
              </div>
            )}
            {q.caption && (
              <span className="absolute right-3 top-3 rounded-xl bg-card px-3 py-1.5 text-xs font-bold text-foreground shadow-md sm:text-sm">
                {q.caption}
              </span>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

function Download({ c }: { c: SiteContent }) {
  const d = c.home.download;
  return (
    <section id="download" className="bg-background px-5 py-12 sm:py-20">
      <div className="mx-auto max-w-6xl overflow-hidden rounded-2xl bg-primary px-6 py-14 text-center text-primary-foreground sm:px-10 sm:py-20">
        <h2 className="font-display text-3xl sm:text-4xl md:text-5xl">{d.title}</h2>
        <p className="mx-auto mt-4 max-w-xl text-primary-foreground/75">{d.desc}</p>
        <div className="mt-8 flex justify-center">
          <StoreButtons center />
        </div>
      </div>
    </section>
  );
}
