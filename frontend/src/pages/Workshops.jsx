import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowRight, Briefcase, Plane, ShieldAlert, Swords, Users, Zap } from "lucide-react";
import { PageHero } from "../components/Shared";
import { Reveal } from "../components/Reveal";
import EnquiryForm from "../components/EnquiryForm";
import { IMAGES, CATEGORY_LABELS } from "../lib/data";

// Populate to list scheduled workshops (no backend required).
// Shape: { id, title, category, date: "YYYY-MM-DD", location, description }
const UPCOMING_WORKSHOPS = [];

const CORPORATE = [
  { icon: Briefcase, t: "Workplace Safety", d: "Threat awareness, incident response and de-escalation training for your teams and premises." },
  { icon: Plane, t: "Travel Safety", d: "Protection protocols for employees travelling to unfamiliar destinations." },
  { icon: ShieldAlert, t: "Everyday Safety", d: "Practical personal-safety habits every professional should carry into daily life." },
];

const COMBAT = [
  { icon: Swords, t: "Self-Defence Fundamentals", d: "Strikes, escapes and counters anyone can learn and rely on under pressure." },
  { icon: Users, t: "Women's Safety Intensive", d: "Focused, empowering training addressing the most common real-world threats." },
  { icon: Zap, t: "Stress & Scenario Drills", d: "Adrenaline-based training so your response holds up when it matters most." },
];

const CORPORATE_TOPICS = [
  "Personal Safety Awareness",
  "Situational Awareness & Risk Recognition",
  "Executive Personal Safety",
  "Business Travel Safety",
  "Workplace Violence Awareness",
  "Conflict De-escalation Principles",
  "Women's Personal Safety",
  "Home-to-Office & Daily Commute Safety",
];

const COMBAT_TOPICS = [
  "Krav Maga Fundamentals",
  "Practical Combat Skills",
  "Real-World Self-Defence",
  "Women's Self-Protection",
  "Ground Survival",
  "Defence Against Common Attacks",
  "Multiple Attacker Awareness",
  "Sharp & Blunt Weapon Awareness",
  "Hand Gun Threats & Awareness",
  "Situational Awareness & Threat Recognition",
  "Scenario-Based Training",
];

function TopicList({ title, topics }) {
  return (
    <div className="mt-10 bg-[#101010] border border-white/10 p-6 md:p-8">
      <div className="overline mb-5">{title}</div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-3">
        {topics.map((t) => (
          <div key={t} className="flex items-start gap-3 text-white/75 text-sm">
            <span className="w-1.5 h-1.5 bg-[#FFC107] mt-1.5 shrink-0" /> {t}
          </div>
        ))}
      </div>
    </div>
  );
}

// The top of each workshop tab: its photo on the left and its introduction on the right (stacked on mobile).
function TabIntro({ tab, children }) {
  const corporate = tab === "corporate";
  return (
    <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center mb-12">
      <img
        src={corporate ? IMAGES.workshopCorporate : IMAGES.workshopCombat}
        alt={corporate ? "Corporate safety awareness workshop" : "Anjan Gogoi demonstrating a choke defence at a self-defence workshop"}
        loading="lazy"
        decoding="async"
        className={`lg:col-span-5 w-full h-60 sm:h-72 lg:h-80 object-cover img-grade border border-white/10 ${corporate ? "object-center" : "object-[center_35%]"}`}
        data-testid="workshop-type-image"
      />
      <p className="lg:col-span-7 text-white/60 text-base md:text-lg leading-relaxed">{children}</p>
    </div>
  );
}

function CardGrid({ items, testid }) {
  return (
    <div className="grid md:grid-cols-3 gap-4" data-testid={testid}>
      {items.map((c, i) => (
        <Reveal key={c.t} delay={i * 0.1}>
          <div className="bg-[#151515] border border-white/10 p-8 h-full crosshair hover:border-[#FFC107]/40 transition-colors">
            <c.icon className="w-8 h-8 text-[#FFC107] mb-4" strokeWidth={1.7} />
            <h3 className="font-display text-3xl leading-none mb-3">{c.t}</h3>
            <p className="text-white/55">{c.d}</p>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

export default function Workshops() {
  const [params] = useSearchParams();
  const [tab, setTab] = useState(params.get("tab") === "combat" ? "combat" : "corporate");
  return (
    <div data-testid="workshops-page">
      <PageHero overline="Programs" title="Workshops" subtitle="Focused, high-impact training for organisations and individuals — delivered on-site or at our dojo." image="/banner-workshops.jpg" position="center 60%" />

      <section className="py-16 md:py-24 max-w-[1400px] mx-auto px-5 md:px-8">
        <div className="flex gap-0 border-b border-white/10 mb-12">
          {[{ k: "corporate", l: "Corporate Workshops" }, { k: "combat", l: "Combat & Self-Defence" }].map((t) => (
            <button
              key={t.k}
              onClick={() => setTab(t.k)}
              data-testid={`tab-${t.k}`}
              className={`font-display text-2xl md:text-3xl px-6 py-4 -mb-px border-b-2 transition-colors ${tab === t.k ? "border-[#FFC107] text-white" : "border-transparent text-white/40 hover:text-white/70"}`}
            >
              {t.l}
            </button>
          ))}
        </div>

        {tab === "corporate" ? (
          <div>
            <TabIntro tab="corporate">Our Corporate Workshops are designed as executive awareness programmes — not physical self-defence sessions. The experience is delivered through professional presentations, real-world case studies, behavioural analysis, interactive discussions and scenario-based learning. Prepare your mind. Strengthen your skills. Build your confidence.</TabIntro>
            <CardGrid items={CORPORATE} testid="corporate-cards" />
            <TopicList title="Workshop Topics — customizable to your organization" topics={CORPORATE_TOPICS} />
          </div>
        ) : (
          <div>
            <TabIntro tab="combat">Intensive, topic-focused sessions for individuals, groups and organizations — combining professional instruction, practical demonstrations and hands-on training in skills that are simple, effective and immediately applicable.</TabIntro>
            <CardGrid items={COMBAT} testid="combat-cards" />
            <TopicList title="Workshop Topics — tailored by audience, duration & objectives" topics={COMBAT_TOPICS} />
          </div>
        )}
      </section>

      <section className="py-16 md:py-24 bg-[#101010] border-y border-white/10" data-testid="upcoming-workshops">
        <div className="max-w-[1400px] mx-auto px-5 md:px-8">
          <div className="overline mb-3">On the Calendar</div>
          <h2 className="font-display text-5xl lg:text-6xl leading-[0.95] mb-12">Upcoming Workshops</h2>
          <div className="grid md:grid-cols-3 gap-4">
            {UPCOMING_WORKSHOPS.map((w, i) => (
              <Reveal key={w.id} delay={i * 0.1}>
                <div className="group bg-[#0A0A0A] border border-white/10 p-6 h-full flex flex-col hover:border-[#FFC107]/40 transition-colors crosshair" data-testid="workshop-card">
                  <div className="flex justify-between items-start mb-4">
                    <span className="overline">{CATEGORY_LABELS[w.category] || w.category}</span>
                    <span className="text-[#FFC107] font-display text-2xl">{new Date(w.date).toLocaleDateString("en-GB", { day: "2-digit", month: "short" })}</span>
                  </div>
                  <h3 className="font-display text-3xl leading-none mb-3">{w.title}</h3>
                  <p className="text-white/55 text-sm flex-1">{w.description}</p>
                  <div className="text-white/40 text-xs uppercase tracking-wider mt-5">{w.location}</div>
                  <Link to="/contact" className="text-[#FFC107] text-sm font-semibold uppercase tracking-wider mt-4 flex items-center gap-1 group-hover:gap-2 transition-all">Enquire <ArrowRight className="w-4 h-4" /></Link>
                </div>
              </Reveal>
            ))}
            {UPCOMING_WORKSHOPS.length === 0 && <p className="text-white/40">No workshops scheduled yet — check back soon.</p>}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 border-b border-white/10">
        {/* One centred column: the heading and intro, then the form below. */}
        <div className="max-w-[760px] mx-auto px-5 md:px-8">
          <Reveal className="text-center mb-10">
            <div className="overline mb-3">Request a Program</div>
            <h2 className="font-display text-5xl lg:text-6xl leading-[0.92]">Bring 360° Secure to Your Team</h2>
            <p className="text-white/60 mt-5 max-w-xl mx-auto">Tell us about your organisation and goals. We'll design a workshop tailored to your people and risk profile.</p>
          </Reveal>
          <Reveal delay={0.12}>
            {/* Follows the selected tab, so combat enquiries are labelled as such in the email. */}
            <EnquiryForm
              type={tab}
              lockType
              heading="Request Workshop"
              subheading={tab === "corporate" ? "Corporate & group workshop enquiry" : "Combat & self-defence workshop enquiry"}
              testid="workshop-enquiry"
              sourcePage="workshops"
            />
          </Reveal>
        </div>
      </section>
    </div>
  );
}
