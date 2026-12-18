import { PageHero } from "../components/Shared";
import { Reveal } from "../components/Reveal";
import EnquiryForm from "../components/EnquiryForm";
import { IMAGES } from "../lib/data";

// Photos from the founder's training sessions with the forces.
const PHOTOS = [
  { src: IMAGES.train3, alt: "Knife defence drill with uniformed personnel" },
  { src: IMAGES.train2, alt: "Ground control drill on the training mats" },
  { src: "/gallery/le-2.jpg", alt: "Trainees with their course certificates alongside their instructors" },
  { src: "/gal-pistol-squad.jpg", alt: "Trainee aiming during a handgun drill" },
];

// Organizations and units the founder has conducted training programmes for.
const TRAINED = [
  "Telangana Police",
  "Assam Police Commandos Bn",
  "Assam Police",
  "Veerangana",
  "7 DOGRA",
  "16 JAT",
  "21 PARA SF",
  "Jharkhand Police",
  "Kumaon Regiment",
  "NCC Cadets (Various Battalions)",
  "CRPF",
  "CISF",
  "ITBP",
  "Assam Rifles",
  "764 ASC",
  "West Bengal Police",
];

export default function LawEnforcement() {
  return (
    <div data-testid="law-enforcement-page">
      <PageHero overline="For the Forces" title="Law Enforcement & UAC Training" subtitle="Specialised tactical and unarmed-combat training for police, military, defence and security agencies." image={IMAGES.train5} />

      <section className="py-20 md:py-28 max-w-[1400px] mx-auto px-5 md:px-8">
        <Reveal>
          <div className="overline mb-3">Training Those Who Serve</div>
          <h2 className="font-display text-4xl lg:text-6xl leading-[0.95] max-w-4xl mb-6">When the stakes are absolute, training cannot be theoretical.</h2>
          <p className="text-white/60 max-w-3xl mb-4">Anjan Gogoi, Founder of 360 Degree Secure &amp; Krav Maga Assam, brings experience in conducting Un-Armed Combat (UAC) training for personnel from various Police forces, Military units and Central Armed Police Forces across India. His training experience focuses on practical combat techniques, defensive skills, close-quarter combat and developing the ability to respond effectively under pressure.</p>
          <p className="text-white/60 max-w-3xl">Drawing from this experience, Krav Maga Assam offers specialised programmes in Un-Armed Combat, Krav Maga and Close Quarter Combat. The emphasis is on practical application, effective techniques, physical preparedness and developing combat proficiency through structured training.</p>
        </Reveal>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-14" data-testid="law-photos">
          {PHOTOS.map((p, i) => (
            <Reveal key={p.src} delay={i * 0.08}>
              <img src={p.src} alt={p.alt} loading="lazy" decoding="async" className="w-full aspect-[4/3] object-cover img-grade border border-white/10" />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="relative py-20 md:py-24 overflow-hidden border-y border-white/10" data-testid="trained-personnel">
        <img src={IMAGES.train1} alt="Tactical training session" loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover photo-bg" />
        <div className="absolute inset-0 scrim-band" />
        <div className="relative max-w-[1400px] mx-auto px-5 md:px-8">
          <div className="overline mb-3">Professional Training Experience</div>
          <h2 className="font-display text-4xl lg:text-5xl leading-[0.95] max-w-3xl mb-10">Trusted to train personnel from India's forces.</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-px bg-white/10 border border-white/10">
            {TRAINED.map((org) => (
              <div key={org} className="bg-[#0A0A0A] px-5 py-5 flex items-center gap-3 crosshair">
                <span className="w-1.5 h-1.5 bg-[#FFC107] shrink-0" />
                <span className="text-white/80 text-sm md:text-base leading-tight">{org}</span>
              </div>
            ))}
          </div>
          <p className="text-white/40 text-xs uppercase tracking-wider mt-5">Among the organizations and units trained by our founder.</p>
        </div>
      </section>

      <section className="py-20 md:py-28 max-w-[1400px] mx-auto px-5 md:px-8 grid lg:grid-cols-2 gap-12 items-start">
        <Reveal>
          <div className="overline mb-3">Institutional Enquiry</div>
          <h2 className="font-display text-5xl lg:text-6xl leading-[0.92]">Enquire About Institutional Training</h2>
          <p className="text-white/60 mt-5">Share your agency's requirements and we'll respond with a tailored proposal and scheduling options.</p>
        </Reveal>
        <Reveal delay={0.12}>
          <EnquiryForm type="institutional" lockType heading="Institutional Enquiry" subheading="Police · Military · Security agencies" testid="law-enquiry" sourcePage="law-enforcement" />
        </Reveal>
      </section>
    </div>
  );
}
