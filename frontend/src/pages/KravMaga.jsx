import { Check, Clock, Users } from "lucide-react";
import { PageHero } from "../components/Shared";
import { Reveal } from "../components/Reveal";
import EnquiryForm from "../components/EnquiryForm";
import { IMAGES } from "../lib/data";

const LEARN = [
  "Krav Maga Techniques",
  "Principles of Combat",
  "Practical Self-Defence Techniques",
  "Striking Fundamentals",
  "Defences Against Common Grabs & Holds",
  "Choke & Bear Hug Defences",
  "Ground Survival Fundamentals",
  "Defence Against Knife & Stick Attacks",
  "Responding to Gun Threats",
  "Multiple Attacker Awareness",
  "Situational Awareness & Threat Recognition",
  "Personal Safety Awareness",
  "Scenario-Based Training",
  "Stress Management Under Pressure",
  "Functional Fitness & Conditioning",
];

const WHO = ["Men", "Women", "Teenagers", "College Students", "Working Professionals", "Business Owners", "Fitness Enthusiasts", "First-time learners"];

// Exact timings not finalised yet (tentative: 6:45–7:45 AM, 8:00–9:00 AM, 5:30–6:30 PM, 6:45–7:45 PM).
const BATCHES = [
  { name: "Morning Batches", time: "2 batches", days: "Timings announced soon" },
  { name: "Evening Batches", time: "2 batches", days: "Timings announced soon" },
];

export default function KravMaga() {
  return (
    <div data-testid="krav-maga-page">
      <PageHero overline="The Dojo" title="Krav Maga" subtitle="The world's most practical combat system — developed for real violence, taught for real people." image={IMAGES.kravDojo} brighten={1.2} />

      <section className="py-20 md:py-28 max-w-[1400px] mx-auto px-5 md:px-8 grid lg:grid-cols-2 gap-16 items-start">
        <Reveal>
          <img src="/kma-light.png" alt="Krav Maga Assam" className="h-28 w-auto object-contain mb-8" data-testid="kma-logo" />
          <div className="overline mb-3">What It Is</div>
          <p className="text-[#FFC107] font-semibold uppercase tracking-wider text-sm mb-4">Krav (combat) + Maga (contact) — literally, Contact Combat.</p>
          <h2 className="font-display text-4xl lg:text-5xl leading-[0.95] mb-5">No rules. No rituals. Just what works.</h2>
          <p className="text-white/60 leading-relaxed mb-4">Krav Maga is a practical self-defence and combat system developed in Israel, built around natural body movements, instinctive reactions and practical techniques. It emphasises simplicity, efficiency and adaptability — training you to deal with punches, kicks, grabs, chokes, weapon threats and multiple attackers.</p>
          <p className="text-white/60 leading-relaxed">Unlike systems focused on sport or tradition, Krav Maga emphasises real-world application, situational awareness, quick decision-making and the ability to respond under pressure. At our dojo you'll train in realistic, progressive scenarios at a pace that meets you where you are.</p>

          <div className="mt-10">
            <div className="overline mb-4 flex items-center gap-2"><Users className="w-4 h-4" /> Who Can Join</div>
            <p className="text-white/60 mb-4">Training is adapted to all fitness levels — no prior experience required. Our classes are open to:</p>
            <div className="flex flex-wrap gap-2">
              {WHO.map((w) => (
                <span key={w} className="border border-white/15 px-3 py-1.5 text-sm text-white/75">{w}</span>
              ))}
            </div>
          </div>

          <div className="mt-10 bg-[#151515] border border-white/10 p-8">
            <div className="overline mb-6">What You'll Learn</div>
            <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-4">
              {LEARN.map((l) => (
                <li key={l} className="flex items-start gap-3 text-white/75">
                  <Check className="w-5 h-5 text-[#FFC107] mt-0.5 shrink-0" /> {l}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <div className="relative crosshair">
            <img src={IMAGES.kravTechnique} alt="A Krav Maga student practising a high kick on a pad held by the instructor" loading="lazy" decoding="async" className="w-full object-cover border border-white/10 aspect-[3/4] photo-bg" data-testid="krav-technique-image" />
            <div className="absolute inset-0 bg-[#0A0A0A]/10" />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#0A0A0A] to-transparent p-6 pt-16">
              <div className="overline">Live Technique</div>
              <div className="font-display text-3xl leading-none">Control. Leverage. Escape.</div>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="py-16 bg-[#101010] border-y border-white/10" data-testid="batch-timings">
        <div className="max-w-[1400px] mx-auto px-5 md:px-8">
          <div className="overline mb-3 flex items-center gap-2"><Clock className="w-4 h-4" /> Batch Timings</div>
          <div className="grid md:grid-cols-2 gap-4 mt-6 max-w-4xl">
            {BATCHES.map((b, i) => (
              <Reveal key={b.name} delay={i * 0.1}>
                <div className="bg-[#0A0A0A] border border-white/10 p-6 crosshair">
                  <h3 className="font-display text-3xl leading-none mb-2">{b.name}</h3>
                  <p className="text-[#FFC107] font-semibold">{b.time}</p>
                  <p className="text-white/50 text-sm uppercase tracking-wider mt-1">{b.days}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <p className="text-white/50 mt-6">Book a free trial below and we'll share the schedule as soon as it's confirmed.</p>
        </div>
      </section>

      <section className="py-20 md:py-28 max-w-[1400px] mx-auto px-5 md:px-8 grid lg:grid-cols-2 gap-12 items-start">
        <Reveal>
          <div className="overline mb-3">Your First Class Is On Us</div>
          <h2 className="font-display text-5xl lg:text-6xl leading-[0.92]">Claim Your Free Trial Class</h2>
          <p className="text-white/60 mt-5">Book a no-obligation trial session. Come as you are, leave more capable than you arrived.</p>
          <img src="/trial-class.jpg" alt="A Krav Maga Assam class group in fighting stance at the dojo" loading="lazy" decoding="async" className="w-full h-64 object-cover object-[center_40%] img-grade border border-white/10 mt-8" data-testid="trial-class-image" />
        </Reveal>
        <Reveal delay={0.12}>
          <EnquiryForm type="free_trial" lockType heading="Book Free Trial" subheading="Krav Maga trial class enquiry" testid="krav-enquiry" sourcePage="krav-maga" />
        </Reveal>
      </section>
    </div>
  );
}
