import { Link } from "react-router-dom";
import { Award, Target, Users, ArrowRight } from "lucide-react";
import { PageHero } from "../components/Shared";
import { Reveal } from "../components/Reveal";
import { IMAGES } from "../lib/data";

const CREDS = [
  { icon: Award, t: "Certified Instructor", d: "Certified by international trainers, including Israeli Krav Maga instructors." },
  { icon: Users, t: "Trained 10,000+", d: "More than 10,000 adolescent girls trained in self-defence under the Government of Assam." },
  { icon: Target, t: "Field Experience", d: "Focused on practical combat techniques, defensive skills and close-quarter confrontations." },
];

export default function Founder() {
  return (
    <div data-testid="founder-page">
      <PageHero overline="Meet the Founder" title="Anjan Gogoi" subtitle="Instructor. Practitioner. Builder of strong minds." image={IMAGES.bannerFounder} position="70% 30%" />

      <section className="py-20 md:py-28 max-w-[1400px] mx-auto px-5 md:px-8 grid lg:grid-cols-5 gap-12">
        <Reveal className="lg:col-span-2">
          <div className="relative">
            <img src={IMAGES.train4} alt="Anjan Gogoi briefing recruits at a training session" loading="lazy" decoding="async" className="w-full object-cover object-center img-grade border border-white/10 aspect-[4/5]" />
            <div className="absolute -bottom-4 -right-2 md:-right-4 bg-[#FFC107] text-black px-5 py-3 font-display text-2xl">FOUNDER</div>
          </div>
        </Reveal>
        <Reveal delay={0.12} className="lg:col-span-3">
          <div className="overline mb-3">The Story</div>
          <h2 className="font-display text-4xl lg:text-5xl leading-[0.95] mb-6">Driven by a single belief: everyone deserves to feel safe.</h2>
          <p className="text-white/60 leading-relaxed mb-4">Anjan Gogoi, Founder of 360 Degree Secure &amp; Krav Maga Assam, brings experience in conducting Un-Armed Combat (UAC) training for personnel from various Police forces, Military units and Central Armed Police Forces across India. His training experience focuses on practical combat techniques, defensive skills, close-quarter combat and developing the ability to respond effectively under pressure.</p>
          <p className="text-white/60 leading-relaxed mb-8">Drawing from this experience, Krav Maga Assam offers specialised programmes in Un-Armed Combat, Krav Maga and Close Quarter Combat. The emphasis is on practical application, effective techniques, physical preparedness and developing combat proficiency through structured training.</p>

          <div className="grid sm:grid-cols-3 gap-4">
            {CREDS.map((c, i) => (
              <div key={c.t} className="bg-[#151515] border border-white/10 p-5 crosshair">
                <c.icon className="w-6 h-6 text-[#FFC107] mb-3" strokeWidth={1.8} />
                <h3 className="font-display text-xl leading-none mb-2">{c.t}</h3>
                <p className="text-white/50 text-sm">{c.d}</p>
              </div>
            ))}
          </div>

          <Link to="/krav-maga" className="btn-amber mt-10 crosshair">Train With Anjan <ArrowRight className="w-4 h-4" /></Link>
        </Reveal>
      </section>

      <section className="py-20 md:py-24 bg-[#101010] border-y border-white/10" data-testid="personal-note">
        <div className="max-w-[1000px] mx-auto px-5 md:px-8">
          <div className="overline mb-6">A Personal Note</div>
          <blockquote className="font-display text-2xl md:text-3xl leading-[1.3] text-white/85">
            "Effective personal protection begins with awareness. Recognizing what is happening around you, identifying danger early and knowing when to disengage can prevent a confrontation before it ever begins. But not every situation can be avoided — and when escape is no longer an option, the right self-defence and combat skills make a critical difference.
            <span className="block mt-5">Through Krav Maga Assam, my aim is to make practical and realistic self-defence and combat training accessible to more people. I believe in developing more than physical ability — building mental toughness, discipline, confidence and the ability to remain composed under pressure. Whether through Krav Maga classes, specialised workshops or personal safety programmes, I want people to develop the awareness, mindset and practical skills to face challenging situations with greater confidence and preparedness."</span>
          </blockquote>
          <div className="mt-8 flex items-center gap-4">
            <div className="w-10 h-px bg-[#FFC107]" />
            <span className="font-display text-xl">Anjan Gogoi</span>
            <span className="overline text-white/50">Founder</span>
          </div>
        </div>
      </section>
    </div>
  );
}
