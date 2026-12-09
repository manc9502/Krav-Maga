import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { PageHero, CTABand } from "../components/Shared";
import { Reveal } from "../components/Reveal";
import { IMAGES } from "../lib/data";

const PILLARS = [
  { t: "Protection from Violence", d: "Physical aggression, assault and armed threats — met with decisive, trained response." },
  { t: "Protection from Crime", d: "Theft, abduction, and opportunistic attacks — countered through awareness and preparation." },
  { t: "Protection from Aggression", d: "De-escalation, boundary-setting and control before a situation ever turns physical." },
];

export default function About() {
  return (
    <div data-testid="about-page">
      <PageHero overline="Who We Are" title="Safety Is Not a Product. It's a Discipline." subtitle="Krav Maga Assam is the flagship training brand of 360 Degree Secure — practical, real-world safety training for individuals, organizations and professionals." image={IMAGES.bannerAbout} position="center 45%" />

      <section className="py-20 md:py-28 max-w-[1400px] mx-auto px-5 md:px-8 grid lg:grid-cols-2 gap-16">
        <Reveal>
          <div className="overline mb-3">Our Mission</div>
          <h2 className="font-display text-4xl lg:text-5xl leading-[0.95] mb-6">Empowering people to recognize risk and respond with confidence.</h2>
          <p className="text-white/60 leading-relaxed mb-4">Krav Maga Assam is the flagship training brand of <span className="text-white/90">360 Degree Secure</span> — a professional training organization dedicated to developing awareness, preparedness and practical response skills for individuals, organizations and professionals. Our mission is to empower people with the knowledge, mindset and abilities needed to recognize risks, make informed decisions and respond effectively to real-world situations.</p>
          <p className="text-white/60 leading-relaxed">We deliver specialized training for Police, Military and Law Enforcement Agencies, Corporate Organizations, Educational Institutions, Security Professionals and the general public. Every programme is practical, realistic and experience-driven — built so participants gain skills they can confidently apply in their personal and professional lives.</p>
        </Reveal>
        <Reveal delay={0.15}>
          <img src={IMAGES.grappling} alt="Training" loading="lazy" decoding="async" className="w-full h-full object-cover img-grade border border-white/10 min-h-[360px]" />
        </Reveal>
      </section>

      <section className="py-20 md:py-24 bg-[#101010] border-y border-white/10" data-testid="safety-definition">
        <div className="max-w-[1400px] mx-auto px-5 md:px-8">
          <div className="overline mb-4">What "Safety" Actually Means</div>
          <h2 className="font-display text-4xl lg:text-6xl leading-[0.95] max-w-4xl mb-14">Safety is protection from violence, crime and aggression — nothing less.</h2>
          <div className="grid md:grid-cols-3 gap-4">
            {PILLARS.map((p, i) => (
              <Reveal key={p.t} delay={i * 0.1}>
                <div className="bg-[#0A0A0A] border border-white/10 p-8 h-full crosshair">
                  <span className="font-display text-4xl text-[#FFC107]">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="font-display text-3xl leading-none mt-4 mb-3">{p.t}</h3>
                  <p className="text-white/55">{p.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 max-w-[1400px] mx-auto px-5 md:px-8 text-center">
        <Reveal>
          <div className="overline mb-4 flex justify-center">Training Philosophy</div>
          <p className="font-display text-5xl md:text-8xl leading-none max-w-4xl mx-auto">Train Hard. Fight Easy.</p>
          <Link to="/founder" className="inline-flex btn-ghost mt-10">Meet Founder Anjan Gogoi <ArrowRight className="w-4 h-4" /></Link>
        </Reveal>
      </section>

      <CTABand />
    </div>
  );
}
