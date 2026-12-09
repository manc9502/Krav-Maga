import { Play } from "lucide-react";
import { PageHero } from "../components/Shared";
import { Reveal } from "../components/Reveal";
import { IMAGES } from "../lib/data";

// Real Krav Maga Assam sessions only. Portrait photos span two rows, wide ones two columns.
const G = (name) => `/gallery/${name}.jpg`;
const GALLERY = [
  { url: IMAGES.founderDemo, title: "Live Demonstration", media_type: "image", category: "Demo", span: "md:col-span-2 md:row-span-2" },
  { url: G("sd-9"), title: "School Self-Defence Programme", media_type: "image", category: "Schools", span: "md:col-span-2" },
  { url: IMAGES.train3, title: "Knife Defense Drill", media_type: "image", category: "Combat", span: "" },
  { url: G("corp-1"), title: "Gun Threat Awareness", media_type: "image", category: "Corporate", span: "md:row-span-2" },
  { url: IMAGES.train4, title: "Briefing the Squad", media_type: "image", category: "Founder", span: "" },
  { url: G("sd-14"), title: "Choke Defence Practice", media_type: "image", category: "Self-Defence", span: "" },
  { url: IMAGES.train1, title: "Firearm Disarm", media_type: "image", category: "Law Enforcement", span: "md:col-span-2" },
  { url: G("sd-4"), title: "Women's Self-Defence Session", media_type: "image", category: "Women", span: "md:row-span-2" },
  { url: G("sd-27"), title: "Strike Pad Training", media_type: "image", category: "Krav Maga", span: "" },
  { url: G("le-2"), title: "Course Graduates", media_type: "image", category: "Law Enforcement", span: "md:col-span-2" },
  { url: IMAGES.train2, title: "Ground Control", media_type: "image", category: "Combat", span: "" },
  { url: G("corp-3"), title: "Corporate Workshop Team", media_type: "image", category: "Corporate", span: "md:row-span-2" },
  { url: G("rt-6374"), title: "One-on-One Instruction", media_type: "image", category: "Training", span: "" },
  { url: G("sd-7"), title: "Fighting Stance Drill", media_type: "image", category: "Schools", span: "md:col-span-2" },
  { url: IMAGES.train5, title: "Weapon Threat Response", media_type: "image", category: "Tactical", span: "" },
  { url: G("sd-28"), title: "Ground Defence Drill", media_type: "image", category: "Self-Defence", span: "" },
  { url: G("le-17"), title: "Army Unarmed Combat Course", media_type: "image", category: "Military", span: "md:col-span-2" },
  { url: G("rt-6530"), title: "Rear Choke Escape", media_type: "image", category: "Training", span: "" },
  { url: G("sd-5"), title: "Women's Defence Drills", media_type: "image", category: "Women", span: "" },
  { url: G("corp-22"), title: "Women's Safety at Work", media_type: "image", category: "Corporate", span: "md:col-span-2" },
];

export default function Gallery() {
  const items = GALLERY;

  return (
    <div data-testid="gallery-page">
      <PageHero overline="In the Field" title="Gallery" subtitle="Moments from the mat, the dojo and the field. This is what readiness looks like." image={G("ncc-dawn")} height="h-[55svh]" position="center 65%" />

      <section className="py-16 md:py-24 max-w-[1400px] mx-auto px-5 md:px-8">
        <div className="grid md:grid-cols-4 gap-3 auto-rows-[220px] md:grid-flow-row-dense" data-testid="gallery-grid">
          {items.map((it, i) => (
            <Reveal key={it.id || i} delay={(i % 4) * 0.06} className={it.span || ""}>
              <div className="group relative w-full h-full overflow-hidden border border-white/10 crosshair" data-testid="gallery-item">
                <img src={it.url} alt={it.title} loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover img-grade group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 [@media(hover:none)]:opacity-100 transition-opacity" />
                {it.media_type === "video" && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-14 h-14 border-2 border-[#FFC107] flex items-center justify-center bg-black/40"><Play className="w-6 h-6 text-[#FFC107]" /></div>
                  </div>
                )}
                <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 [@media(hover:none)]:opacity-100 transition-opacity">
                  <div className="overline">{it.category || "Training"}</div>
                  <div className="font-display text-2xl leading-none">{it.title}</div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
