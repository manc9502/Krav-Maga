import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import Marquee from "react-fast-marquee";
import { ArrowRight, Shield, Swords, Building2, Target, ChevronRight, Quote } from "lucide-react";
import { MaskLine, Reveal } from "../components/Reveal";
import { CTABand } from "../components/Shared";
import { IMAGES } from "../lib/data";

// Deferred for the preliminary site — populate this array to light up the
// testimonials section (no backend required). Upcoming workshops live on the Workshops page.
// Testimonial shape: { id, name, role, quote }
const TESTIMONIALS = [];

const MARQUEE = [
  "KRAV MAGA ASSAM",
  "KRAV MAGA = CONTACT COMBAT",
  "READINESS IS A CHOICE",
  "BE COMBAT READY",
  "BE FIGHTING FIT",
  "STAY FIT, STAY FEARLESS",
  "PUSH LIMITS, BUILD RESILIENCE",
];

// img: null renders a plain textured tile (none left; kept for future cards without a photo).
const SPECIALIZATIONS = [
  { icon: Swords, title: "Krav Maga", desc: "The world's most practical combat system. Instinctive, brutal, effective.", to: "/krav-maga", img: IMAGES.grappling, span: "md:col-span-2 md:row-span-2" },
  { icon: Target, title: "CQC & Executive Protection", desc: "Close Quarter Combat and protective skills for close-range threats.", to: "/law-enforcement", img: "/card-cqc.jpg", span: "" },
  // TODO: replace with a real photo from a corporate session.
  { icon: Building2, title: "Corporate Workshops", desc: "Personal safety awareness programmes for teams and organisations.", to: "/workshops", img: "/card-corporate.jpg", span: "" },
  { icon: Shield, title: "Women Self-Defence", desc: "Practical, confidence-building self-defence for women and girls.", to: "/workshops?tab=combat", img: "/gal-women-commando.webp", span: "md:col-span-2" },
];

const WHY = [
  { n: "01", t: "Field-Tested Methods", d: "No choreography. Every technique is pressure-tested against real aggression and stress." },
  { n: "02", t: "Founder-Led Training", d: "Learn directly under Anjan Gogoi — certified, experienced, uncompromising." },
  { n: "03", t: "For Every Body", d: "Programs scaled for civilians, corporates and students alike." },
  { n: "04", t: "Mindset First", d: "We build strong, resilient minds. Awareness and decisiveness beat raw strength every time." },
];

export default function Home() {
  const testimonials = TESTIMONIALS;
  // Scroll-linked transforms run on the main thread and lag behind iOS momentum scrolling.
  const [parallax] = useState(() => window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)").matches);
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 900], [0, 120], { clamp: true });
  const heroScale = useTransform(scrollY, [0, 900], [1, 1.12], { clamp: true });

  return (
    <div data-testid="home-page">
      {/* HERO */}
      {/* Content is centred in the space below the fixed navbar, and the section grows instead of pushing content under it. */}
      <section className="relative min-h-[100svh] pt-28 md:pt-32 pb-16 flex items-center overflow-hidden">
        <motion.img
          style={parallax ? { y: heroY, scale: heroScale, willChange: "transform" } : undefined}
          fetchPriority="high"
          src={IMAGES.founderDemo}
          alt="Krav Maga Assam live training demonstration"
          className="absolute inset-0 w-full h-full object-cover object-center photo-bg"
        />
        <div className="absolute inset-0 scrim-hero" />
        <div className="absolute inset-0 tac-grid opacity-[0.12]" />

        <div className="relative max-w-[1400px] mx-auto px-5 md:px-8 w-full">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="overline mb-6 [text-wrap:balance]">
            {"Safety\u00a0· Self-Defense\u00a0· Krav\u00a0Maga\u00a0· Tactical"}
          </motion.div>
          <h1 className="font-display text-[15vw] sm:text-8xl lg:text-[9rem] lg:[@media(max-height:820px)]:text-[7rem] leading-[0.86] max-w-5xl">
            <MaskLine delay={0.1}>Nothing is</MaskLine>
            <MaskLine delay={0.25}>Impossible to a</MaskLine>
            <MaskLine delay={0.4} className="detail-text">Willing Mind</MaskLine>
          </h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7, duration: 0.7 }} className="text-white/70 max-w-xl mt-8 text-base md:text-lg">
            Elite, real-world personal safety training, Krav Maga &amp; self-defence for individuals and organisations.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.85, duration: 0.7 }} className="flex flex-wrap gap-4 mt-10">
            <Link to="/krav-maga" className="btn-amber crosshair w-full sm:w-auto justify-center" data-testid="hero-primary-cta">Claim Your Free Trial <ArrowRight className="w-4 h-4" /></Link>
            <Link to="/workshops" className="btn-ghost w-full sm:w-auto justify-center" data-testid="hero-secondary-cta">Explore Workshops</Link>
          </motion.div>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="border-y border-white/10 bg-[#0A0A0A] py-5" data-testid="marquee">
        <Marquee speed={45} gradient={false}>
          {Array.from({ length: 2 }).flatMap((_, r) =>
            MARQUEE.map((line) => (
              <span key={`${r}-${line}`} className="font-display text-3xl md:text-4xl tracking-wide ml-8 text-white/80 flex items-center gap-8">
                {line} <span className="detail-text">✦</span>
              </span>
            ))
          )}
        </Marquee>
      </div>

      {/* SPECIALIZATIONS */}
      <section className="py-20 md:py-28 max-w-[1400px] mx-auto px-5 md:px-8" data-testid="specializations">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
          <div>
            <div className="overline mb-3">What We Train</div>
            <h2 className="font-display text-5xl lg:text-6xl leading-[0.95] max-w-xl">Our Expertise</h2>
          </div>
          <Link to="/about" className="text-[#FFC107] font-semibold uppercase tracking-wider text-sm flex items-center gap-2 hover:gap-3 transition-all">Our Philosophy <ArrowRight className="w-4 h-4" /></Link>
        </div>

        <div className="grid md:grid-cols-4 gap-4 auto-rows-[minmax(220px,auto)]">
          {SPECIALIZATIONS.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.08} className={s.span}>
              <Link to={s.to} className="group relative block w-full h-full overflow-hidden border border-white/10 crosshair" data-testid={`spec-${s.title.toLowerCase().replace(/\s+/g, "-")}`}>
                {s.img ? (
                  <img src={s.img} alt={s.title} loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover img-grade group-hover:scale-105 transition-transform duration-700" />
                ) : (
                  <div className="absolute inset-0 bg-[#151515] tac-grid opacity-60" />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/40 to-transparent" />
                <div className="relative h-full p-6 flex flex-col justify-end">
                  <s.icon className="w-7 h-7 text-[#FFC107] icon-hover mb-3" strokeWidth={1.8} />
                  <h3 className="font-display text-3xl leading-none">{s.title}</h3>
                  <p className="text-white/60 text-sm mt-2 max-w-xs">{s.desc}</p>
                  <span className="text-[#FFC107] text-sm font-semibold uppercase tracking-wider mt-3 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">Learn more <ChevronRight className="w-4 h-4" /></span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* WHY CHOOSE US - manifesto */}
      <section className="py-20 md:py-28 bg-[#101010] border-y border-white/10" data-testid="why-choose-us">
        <div className="max-w-[1400px] mx-auto px-5 md:px-8">
        <div className="overline mb-3">Why Choose 360° Secure</div>
        <h2 className="font-display text-5xl lg:text-7xl leading-[0.92] max-w-4xl mb-14">We develop the strength to stand, the awareness to act and the skills to defend.</h2>
        <div className="grid md:grid-cols-2 gap-x-12">
          {WHY.map((w, i) => (
            <Reveal key={w.n} delay={i * 0.08}>
              <div className="flex gap-6 py-8 border-t border-white/10">
                <span className="font-display text-5xl text-[#FFC107] leading-none">{w.n}</span>
                <div>
                  <h3 className="font-display text-3xl leading-none mb-2">{w.t}</h3>
                  <p className="text-white/55">{w.d}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
        </div>
      </section>

      {testimonials.length > 0 && (
        <section className="py-20 md:py-28" data-testid="testimonials">
          <div className="max-w-[1400px] mx-auto px-5 md:px-8">
            <div className="overline mb-3">What They Say</div>
            <h2 className="font-display text-5xl lg:text-6xl leading-[0.95] max-w-2xl mb-14">Trusted by students, corporates & individuals.</h2>
            <div className="grid md:grid-cols-3 gap-4">
              {testimonials.slice(0, 6).map((t, i) => (
                <Reveal key={t.id} delay={i * 0.08}>
                  <div className="bg-[#0A0A0A] border border-white/10 p-7 h-full flex flex-col crosshair" data-testid="testimonial-card">
                    <Quote className="w-8 h-8 text-[#FFC107] mb-4" strokeWidth={1.6} />
                    <p className="text-white/75 leading-relaxed flex-1">“{t.quote}”</p>
                    <div className="mt-6 pt-5 border-t border-white/10">
                      <div className="font-display text-2xl leading-none">{t.name}</div>
                      {t.role && <div className="overline mt-1">{t.role}</div>}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <CTABand />
    </div>
  );
}
