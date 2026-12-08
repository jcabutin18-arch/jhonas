"use client";

import { useMemo, useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDown, ArrowDownRight, ArrowLeft, ArrowRight, ArrowUp, ArrowUpRight, Aperture, Asterisk, Box, Brush, Camera, Clapperboard, Code2, Cuboid, Film, Flower2, Headphones, Heart, Image, ImagePlus, Instagram, Layers, LayoutDashboard, Lightbulb, Mail, Megaphone, Menu, Mic, MonitorPlay, MoveUpRight, Palette, PenTool, Pencil, PencilRuler, Phone, Plus, Save, Sparkles, Star, Terminal, Trash2, Video, WandSparkles, Workflow, X } from "lucide-react";
import { categories, PORTFOLIO_DRAFT_STORAGE_KEY, projects, type Project } from "@/data/projects";
import Editor from "./editor/Editor";
import { getLocalMedia } from "@/lib/local-media";

const ease = [0.22, 1, 0.36, 1] as const;

// Editing controls are strictly local-development only.
// Production builds always hide every editing button and editor overlay.
const EDITING_ENABLED = process.env.NODE_ENV !== "production";

function Media({
  src,
  type,
  alt,
  className = "",
  localAssetId,
  imageFit,
  imagePosition,
  imageScale
}: {
  src: string;
  type: "image" | "video";
  alt: string;
  className?: string;
  localAssetId?: string;
  imageFit?: "cover" | "contain";
  imagePosition?: string;
  imageScale?: number;
}) {
  const [failed, setFailed] = useState(false);
  const [mediaSrc, setMediaSrc] = useState<string | null>(localAssetId ? null : src);

  useEffect(() => {
    let cancelled = false;
    let objectUrl: string | undefined;
    setFailed(false);

    if (!localAssetId) {
      setMediaSrc(src);
      return;
    }

    // Wait for the IndexedDB blob before setting an image source.
    // This avoids an early 404 from the suggested public path.
    setMediaSrc(null);
    getLocalMedia(localAssetId)
      .then(blob => {
        if (cancelled) return;
        if (blob) {
          objectUrl = URL.createObjectURL(blob);
          setMediaSrc(objectUrl);
        } else {
          setMediaSrc(src);
        }
      })
      .catch(() => {
        if (!cancelled) setMediaSrc(src);
      });

    return () => {
      cancelled = true;
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [src, localAssetId]);

  if (mediaSrc === null) return <div className={`flex h-full min-h-48 w-full flex-col items-center justify-center gap-2 bg-[#e9e2d3] p-6 text-center ${className}`}><ImagePlus size={24}/><span className="mono text-xs uppercase tracking-widest">Loading saved media…</span></div>;
  if (failed) return <div className={`flex h-full min-h-48 w-full flex-col items-center justify-center gap-3 bg-[#e9e2d3] p-6 text-center ${className}`}><ImagePlus size={26}/><span className="mono text-xs uppercase tracking-widest">{alt}</span><span className="text-xs opacity-50">The preview is currently unavailable.</span></div>;
  const imageStyle = imageFit ? {
    objectFit: imageFit,
    objectPosition: imagePosition || "50% 50%",
    transform: `scale(${imageScale ?? 1})`,
    transformOrigin: "center"
  } as const : undefined;

  return type === "video"
    ? <video style={imageStyle} className={className} src={mediaSrc} muted loop autoPlay playsInline controls onError={() => setFailed(true)} aria-label={alt}/>
    : <img referrerPolicy="no-referrer" style={imageStyle} className={className} src={mediaSrc} alt={alt} loading="lazy" onError={() => setFailed(true)}/>;
}

function Cursor() {
  useEffect(() => {
    const el = document.querySelector<HTMLElement>(".cursor-dot");
    if (!el || window.matchMedia("(pointer: coarse)").matches) return;

    const getSection = (target: EventTarget | null) =>
      target instanceof Element ? target.closest<HTMLElement>("[data-cursor-section]") : null;

    const move = (event: PointerEvent) => {
      el.style.left = event.clientX + "px";
      el.style.top = event.clientY + "px";
    };

    const enter = (event: PointerEvent) => {
      const nextSection = getSection(event.target);
      const previousSection = getSection(event.relatedTarget);
      if (nextSection && nextSection !== previousSection) {
        el.classList.add("is-over-section");
        // Restart the sparkle animation each time the pointer enters a new section.
        el.classList.remove("sparkle-now");
        void el.offsetWidth;
        el.classList.add("sparkle-now");
      }
    };

    const leave = (event: PointerEvent) => {
      const previousSection = getSection(event.target);
      const nextSection = getSection(event.relatedTarget);
      if (previousSection && previousSection !== nextSection) {
        el.classList.remove("is-over-section", "sparkle-now");
      }
    };

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerover", enter);
    window.addEventListener("pointerout", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", enter);
      window.removeEventListener("pointerout", leave);
    };
  }, []);

  return <div className="cursor-dot" aria-hidden="true"/>;
}

type AboutContent = {
  eyebrow: string;
  headlineFirst: string;
  headlineSecond: string;
  paragraphOne: string;
  paragraphTwo: string;
  background: string;
  education: string;
  mindset: string;
};

const ABOUT_STORAGE_KEY = "jhonas-portfolio-about-v1";

const defaultAboutContent: AboutContent = {
  eyebrow: "02 / A little about me",
  headlineFirst: "CURIOUS BY NATURE.",
  headlineSecond: "CREATIVE BY CHOICE.",
  paragraphOne: "I’m Jhonas Cabutin, a multimedia artist and creative designer with a background in journalism. I enjoy bringing ideas to life through graphic design, video editing, motion graphics, photography and visual storytelling.",
  paragraphTwo: "From shaping a campaign’s visual language to finding the right frame in an edit, I’m drawn to the details that make a story feel alive. I believe good creative work should be thoughtful, expressive and a little unexpected.",
  background: "Journalism",
  education: "BA Journalism · Cavite State University",
  mindset: "Always creating"
};

function AboutEditor({
  content,
  onClose,
  onSave
}: {
  content: AboutContent;
  onClose: () => void;
  onSave: (value: AboutContent) => void;
}) {
  const [draft, setDraft] = useState<AboutContent>({ ...content });

  const update = (key: keyof AboutContent, value: string) => {
    setDraft(prev => ({ ...prev, [key]: value }));
  };

  const save = () => {
    const cleaned = Object.fromEntries(
      Object.entries(draft).map(([key, value]) => [key, value.trim()])
    ) as AboutContent;
    onSave(cleaned);
    onClose();
  };

  return <motion.div className="fixed inset-0 z-[97] overflow-y-auto bg-[#171717] text-[#fff8e9]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
    <div className="sticky top-0 z-10 flex items-center justify-between border-b border-white/15 bg-[#171717]/95 px-5 py-4 backdrop-blur">
      <div>
        <p className="mono text-[10px] uppercase tracking-[.2em] text-[#D9FF3F]">About section editor</p>
        <h2 className="display text-xl sm:text-2xl">Edit your introduction</h2>
      </div>
      <button onClick={onClose} aria-label="Close about editor" className="rounded-full border border-white/20 p-2"><X/></button>
    </div>

    <div className="mx-auto max-w-5xl space-y-5 px-4 py-6 sm:px-6 sm:py-9">
      <section className="rounded-2xl border border-white/10 bg-white/[.04] p-4 sm:p-5">
        <p className="mono mb-4 text-[10px] uppercase tracking-widest text-[#D9FF3F]">Section heading</p>
        <label className="block text-xs text-white/55">Small section label
          <input value={draft.eyebrow} onChange={event => update("eyebrow", event.target.value)} className="mt-2 w-full rounded-lg bg-white/10 px-3 py-3 text-sm text-white outline-none focus:ring-2 focus:ring-[#D9FF3F]/60"/>
        </label>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <label className="block text-xs text-white/55">Headline — first line
            <input value={draft.headlineFirst} onChange={event => update("headlineFirst", event.target.value)} className="mt-2 w-full rounded-lg bg-white/10 px-3 py-3 text-sm text-white outline-none focus:ring-2 focus:ring-[#D9FF3F]/60"/>
          </label>
          <label className="block text-xs text-white/55">Headline — highlighted line
            <input value={draft.headlineSecond} onChange={event => update("headlineSecond", event.target.value)} className="mt-2 w-full rounded-lg bg-white/10 px-3 py-3 text-sm text-white outline-none focus:ring-2 focus:ring-[#D9FF3F]/60"/>
          </label>
        </div>
      </section>

      <section className="rounded-2xl border border-white/10 bg-white/[.04] p-4 sm:p-5">
        <p className="mono mb-4 text-[10px] uppercase tracking-widest text-[#D9FF3F]">Biography</p>
        <label className="block text-xs text-white/55">Main introduction
          <textarea value={draft.paragraphOne} onChange={event => update("paragraphOne", event.target.value)} rows={4} className="mt-2 w-full resize-y rounded-lg bg-white/10 px-3 py-3 text-sm leading-relaxed text-white outline-none focus:ring-2 focus:ring-[#D9FF3F]/60"/>
        </label>
        <label className="mt-4 block text-xs text-white/55">Additional paragraph
          <textarea value={draft.paragraphTwo} onChange={event => update("paragraphTwo", event.target.value)} rows={4} className="mt-2 w-full resize-y rounded-lg bg-white/10 px-3 py-3 text-sm leading-relaxed text-white outline-none focus:ring-2 focus:ring-[#D9FF3F]/60"/>
        </label>
      </section>

      <section className="rounded-2xl border border-white/10 bg-white/[.04] p-4 sm:p-5">
        <p className="mono mb-4 text-[10px] uppercase tracking-widest text-[#D9FF3F]">Quick facts</p>
        <div className="grid gap-4 sm:grid-cols-3">
          <label className="block text-xs text-white/55">Background
            <input value={draft.background} onChange={event => update("background", event.target.value)} className="mt-2 w-full rounded-lg bg-white/10 px-3 py-3 text-sm text-white outline-none focus:ring-2 focus:ring-[#D9FF3F]/60"/>
          </label>
          <label className="block text-xs text-white/55">Education
            <input value={draft.education} onChange={event => update("education", event.target.value)} className="mt-2 w-full rounded-lg bg-white/10 px-3 py-3 text-sm text-white outline-none focus:ring-2 focus:ring-[#D9FF3F]/60"/>
          </label>
          <label className="block text-xs text-white/55">Mindset
            <input value={draft.mindset} onChange={event => update("mindset", event.target.value)} className="mt-2 w-full rounded-lg bg-white/10 px-3 py-3 text-sm text-white outline-none focus:ring-2 focus:ring-[#D9FF3F]/60"/>
          </label>
        </div>
      </section>

      <div className="sticky bottom-0 flex flex-col gap-3 border-t border-white/10 bg-[#171717]/95 py-4 backdrop-blur sm:flex-row sm:items-center sm:justify-end">
        <button onClick={onClose} className="inline-flex min-h-11 items-center justify-center rounded-full border border-white/20 px-5 py-3 text-xs text-white/80 hover:bg-white/10">Cancel</button>
        <button onClick={save} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#D9FF3F] px-5 py-3 text-xs font-bold text-black hover:bg-white"><Save size={15}/> Save About Section</button>
      </div>
    </div>
  </motion.div>;
}

type PersonalInfo = {
  eyebrow: string;
  headline: string;
  introduction: string;
  instagram: string;
  email: string;
  phone: string;
};

const PERSONAL_INFO_STORAGE_KEY = "jhonas-portfolio-personal-info-v1";

const defaultPersonalInfo: PersonalInfo = {
  eyebrow: "05 / Personal information",
  headline: "LET’S CONNECT.",
  introduction: "For creative collaborations, project inquiries, freelance opportunities, or just to say hello.",
  instagram: "",
  email: "",
  phone: ""
};

function instagramUrl(value: string) {
  const cleaned = value.trim();
  if (!cleaned) return "";
  if (/^https?:\/\//i.test(cleaned)) return cleaned;
  return "https://www.instagram.com/" + cleaned.replace(/^@/, "").replace(/^\/+|\/+$/g, "") + "/";
}

function PersonalInfoEditor({
  info,
  onClose,
  onSave
}: {
  info: PersonalInfo;
  onClose: () => void;
  onSave: (value: PersonalInfo) => void;
}) {
  const [draft, setDraft] = useState<PersonalInfo>({ ...info });

  const update = (key: keyof PersonalInfo, value: string) => {
    setDraft(previous => ({ ...previous, [key]: value }));
  };

  const save = () => {
    const cleaned = Object.fromEntries(
      Object.entries(draft).map(([key, value]) => [key, value.trim()])
    ) as PersonalInfo;
    onSave(cleaned);
    onClose();
  };

  return <motion.div className="fixed inset-0 z-[98] overflow-y-auto bg-[#171717] text-[#fff8e9]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
    <div className="sticky top-0 z-10 flex items-center justify-between border-b border-white/15 bg-[#171717]/95 px-5 py-4 backdrop-blur">
      <div>
        <p className="mono text-[10px] uppercase tracking-[.2em] text-[#D9FF3F]">Personal information editor</p>
        <h2 className="display text-xl sm:text-2xl">Edit your contact details</h2>
      </div>
      <button onClick={onClose} aria-label="Close personal information editor" className="rounded-full border border-white/20 p-2"><X/></button>
    </div>

    <div className="mx-auto max-w-4xl space-y-5 px-4 py-6 sm:px-6 sm:py-9">
      <section className="rounded-2xl border border-white/10 bg-white/[.04] p-4 sm:p-5">
        <p className="mono mb-4 text-[10px] uppercase tracking-widest text-[#D9FF3F]">Section text</p>
        <label className="block text-xs text-white/55">Small section label
          <input value={draft.eyebrow} onChange={event => update("eyebrow", event.target.value)} className="mt-2 w-full rounded-lg bg-white/10 px-3 py-3 text-sm text-white outline-none focus:ring-2 focus:ring-[#D9FF3F]/60"/>
        </label>
        <label className="mt-4 block text-xs text-white/55">Headline
          <input value={draft.headline} onChange={event => update("headline", event.target.value)} className="mt-2 w-full rounded-lg bg-white/10 px-3 py-3 text-sm text-white outline-none focus:ring-2 focus:ring-[#D9FF3F]/60"/>
        </label>
        <label className="mt-4 block text-xs text-white/55">Short introduction
          <textarea value={draft.introduction} onChange={event => update("introduction", event.target.value)} rows={3} className="mt-2 w-full resize-y rounded-lg bg-white/10 px-3 py-3 text-sm leading-relaxed text-white outline-none focus:ring-2 focus:ring-[#D9FF3F]/60"/>
        </label>
      </section>

      <section className="rounded-2xl border border-white/10 bg-white/[.04] p-4 sm:p-5">
        <p className="mono mb-4 text-[10px] uppercase tracking-widest text-[#D9FF3F]">Contact details</p>
        <label className="block text-xs text-white/55">Instagram username or profile URL
          <div className="mt-2 flex items-center gap-3 rounded-lg bg-white/10 px-3">
            <Instagram size={17} className="shrink-0 text-white/45"/>
            <input value={draft.instagram} onChange={event => update("instagram", event.target.value)} placeholder="@yourusername or https://instagram.com/yourusername" className="min-w-0 w-full bg-transparent py-3 text-sm text-white outline-none"/>
          </div>
        </label>
        <label className="mt-4 block text-xs text-white/55">Email address
          <div className="mt-2 flex items-center gap-3 rounded-lg bg-white/10 px-3">
            <Mail size={17} className="shrink-0 text-white/45"/>
            <input type="email" value={draft.email} onChange={event => update("email", event.target.value)} placeholder="you@example.com" className="min-w-0 w-full bg-transparent py-3 text-sm text-white outline-none"/>
          </div>
        </label>
        <label className="mt-4 block text-xs text-white/55">Contact number
          <div className="mt-2 flex items-center gap-3 rounded-lg bg-white/10 px-3">
            <Phone size={17} className="shrink-0 text-white/45"/>
            <input type="tel" value={draft.phone} onChange={event => update("phone", event.target.value)} placeholder="+63 9XX XXX XXXX" className="min-w-0 w-full bg-transparent py-3 text-sm text-white outline-none"/>
          </div>
        </label>
      </section>

      <div className="sticky bottom-0 flex flex-col gap-3 border-t border-white/10 bg-[#171717]/95 py-4 backdrop-blur sm:flex-row sm:items-center sm:justify-end">
        <button onClick={onClose} className="inline-flex min-h-11 items-center justify-center rounded-full border border-white/20 px-5 py-3 text-xs text-white/80 hover:bg-white/10">Cancel</button>
        <button onClick={save} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#D9FF3F] px-5 py-3 text-xs font-bold text-black hover:bg-white"><Save size={15}/> Save Personal Info</button>
      </div>
    </div>
  </motion.div>;
}

type ExperienceItem = {
  id: string;
  role: string;
  company: string;
  description: string;
};

const EXPERIENCE_STORAGE_KEY = "jhonas-portfolio-experiences-v1";

const defaultExperiences: ExperienceItem[] = [
  {
    id: "ap-creative",
    role: "Multimedia Artist · Creative Studio",
    company: "AP Creative",
    description: "Created campaign assets, social content, short-form video edits, motion posters and studio materials for client projects."
  },
  {
    id: "star-creatives",
    role: "Multimedia Producer · Entertainment",
    company: "Star Creatives / Star Cinema",
    description: "Worked across graphic design, video editing and digital and print content production, supporting social media materials and creative campaigns."
  },
  {
    id: "abscbn-news",
    role: "Production Intern · News",
    company: "ABS-CBN News",
    description: "Contributed video content for Patrol ng Pilipino and TV Patrol, building hands-on experience in newsroom production and visual storytelling."
  }
];

function ExperienceEditor({
  experiences,
  onClose,
  onSave
}: {
  experiences: ExperienceItem[];
  onClose: () => void;
  onSave: (items: ExperienceItem[]) => void;
}) {
  const [draft, setDraft] = useState<ExperienceItem[]>(experiences.map(item => ({ ...item })));
  const [notice, setNotice] = useState("Edit your role, organization and description. Add as many experiences as you need.");

  const updateItem = (id: string, patch: Partial<ExperienceItem>) => {
    setDraft(prev => prev.map(item => item.id === id ? { ...item, ...patch } : item));
  };

  const addItem = () => {
    const id = "experience-" + Date.now();
    setDraft(prev => [{
      id,
      role: "Role · Industry",
      company: "Company / Organization",
      description: "Describe your responsibilities, contributions and achievements."
    }, ...prev]);
    setNotice("New experience added. Fill in its details before saving.");
  };

  const removeItem = (id: string) => {
    setDraft(prev => prev.filter(item => item.id !== id));
    setNotice("Experience removed from this draft. Save changes to keep the update.");
  };

  const moveItem = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= draft.length) return;
    setDraft(prev => {
      const next = [...prev];
      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });
  };

  const save = () => {
    const cleaned = draft.map(item => ({
      ...item,
      role: item.role.trim(),
      company: item.company.trim(),
      description: item.description.trim()
    })).filter(item => item.role || item.company || item.description);

    onSave(cleaned);
    onClose();
  };

  return <motion.div className="fixed inset-0 z-[95] overflow-y-auto bg-[#171717] text-[#fff8e9]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
    <div className="sticky top-0 z-10 flex items-center justify-between border-b border-white/15 bg-[#171717]/95 px-5 py-4 backdrop-blur">
      <div>
        <p className="mono text-[10px] uppercase tracking-[.2em] text-[#D9FF3F]">Experience editor</p>
        <h2 className="display text-xl sm:text-2xl">Edit your journey</h2>
      </div>
      <button onClick={onClose} aria-label="Close experience editor" className="rounded-full border border-white/20 p-2"><X/></button>
    </div>

    <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 sm:py-9">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="mono text-[10px] uppercase tracking-[.18em] text-white/40">{draft.length} experience entries</p>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-white/55">Add, edit, reorder or remove your work and internship experiences. These updates appear in the public Journey section.</p>
        </div>
        <button onClick={addItem} className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-[#D9FF3F] px-5 py-3 text-xs font-bold text-black transition hover:bg-white">
          <Plus size={15}/> Add Experience
        </button>
      </div>

      <div className="space-y-4">
        {draft.map((item, index) => <section key={item.id} className="rounded-2xl border border-white/10 bg-white/[.04] p-4 sm:p-5">
          <div className="mb-4 flex items-center justify-between gap-3">
            <p className="mono text-[10px] uppercase tracking-widest text-[#D9FF3F]">Experience {String(index + 1).padStart(2, "0")}</p>
            <div className="flex items-center gap-2">
              <button onClick={() => moveItem(index, -1)} disabled={index === 0} aria-label="Move experience up" className="rounded-lg border border-white/15 p-2 text-white/75 disabled:opacity-25"><ArrowUp size={14}/></button>
              <button onClick={() => moveItem(index, 1)} disabled={index === draft.length - 1} aria-label="Move experience down" className="rounded-lg border border-white/15 p-2 text-white/75 disabled:opacity-25"><ArrowDown size={14}/></button>
              <button onClick={() => removeItem(item.id)} aria-label="Delete experience" className="rounded-lg border border-red-300/25 p-2 text-red-300 hover:bg-red-300/10"><Trash2 size={14}/></button>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-xs text-white/55">Role / Position
              <input value={item.role} onChange={event => updateItem(item.id, { role: event.target.value })} placeholder="e.g. Multimedia Artist · Creative Studio" className="mt-2 w-full rounded-lg bg-white/10 px-3 py-3 text-sm text-white outline-none focus:ring-2 focus:ring-[#D9FF3F]/60"/>
            </label>
            <label className="block text-xs text-white/55">Company / Organization
              <input value={item.company} onChange={event => updateItem(item.id, { company: event.target.value })} placeholder="Company name" className="mt-2 w-full rounded-lg bg-white/10 px-3 py-3 text-sm text-white outline-none focus:ring-2 focus:ring-[#D9FF3F]/60"/>
            </label>
            <label className="block text-xs text-white/55 sm:col-span-2">Description
              <textarea value={item.description} onChange={event => updateItem(item.id, { description: event.target.value })} rows={3} placeholder="Describe your work, responsibilities and contributions..." className="mt-2 w-full resize-y rounded-lg bg-white/10 px-3 py-3 text-sm leading-relaxed text-white outline-none focus:ring-2 focus:ring-[#D9FF3F]/60"/>
            </label>
          </div>
        </section>)}
        {draft.length === 0 ? <div className="rounded-2xl border border-dashed border-white/20 p-12 text-center text-white/45">No experience entries yet. Use Add Experience to create your first one.</div> : null}
      </div>

      <div className="sticky bottom-0 mt-8 flex flex-col gap-3 border-t border-white/10 bg-[#171717]/95 py-4 backdrop-blur sm:flex-row sm:items-center sm:justify-between">
        <p className="mono text-[10px] leading-relaxed text-white/45">{notice}</p>
        <div className="flex shrink-0 gap-2">
          <button onClick={onClose} className="inline-flex min-h-11 items-center justify-center rounded-full border border-white/20 px-5 py-3 text-xs text-white/80 hover:bg-white/10">Cancel</button>
          <button onClick={save} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#D9FF3F] px-5 py-3 text-xs font-bold text-black hover:bg-white"><Save size={15}/> Save Experiences</button>
        </div>
      </div>
    </div>
  </motion.div>;
}

type ToolkitService = {
  id: string;
  name: string;
  description: string;
  icon: "camera" | "clapperboard" | "sparkles" | "code" | "palette" | "pen-tool" | "pencil-ruler" | "layout-dashboard" | "image" | "film" | "video" | "monitor-play" | "wand-sparkles" | "lightbulb" | "aperture" | "layers" | "box" | "cuboid" | "terminal" | "workflow" | "megaphone" | "mic" | "headphones" | "brush";
};

const TOOLKIT_STORAGE_KEY = "jhonas-portfolio-toolkit-v1";

const defaultToolkitServices: ToolkitService[] = [
  { id: "graphic-layout", name: "Graphic & Layout Design", description: "Campaigns, social content, print and digital layouts.", icon: "camera" },
  { id: "video-editing", name: "Video Editing", description: "Short-form content, storytelling edits and visual pacing.", icon: "clapperboard" },
  { id: "motion-animation", name: "Motion & Animation", description: "Motion graphics, 2D/3D experiments and animated visuals.", icon: "sparkles" },
  { id: "visual-storytelling", name: "Visual Storytelling", description: "Photography, art direction and ideas shaped into stories.", icon: "code" }
];

const defaultToolTags = [
  "Adobe Photoshop", "Illustrator", "After Effects", "DaVinci Resolve",
  "Blender", "2D / 3D", "Motion Graphics", "Creative Direction"
];

const toolkitIcons = {
  camera: Camera,
  clapperboard: Clapperboard,
  sparkles: Sparkles,
  code: Code2,
  palette: Palette,
  "pen-tool": PenTool,
  "pencil-ruler": PencilRuler,
  "layout-dashboard": LayoutDashboard,
  image: Image,
  film: Film,
  video: Video,
  "monitor-play": MonitorPlay,
  "wand-sparkles": WandSparkles,
  lightbulb: Lightbulb,
  aperture: Aperture,
  layers: Layers,
  box: Box,
  cuboid: Cuboid,
  terminal: Terminal,
  workflow: Workflow,
  megaphone: Megaphone,
  mic: Mic,
  headphones: Headphones,
  brush: Brush
};

function SkillsEditor({
  services,
  tools,
  onClose,
  onSave
}: {
  services: ToolkitService[];
  tools: string[];
  onClose: () => void;
  onSave: (nextServices: ToolkitService[], nextTools: string[]) => void;
}) {
  const [draftServices, setDraftServices] = useState(services.map(item => ({ ...item })));
  const [draftTools, setDraftTools] = useState([...tools]);
  const [newTool, setNewTool] = useState("");

  const updateService = (id: string, patch: Partial<ToolkitService>) => {
    setDraftServices(prev => prev.map(item => item.id === id ? { ...item, ...patch } : item));
  };

  const addService = () => {
    setDraftServices(prev => [{
      id: "toolkit-service-" + Date.now(),
      name: "New Skill",
      description: "Add a short description of this skill.",
      icon: "sparkles"
    }, ...prev]);
  };

  const removeService = (id: string) => setDraftServices(prev => prev.filter(item => item.id !== id));

  const moveService = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= draftServices.length) return;
    setDraftServices(prev => {
      const next = [...prev];
      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });
  };

  const addTool = () => {
    const value = newTool.trim();
    if (!value) return;
    if (draftTools.some(tool => tool.toLowerCase() === value.toLowerCase())) {
      setNewTool("");
      return;
    }
    setDraftTools(prev => [...prev, value]);
    setNewTool("");
  };

  const save = () => {
    const cleanServices = draftServices.map(item => ({
      ...item,
      name: item.name.trim(),
      description: item.description.trim()
    })).filter(item => item.name);

    const cleanTools = Array.from(new Set(draftTools.map(tool => tool.trim()).filter(Boolean)));
    onSave(cleanServices, cleanTools);
    onClose();
  };

  return <motion.div className="fixed inset-0 z-[96] overflow-y-auto bg-[#171717] text-[#fff8e9]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
    <div className="sticky top-0 z-10 flex items-center justify-between border-b border-white/15 bg-[#171717]/95 px-5 py-4 backdrop-blur">
      <div>
        <p className="mono text-[10px] uppercase tracking-[.2em] text-[#D9FF3F]">Skills editor</p>
        <h2 className="display text-xl sm:text-2xl">Edit your creative toolkit</h2>
      </div>
      <button onClick={onClose} aria-label="Close skills editor" className="rounded-full border border-white/20 p-2"><X/></button>
    </div>

    <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 sm:py-9">
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="mono text-[10px] uppercase tracking-[.18em] text-white/40">{draftServices.length} skill areas</p>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-white/55">Edit the four main skill rows and the software/tool tags displayed below them.</p>
        </div>
        <button onClick={addService} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#D9FF3F] px-5 py-3 text-xs font-bold text-black hover:bg-white">
          <Plus size={15}/> Add Skill Area
        </button>
      </div>

      <div className="space-y-4">
        {draftServices.map((item, index) => <section key={item.id} className="rounded-2xl border border-white/10 bg-white/[.04] p-4 sm:p-5">
          <div className="mb-4 flex items-center justify-between gap-3">
            <p className="mono text-[10px] uppercase tracking-widest text-[#D9FF3F]">Skill Area {String(index + 1).padStart(2, "0")}</p>
            <div className="flex items-center gap-2">
              <button onClick={() => moveService(index, -1)} disabled={index === 0} aria-label="Move skill area up" className="rounded-lg border border-white/15 p-2 text-white/75 disabled:opacity-25"><ArrowUp size={14}/></button>
              <button onClick={() => moveService(index, 1)} disabled={index === draftServices.length - 1} aria-label="Move skill area down" className="rounded-lg border border-white/15 p-2 text-white/75 disabled:opacity-25"><ArrowDown size={14}/></button>
              <button onClick={() => removeService(item.id)} aria-label="Delete skill area" className="rounded-lg border border-red-300/25 p-2 text-red-300 hover:bg-red-300/10"><Trash2 size={14}/></button>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-xs text-white/55">Skill title
              <input value={item.name} onChange={event => updateService(item.id, { name: event.target.value })} placeholder="e.g. Graphic Design" className="mt-2 w-full rounded-lg bg-white/10 px-3 py-3 text-sm text-white outline-none focus:ring-2 focus:ring-[#D9FF3F]/60"/>
            </label>
            <label className="block text-xs text-white/55">Icon style
              <select value={item.icon} onChange={event => updateService(item.id, { icon: event.target.value as ToolkitService["icon"] })} className="mt-2 w-full rounded-lg bg-[#303030] px-3 py-3 text-sm text-white outline-none focus:ring-2 focus:ring-[#D9FF3F]/60">
                <optgroup label="Current icons">
                  <option value="camera">Camera</option>
                  <option value="clapperboard">Video</option>
                  <option value="sparkles">Sparkles</option>
                  <option value="code">Code</option>
                </optgroup>
                <optgroup label="20 more icon options">
                  <option value="palette">Palette</option>
                  <option value="pen-tool">Pen Tool</option>
                  <option value="pencil-ruler">Pencil & Ruler</option>
                  <option value="layout-dashboard">Layout / Dashboard</option>
                  <option value="image">Image</option>
                  <option value="film">Film</option>
                  <option value="video">Video Camera</option>
                  <option value="monitor-play">Monitor Play</option>
                  <option value="wand-sparkles">Magic Wand</option>
                  <option value="lightbulb">Lightbulb</option>
                  <option value="aperture">Aperture</option>
                  <option value="layers">Layers</option>
                  <option value="box">Box</option>
                  <option value="cuboid">3D Object</option>
                  <option value="terminal">Terminal</option>
                  <option value="workflow">Workflow</option>
                  <option value="megaphone">Megaphone</option>
                  <option value="mic">Microphone</option>
                  <option value="headphones">Headphones</option>
                  <option value="brush">Brush</option>
                </optgroup>
              </select>
            </label>
            <label className="block text-xs text-white/55 sm:col-span-2">Description
              <textarea value={item.description} onChange={event => updateService(item.id, { description: event.target.value })} rows={2} placeholder="A short description of this skill area..." className="mt-2 w-full resize-y rounded-lg bg-white/10 px-3 py-3 text-sm leading-relaxed text-white outline-none focus:ring-2 focus:ring-[#D9FF3F]/60"/>
            </label>
          </div>
        </section>)}
        {draftServices.length === 0 ? <div className="rounded-2xl border border-dashed border-white/20 p-10 text-center text-white/45">No skill areas yet. Add one to start building your toolkit.</div> : null}
      </div>

      <section className="mt-10 rounded-2xl border border-white/10 bg-white/[.04] p-4 sm:p-5">
        <div className="mb-4">
          <p className="mono text-[10px] uppercase tracking-widest text-[#D9FF3F]">Software & tools</p>
          <h3 className="display mt-2 text-2xl">Your tool tags</h3>
          <p className="mt-1 text-xs text-white/45">These appear as small tags below the skill list.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {draftTools.map((tool, index) => <div key={tool + index} className="flex items-center gap-2 rounded-full border border-white/20 px-3 py-2">
            <span className="text-xs text-white/85">{tool}</span>
            <button onClick={() => setDraftTools(prev => prev.filter((_, toolIndex) => toolIndex !== index))} aria-label={"Remove " + tool} className="text-red-300 hover:text-red-200"><X size={13}/></button>
          </div>)}
        </div>
        <div className="mt-4 flex flex-col gap-2 sm:flex-row">
          <input value={newTool} onChange={event => setNewTool(event.target.value)} onKeyDown={event => { if (event.key === "Enter") addTool(); }} placeholder="Add a software or skill tag" className="min-h-11 min-w-0 flex-1 rounded-lg bg-white/10 px-3 py-3 text-sm text-white outline-none"/>
          <button onClick={addTool} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-white/25 px-5 py-3 text-xs text-white hover:bg-white/10"><Plus size={14}/> Add Tag</button>
        </div>
      </section>

      <div className="sticky bottom-0 mt-8 flex flex-col gap-3 border-t border-white/10 bg-[#171717]/95 py-4 backdrop-blur sm:flex-row sm:items-center sm:justify-end">
        <button onClick={onClose} className="inline-flex min-h-11 items-center justify-center rounded-full border border-white/20 px-5 py-3 text-xs text-white/80 hover:bg-white/10">Cancel</button>
        <button onClick={save} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#D9FF3F] px-5 py-3 text-xs font-bold text-black hover:bg-white"><Save size={15}/> Save Skills</button>
      </div>
    </div>
  </motion.div>;
}

function ProjectCard({ project, index, onOpen }: { project: Project; index: number; onOpen: (p: Project) => void }) {
  return <motion.button layout initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .12 }} transition={{ duration: .65, delay: (index % 3) * .07, ease }} onClick={() => onOpen(project)} className="project-card group block w-full text-left">
    <div className="relative aspect-[4/3] overflow-hidden bg-[#e9e2d3]" style={{ backgroundColor: project.color }}>
      <Media
        src={project.cover}
        type={project.coverType || "image"}
        alt={project.title}
        localAssetId={project.coverLocalAssetId || project.media.find(m => m.src === project.cover)?.localAssetId}
        imageFit={project.coverFit || "cover"}
        imagePosition={(project.coverPositionX ?? 50) + "% " + (project.coverPositionY ?? 50) + "%"}
        imageScale={project.coverScale ?? 1}
        className="h-full w-full object-cover"
      />
      <span className="project-card-arrow absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-[var(--cream)] transition-transform group-hover:rotate-45"><ArrowUpRight size={18}/></span>
      <span className="mono absolute bottom-4 left-4 rounded-full bg-[var(--cream)] px-3 py-1 text-[10px] uppercase tracking-widest">{project.category}</span>
    </div>
    <div className="flex items-start justify-between gap-4 pt-4">
      <div><p className="mono text-[10px] uppercase tracking-[.2em] opacity-50">{project.client} · {project.year}</p><h3 className="display mt-1 text-2xl md:text-3xl">{project.title}</h3></div>
      <span className="mono pt-2 text-xs opacity-50">{String(index + 1).padStart(2, "0")}</span>
    </div>
  </motion.button>;
}

function ProjectModal({ project, onClose, query }: { project: Project; onClose: () => void; query: string }) {
  const gallerySections = project.gallerySections && project.gallerySections.length > 0
    ? project.gallerySections
    : [{ id: project.id + "-main", title: "Main Gallery", media: project.media || [] }];

  const matches = (title: string) => title.toLowerCase().includes(query.trim().toLowerCase());
  const firstSection = gallerySections.find(section => section.media.some(media => matches(media.alt))) || gallerySections[0];
  const [activeSectionId, setActiveSectionId] = useState(firstSection?.id || "");
  const [active, setActive] = useState(Math.max(0, firstSection?.media.findIndex(media => matches(media.alt)) ?? 0));
  const activeSection = gallerySections.find(section => section.id === activeSectionId) || gallerySections[0];
  const sectionMedia = activeSection?.media || [];
  const item = sectionMedia[active];

  const change = (next: number) => {
    if (sectionMedia.length > 0) setActive((next + sectionMedia.length) % sectionMedia.length);
  };

  useEffect(() => {
    const key = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") change(active + 1);
      if (event.key === "ArrowLeft") change(active - 1);
    };
    window.addEventListener("keydown", key);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", key);
      document.body.style.overflow = "";
    };
  }, [active, activeSectionId, onClose]);

  const selectSection = (sectionId: string) => {
    setActiveSectionId(sectionId);
    setActive(0);
  };

  return <motion.div role="dialog" aria-modal="true" aria-label={project.title} className="project-modal fixed inset-0 z-[80] overflow-y-auto bg-[#202020] text-[var(--cream)]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
    <div className="project-modal-header sticky top-0 z-10 flex items-center justify-between bg-[#202020]/90 px-5 py-4 backdrop-blur md:px-10">
      <span className="mono text-xs uppercase tracking-[.2em]">{project.client} / {project.year}</span>
      <button onClick={onClose} className="flex items-center gap-2 text-sm">Close <X size={19}/></button>
    </div>

    <div className="project-modal-content mx-auto max-w-7xl px-5 pb-20 md:px-10">
      <div className="grid gap-8 py-8 lg:grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)] lg:gap-10 lg:py-16">
        <div>
          <p className="mono text-xs uppercase tracking-[.2em] text-[var(--lime)]">{project.category}</p>
          <h2 className="display mt-5 text-5xl leading-[.95] md:text-7xl">{project.title}</h2>
          <p className="mt-7 max-w-md text-base leading-relaxed text-white/65">{project.description}</p>
          <div className="mt-8 flex flex-wrap gap-2">{project.role.map(role => <span key={role} className="rounded-full border border-white/20 px-3 py-2 text-xs">{role}</span>)}</div>
        </div>

        <div className="min-w-0">
          <p className="mono mb-3 text-[10px] uppercase tracking-[.2em] text-white/40">Project gallery sections</p>
          <div className="media-scroll mb-5 flex gap-2 overflow-x-auto pb-2">
            {gallerySections.map(section => <button
              key={section.id}
              onClick={() => selectSection(section.id)}
              className={"shrink-0 rounded-full border px-4 py-2.5 text-xs transition " + (activeSection?.id === section.id ? "border-[var(--lime)] bg-[var(--lime)] text-black" : "border-white/20 text-white/75 hover:bg-white/10")}
            >
              {section.title} <span className="ml-1 opacity-60">({section.media.length})</span>
            </button>)}
          </div>

          <div className="mb-3 flex items-center justify-between gap-3">
            <h3 className="display min-w-0 truncate text-2xl">{item?.alt || activeSection?.title || "Gallery"}</h3>
            {item?.driveId && <a className="shrink-0 rounded-full border border-white/30 px-3 py-2 text-xs" href={`https://drive.google.com/file/d/${item.driveId}/view`} target="_blank" rel="noopener noreferrer">{item.format === "pdf" ? "Open PDF" : "Open video"}</a>}
          </div>

          <div className="project-modal-media relative aspect-[4/3] overflow-hidden bg-white/10">
            {item?.driveId
              ? <iframe key={item.driveId} className="h-full w-full border-0" title={item.alt} src={`https://drive.google.com/file/d/${item.driveId}/preview`} allow="autoplay; fullscreen; encrypted-media; picture-in-picture" allowFullScreen/>
              : item
              ? <Media key={item.src} src={item.src} type={item.type} alt={item.alt} localAssetId={item.localAssetId} className="h-full w-full object-contain"/>
              : <div className="flex h-full items-center justify-center text-sm text-white/45">No media in this section yet.</div>}
          </div>

          <div className="mt-4 flex items-center justify-between">
            <span className="mono text-xs">{String(sectionMedia.length ? active + 1 : 0).padStart(2, "0")} / {String(sectionMedia.length).padStart(2, "0")}</span>
            <div className="flex gap-2">
              <button onClick={() => change(active - 1)} disabled={sectionMedia.length <= 1} aria-label="Previous item" className="rounded-full border border-white/30 p-3 disabled:opacity-30"><ArrowLeft size={17}/></button>
              <button onClick={() => change(active + 1)} disabled={sectionMedia.length <= 1} aria-label="Next item" className="rounded-full border border-white/30 p-3 disabled:opacity-30"><ArrowRight size={17}/></button>
            </div>
          </div>

          <div className="media-scroll mt-5 flex gap-3 overflow-x-auto pb-2">
            {sectionMedia.map((media, index) => <button
              key={media.localAssetId || media.src}
              onClick={() => setActive(index)}
              aria-label={"Show " + media.alt}
              className={"h-16 w-24 shrink-0 overflow-hidden border-2 " + (active === index ? "border-[var(--lime)]" : "border-transparent")}
            >
              <Media src={media.src} type={media.type} alt={media.alt} localAssetId={media.localAssetId} className="h-full w-full object-cover"/>
            </button>)}
          </div>
        </div>
      </div>
    </div>
  </motion.div>;
}


export default function Portfolio() {
  const [portfolioProjects, setPortfolioProjects] = useState<Project[]>(projects);
  const [portfolioCategories, setPortfolioCategories] = useState<string[]>(Array.from(new Set([
    ...categories.filter(category => category !== "All"),
    ...projects.map(project => project.category)
  ])));
  const [experiences, setExperiences] = useState<ExperienceItem[]>(defaultExperiences);
  const [experienceEditorOpen, setExperienceEditorOpen] = useState(false);
  const [personalInfo, setPersonalInfo] = useState<PersonalInfo>(defaultPersonalInfo);
  const [personalInfoEditorOpen, setPersonalInfoEditorOpen] = useState(false);
  const [aboutContent, setAboutContent] = useState<AboutContent>(defaultAboutContent);
  const [aboutEditorOpen, setAboutEditorOpen] = useState(false);
  const [toolkitServices, setToolkitServices] = useState<ToolkitService[]>(defaultToolkitServices);
  const [toolTags, setToolTags] = useState<string[]>(defaultToolTags);
  const [skillsEditorOpen, setSkillsEditorOpen] = useState(false);
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState<Project | null>(null);
  const [editor, setEditor] = useState(false);
  const [menu, setMenu] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    try {
      const aboutDraft = window.localStorage.getItem(ABOUT_STORAGE_KEY);
      if (aboutDraft) {
        const parsedAbout = JSON.parse(aboutDraft) as AboutContent;
        if (parsedAbout && typeof parsedAbout === "object") {
          setAboutContent({ ...defaultAboutContent, ...parsedAbout });
        }
      }

      const personalInfoDraft = window.localStorage.getItem(PERSONAL_INFO_STORAGE_KEY);
      if (personalInfoDraft) {
        const parsedPersonalInfo = JSON.parse(personalInfoDraft) as Partial<PersonalInfo>;
        if (parsedPersonalInfo && typeof parsedPersonalInfo === "object") {
          setPersonalInfo({ ...defaultPersonalInfo, ...parsedPersonalInfo });
        }
      }

      const experienceDraft = window.localStorage.getItem(EXPERIENCE_STORAGE_KEY);
      if (experienceDraft) {
        const parsedExperiences = JSON.parse(experienceDraft) as ExperienceItem[];
        if (Array.isArray(parsedExperiences)) setExperiences(parsedExperiences);
      }

      const toolkitDraft = window.localStorage.getItem(TOOLKIT_STORAGE_KEY);
      if (toolkitDraft) {
        const parsedToolkit = JSON.parse(toolkitDraft) as { services?: ToolkitService[]; tools?: string[] };
        if (Array.isArray(parsedToolkit.services)) setToolkitServices(parsedToolkit.services);
        if (Array.isArray(parsedToolkit.tools)) setToolTags(parsedToolkit.tools);
      }

      const raw = window.localStorage.getItem(PORTFOLIO_DRAFT_STORAGE_KEY);
      if (raw) {
        const saved = JSON.parse(raw) as { items?: Project[]; categoryNames?: string[]; categoryGalleries?: { name: string }[] };
        const savedProjects = Array.isArray(saved.items) ? saved.items : projects;
        if (Array.isArray(saved.items)) setPortfolioProjects(saved.items);

        // Migrate custom category labels created by the previous category-gallery editor.
        const migratedNames = Array.isArray(saved.categoryNames)
          ? saved.categoryNames
          : Array.isArray(saved.categoryGalleries)
            ? saved.categoryGalleries.map(gallery => gallery.name)
            : [];
        setPortfolioCategories(Array.from(new Set([
          ...categories.filter(category => category !== "All"),
          ...migratedNames,
          ...savedProjects.map(project => project.category)
        ].map(category => category.trim()).filter(Boolean))));
      }
    } catch {
      // Keep the published project data when browser storage is unavailable.
    }
  }, []);

  const filterOptions = useMemo(
    () => ["All", ...Array.from(new Set([
      ...portfolioCategories,
      ...portfolioProjects.map(project => project.category)
    ]))],
    [portfolioCategories, portfolioProjects]
  );
  const visible = useMemo(
    () => portfolioProjects.filter(p => (filter === "All" || p.category === filter) && [p.title, p.client, p.category, p.description, ...p.media.map(item => item.alt)].join(" ").toLowerCase().includes(query.trim().toLowerCase())),
    [portfolioProjects, filter, query]
  );
  return <main className="overflow-hidden">
    <Cursor/>
    <header className="site-header absolute left-0 right-0 top-0 z-30 grid grid-cols-[1fr_auto_1fr] items-center px-4 py-5 sm:px-6 sm:py-6 lg:px-12 lg:py-8">
      <a href="#" className="site-logo display justify-self-start text-2xl font-extrabold tracking-tighter">jc<span className="text-[var(--blue)]">.</span></a>
      <nav className="site-nav hidden items-center justify-self-center gap-6 xl:gap-9 lg:flex mono text-[11px] uppercase tracking-[.15em]"><a href="#work" className="hover:opacity-50">Work</a><a href="#about" className="hover:opacity-50">About</a><a href="#services" className="hover:opacity-50">What I do</a><a href="#personal-info" className="hover:opacity-50">Contact</a></nav>
      <button onClick={()=>setMenu(!menu)} className="editor-control justify-self-end rounded-full border border-black/20 p-2.5 lg:hidden" aria-label="Toggle navigation">{menu?<X/>:<Menu/>}</button>
      
    </header>
    <AnimatePresence>{menu && <motion.nav initial={{height:0,opacity:0}} animate={{height:"auto",opacity:1}} exit={{height:0,opacity:0}} className="absolute left-0 right-0 top-[4.5rem] z-40 overflow-hidden border-b border-black/10 bg-[var(--cream)] px-5 lg:hidden"><div className="flex flex-col gap-5 pb-8 mono text-sm uppercase">{["Work","About","Services","Contact"].map((x)=><a key={x} onClick={()=>setMenu(false)} href={`#${x==="Services"?"services":x==="Contact"?"personal-info":x.toLowerCase()}`}>{x}</a>)}</div></motion.nav>}</AnimatePresence>

    

    <section data-cursor-section className="hero-section relative flex items-center px-5 pb-24 pt-24 md:min-h-screen md:px-12 md:pt-28">
      <div className="absolute right-[8%] top-[18%] hidden h-56 w-56 rounded-full bg-[var(--pink)] md:block"/><div className="float absolute right-[14%] top-[22%] hidden rotate-12 text-[var(--blue)] md:block"><Asterisk size={105} strokeWidth={1.4}/></div>
      <div className="relative z-10 w-full">
        <motion.p initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:.7}} className="hero-kicker mono mb-8 flex items-center gap-3 text-[10px] uppercase tracking-[.24em]"><span className="h-2 w-2 rounded-full bg-[var(--green)]"/> Independent creative portfolio · Philippines</motion.p>
        <motion.h1 initial={{opacity:0,y:45}} animate={{opacity:1,y:0}} transition={{duration:.9,ease}} className="hero-title display max-w-[1200px] font-extrabold tracking-[-.085em]">MAKING<br/><span className="relative inline-block">IDEAS<span className="text-[var(--blue)]">.</span><Asterisk className="absolute -right-12 -top-5 text-[var(--orange)] md:-right-20 md:-top-10" size={60}/></span><br/><span className="text-transparent" style={{WebkitTextStroke:"1.5px #202020"}}>VISIBLE.</span></motion.h1>
      </div>
      <span className="mono absolute bottom-8 left-5 text-[9px] uppercase tracking-[.2em] opacity-45 md:left-12">Scroll to explore ↓</span><span className="mono absolute bottom-8 right-5 text-[9px] uppercase tracking-[.2em] opacity-45 md:right-12">Creative mind · Visual storyteller</span>
    </section>

    <section data-cursor-section id="bio" aria-label="Biography" className="bio-section relative isolate overflow-hidden bg-[#f0eadc]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="bio-decor bio-decor-flower float absolute left-[7%] top-[17%] flex h-16 w-16 rotate-[-14deg] items-center justify-center rounded-full bg-[var(--pink)] text-[var(--blue)] md:left-[12%] md:h-24 md:w-24">
          <Flower2 size={42} strokeWidth={1.7}/>
        </div>
        <div className="absolute left-[19%] top-[66%] hidden rotate-12 text-[var(--orange)] md:block">
          <Asterisk size={54} strokeWidth={2.2}/>
        </div>
        <div className="bio-decor bio-decor-heart float absolute right-[8%] top-[15%] flex h-14 w-14 rotate-[12deg] items-center justify-center rounded-2xl bg-[var(--lime)] text-[var(--green)] md:right-[13%] md:h-20 md:w-20">
          <Heart size={36} strokeWidth={1.8}/>
        </div>
        <div className="absolute bottom-[13%] right-[21%] hidden -rotate-12 text-[var(--blue)] md:block">
          <Sparkles size={48} strokeWidth={1.8}/>
        </div>
        <div className="absolute bottom-[17%] left-[10%] h-4 w-4 rounded-full bg-[var(--orange)] md:h-5 md:w-5"/>
        <div className="absolute right-[7%] top-[63%] h-3 w-3 rounded-full bg-[var(--pink)] md:h-4 md:w-4"/>
        <div className="absolute left-[29%] top-[12%] hidden text-[var(--blue)] md:block">
          <Star size={22} fill="currentColor"/>
        </div>
      </div>

      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center text-center">
        <p className="mono mb-7 flex items-center gap-3 text-[10px] uppercase tracking-[.25em] text-[var(--blue)]">
          <span className="h-2 w-2 rounded-full bg-[var(--orange)]"/> A little about me
          <span className="h-2 w-2 rounded-full bg-[var(--green)]"/>
        </p>
        <h2 className="bio-title display max-w-5xl tracking-[-.055em]">
          I’m <span className="text-[var(--blue)]">Jhonas</span> — a multimedia artist and creative designer turning ideas into visuals, motion and stories that connect.
        </h2>
        <a href="#work" className="mono mt-9 inline-flex items-center gap-3 rounded-full border border-black/25 px-6 py-3 text-[10px] uppercase tracking-[.18em] transition hover:bg-[var(--ink)] hover:text-[var(--cream)]">
          Explore my work <ArrowDownRight size={16}/>
        </a>
      </div>
    </section>



    <div className="overflow-hidden bg-[var(--lime)] py-4"><div className="marquee-track mono text-sm uppercase tracking-[.13em]">{Array.from({length:8},(_,i)=><span key={i} className="mx-6 flex items-center gap-6">DESIGN WITH PURPOSE <Asterisk size={18}/> STORIES IN MOTION <Asterisk size={18}/> VISUAL EXPERIMENTS <Asterisk size={18}/></span>)}</div></div>

    <section data-cursor-section id="work" className="px-5 py-24 md:px-12 md:py-36">
      <div className="mb-12 flex flex-col justify-between gap-6 md:mb-16 md:flex-row md:items-end"><div><p className="mono text-[10px] uppercase tracking-[.2em] text-[var(--blue)]">01 / Selected projects</p><h2 className="section-heading display mt-4">THE GOOD<br/>STUFF<span className="text-[var(--orange)]">.</span></h2></div><p className="max-w-xs text-sm leading-relaxed opacity-60">A collection of visual stories, experiments and collaborations. A little bit of everything, made with intention.</p></div>
      <div className="mb-8 flex flex-col gap-5 border-b border-black/15 pb-5 md:flex-row md:items-center md:justify-between"><div className="flex min-w-0 flex-wrap gap-2 pb-1">{filterOptions.map(c=><button key={c} onClick={()=>setFilter(c)} className={`shrink-0 rounded-full border px-4 py-2 text-xs transition-colors ${filter===c?"border-[var(--ink)] bg-[var(--ink)] text-white":"border-black/20 hover:bg-black/5"}`}>{c}</button>)}</div><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search projects..." aria-label="Search projects" className="w-full shrink-0 border-b border-black/25 bg-transparent py-2 text-sm outline-none placeholder:text-black/35 md:w-48"/></div>
      <motion.div layout className="grid gap-x-5 gap-y-12 sm:grid-cols-2 lg:gap-x-6 lg:gap-y-14">{visible.map((p,i)=><ProjectCard key={p.id} project={p} index={i} onOpen={setSelected}/>)}</motion.div>
      {visible.length===0 && <p className="py-24 text-center opacity-50">No projects found. Try another search.</p>}
      <div className="mt-20 border-t border-black/15 pt-6"><p className="mono text-xs uppercase tracking-widest opacity-50">{visible.length} collections · {visible.reduce((total, project) => total + project.media.length, 0)} works</p></div>
    </section>

    <section data-cursor-section id="about" className="relative isolate overflow-hidden bg-[var(--blue)] px-5 py-24 text-white md:px-12 md:py-36">
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="about-floating-icon absolute left-[17%] top-[48%] hidden text-[var(--lime)] lg:block">
          <Star size={58} strokeWidth={1.5}/>
        </div>
        <div className="about-floating-dot absolute left-[31%] top-[72%] hidden h-3 w-3 rounded-full bg-[var(--orange)] lg:block"/>
      </div>
      <div className="relative z-10 grid gap-10 lg:grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)] lg:gap-14">
        <div>
          <p className="mono text-[10px] uppercase tracking-[.2em] text-[var(--lime)]">{aboutContent.eyebrow}</p>
          <div className="float mt-12 inline-flex h-36 w-36 items-center justify-center rounded-full bg-[var(--orange)] text-[var(--ink)]">
            <Sparkles size={64} strokeWidth={1.2}/>
          </div>
        </div>
        <div>
          <h2 className="section-heading display leading-[.98]">{aboutContent.headlineFirst}<br/><span className="text-[var(--lime)]">{aboutContent.headlineSecond}</span></h2>
          <p className="mt-10 max-w-2xl text-xl leading-relaxed text-white/80">{aboutContent.paragraphOne}</p>
          <p className="mt-6 max-w-2xl leading-relaxed text-white/65">{aboutContent.paragraphTwo}</p>
          <div className="mt-12 grid grid-cols-2 gap-6 border-t border-white/25 pt-7 md:grid-cols-3">
            <div><p className="mono text-xs text-[var(--lime)]">BACKGROUND</p><p className="mt-2">{aboutContent.background}</p></div>
            <div><p className="mono text-xs text-[var(--lime)]">EDUCATION</p><p className="mt-2">{aboutContent.education}</p></div>
            <div><p className="mono text-xs text-[var(--lime)]">MINDSET</p><p className="mt-2">{aboutContent.mindset}</p></div>
          </div>
        </div>
      </div>
      <div className="relative z-10 mt-8 flex justify-start border-t border-white/15 pt-5">
        {EDITING_ENABLED ? (<button onClick={() => setAboutEditorOpen(true)} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/30 px-5 py-3 mono text-[10px] uppercase tracking-widest transition hover:-translate-y-0.5 hover:bg-white hover:text-[var(--blue)]">
          <Pencil size={14}/> Edit About
        </button>) : null}
      </div>
    </section>

    <section data-cursor-section id="experience" className="bg-[#f0eadc] px-5 py-24 md:px-12 md:py-32">
      <p className="mono text-[10px] uppercase tracking-[.2em] text-[var(--blue)]">03 / Where I’ve been creating</p>
      <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)] lg:gap-12">
        <h2 className="section-heading display">THE<br/>JOURNEY<span className="text-[var(--orange)]">.</span></h2>
        <div className="divide-y divide-black/20">
          {experiences.map((item, index) => <article key={item.id} className="py-7 first:pt-0">
            <p className="mono text-[10px] uppercase tracking-widest opacity-45">{item.role}</p>
            <h3 className="display mt-2 text-3xl">{item.company}</h3>
            <p className="mt-3 max-w-xl text-sm leading-relaxed opacity-65">{item.description}</p>
          </article>)}
          {experiences.length === 0 ? <p className="py-8 text-sm opacity-50">Add your experience entries to tell your creative journey.</p> : null}
        </div>
      </div>
      <div className="mt-8 flex justify-start border-t border-black/15 pt-5">
        {EDITING_ENABLED ? (<button onClick={() => setExperienceEditorOpen(true)} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-black/25 px-5 py-3 mono text-[10px] uppercase tracking-widest transition hover:-translate-y-0.5 hover:bg-[var(--ink)] hover:text-[var(--cream)]">
          <Pencil size={14}/> Edit Experience
        </button>) : null}
      </div>
    </section>

    <section data-cursor-section id="services" className="px-5 py-24 md:px-12 md:py-36">
      <p className="mono text-[10px] uppercase tracking-[.2em] text-[var(--blue)]">04 / The creative toolkit</p>
      <div className="mt-8 grid gap-8 lg:grid-cols-2 lg:gap-12">
        <h2 className="section-heading display">WHAT I<br/>BRING<span className="text-[var(--orange)]">.</span></h2>
        <div className="divide-y divide-black/20">
          {toolkitServices.map((service, index) => {
            const ServiceIcon = toolkitIcons[service.icon] || Code2;
            return <div key={service.id} className="group flex items-center gap-5 py-6">
              <span className="mono text-xs opacity-40">{String(index + 1).padStart(2, "0")}</span>
              <div className="flex-1">
                <h3 className="display text-2xl md:text-3xl">{service.name}</h3>
                <p className="mt-1 text-sm opacity-55">{service.description}</p>
              </div>
              <ServiceIcon className="opacity-40 transition group-hover:-translate-y-1 group-hover:rotate-6 group-hover:opacity-100" size={25}/>
            </div>;
          })}
          {toolkitServices.length === 0 ? <p className="py-8 text-sm opacity-50">Add your skill areas to show your creative toolkit.</p> : null}
        </div>
      </div>
      <div className="mt-20 flex flex-wrap gap-3 border-t border-black/15 pt-8">
        {toolTags.map((tag, index) => <span key={tag + index} className="rounded-full border border-black/20 px-4 py-2 text-xs">{tag}</span>)}
      </div>
      <div className="mt-6 flex justify-start">
        {EDITING_ENABLED ? (<button onClick={() => setSkillsEditorOpen(true)} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-black/25 px-5 py-3 mono text-[10px] uppercase tracking-widest transition hover:-translate-y-0.5 hover:bg-[var(--ink)] hover:text-[var(--cream)]">
          <Pencil size={14}/> Edit Skills
        </button>) : null}
      </div>
    </section>

    <section data-cursor-section id="personal-info" className="relative overflow-hidden bg-[var(--orange)] px-5 py-20 md:px-12 md:py-28">
      <div className="pointer-events-none absolute -right-12 -top-16 h-56 w-56 rounded-full border border-black/15 md:right-[8%] md:top-10 md:h-72 md:w-72" aria-hidden="true"/>
      <div className="pointer-events-none absolute right-[13%] top-[30%] hidden rotate-12 text-black/15 md:block" aria-hidden="true"><Asterisk size={72}/></div>

      <div className="relative z-10 grid gap-10 md:grid-cols-[.9fr_1.1fr] md:items-center">
        <div>
          <p className="mono text-[10px] uppercase tracking-[.2em]">{personalInfo.eyebrow}</p>
          <h2 className="display mt-5 max-w-2xl text-6xl leading-[.9] md:text-8xl">{personalInfo.headline}</h2>
          <p className="mt-7 max-w-md text-base leading-relaxed md:text-lg">{personalInfo.introduction}</p>
        </div>

        <div className="relative z-10 flex flex-col gap-3 md:ml-auto md:w-full md:max-w-xl">
          {personalInfo.instagram.trim() ? <a href={instagramUrl(personalInfo.instagram)} target="_blank" rel="noreferrer" className="group flex min-h-16 items-center justify-between gap-4 border-b border-black/25 py-4 transition hover:pl-2">
            <span className="flex items-center gap-4"><Instagram size={21}/><span><span className="mono block text-[9px] uppercase tracking-[.18em] opacity-55">Instagram</span><span className="mt-1 block text-lg">{personalInfo.instagram}</span></span></span>
            <ArrowUpRight size={20} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"/>
          </a> : <div className="flex min-h-16 items-center gap-4 border-b border-black/25 py-4 opacity-65"><Instagram size={21}/><span><span className="mono block text-[9px] uppercase tracking-[.18em]">Instagram</span><span className="mt-1 block text-sm">Add your Instagram in Edit Personal Info</span></span></div>}

          {personalInfo.email.trim() ? <a href={"mailto:" + personalInfo.email.trim()} className="group flex min-h-16 items-center justify-between gap-4 border-b border-black/25 py-4 transition hover:pl-2">
            <span className="flex items-center gap-4"><Mail size={21}/><span><span className="mono block text-[9px] uppercase tracking-[.18em] opacity-55">Email</span><span className="mt-1 block break-all text-lg">{personalInfo.email}</span></span></span>
            <ArrowUpRight size={20} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"/>
          </a> : <div className="flex min-h-16 items-center gap-4 border-b border-black/25 py-4 opacity-65"><Mail size={21}/><span><span className="mono block text-[9px] uppercase tracking-[.18em]">Email</span><span className="mt-1 block text-sm">Add your email in Edit Personal Info</span></span></div>}

          {personalInfo.phone.trim() ? <a href={"tel:" + personalInfo.phone.replace(/[^+0-9]/g, "")} className="group flex min-h-16 items-center justify-between gap-4 border-b border-black/25 py-4 transition hover:pl-2">
            <span className="flex items-center gap-4"><Phone size={21}/><span><span className="mono block text-[9px] uppercase tracking-[.18em] opacity-55">Contact Number</span><span className="mt-1 block text-lg">{personalInfo.phone}</span></span></span>
            <ArrowUpRight size={20} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"/>
          </a> : <div className="flex min-h-16 items-center gap-4 border-b border-black/25 py-4 opacity-65"><Phone size={21}/><span><span className="mono block text-[9px] uppercase tracking-[.18em]">Contact Number</span><span className="mt-1 block text-sm">Add your number in Edit Personal Info</span></span></div>}
        </div>
      </div>

      <div className="relative z-10 mt-8 flex justify-end border-t border-black/15 pt-5">
        {EDITING_ENABLED ? (<button onClick={() => setPersonalInfoEditorOpen(true)} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-black/40 px-5 py-3 mono text-[10px] uppercase tracking-widest transition hover:-translate-y-0.5 hover:bg-[var(--ink)] hover:text-[var(--cream)]">
          <Pencil size={14}/> Edit Personal Info
        </button>) : null}
      </div>
    </section>

    <footer data-cursor-section id="contact" className="footer-section bg-[var(--ink)] px-5 py-24 text-[var(--cream)] md:px-12 md:py-32"><p className="mono text-[10px] uppercase tracking-[.2em] text-[var(--lime)]">05 / Your turn</p><h2 className="footer-heading display mt-8 max-w-5xl">GOT A GOOD<br/>IDEA<span className="text-[var(--pink)]">?</span><br/>LET&apos;S MAKE IT.</h2><div className="mt-14 flex flex-col justify-between gap-12 border-t border-white/20 pt-8 md:flex-row md:items-end"><div><p className="max-w-sm text-white/55">Have a project, collaboration or just want to say hello? My inbox is open.</p><a href="mailto:your@email.com" className="display mt-5 inline-flex items-center gap-3 text-2xl md:text-3xl">Let&apos;s talk <MoveUpRight size={22}/></a></div><div className="flex gap-5"><a href="mailto:your@email.com" aria-label="Email" className="rounded-full border border-white/25 p-4 hover:bg-white hover:text-black"><Mail/></a></div></div><div className="footer-bottom mt-24 flex flex-col justify-between gap-3 border-t border-white/15 pt-6 mono text-[9px] uppercase tracking-[.2em] text-white/35 md:flex-row"><span>© {new Date().getFullYear()} Jhonas Cabutin</span><span>Made with curiosity & good energy</span><a href="#" className="text-[var(--lime)]">Back to top ↑</a></div></footer>

    {EDITING_ENABLED ? (<button onClick={()=>setEditor(true)} className="editor-control fixed bottom-4 right-4 z-50 flex items-center gap-2 rounded-full bg-[var(--lime)] px-4 py-3 text-[10px] font-bold uppercase tracking-widest text-[var(--ink)] shadow-xl transition hover:-translate-y-1 sm:bottom-5 sm:right-5"><ImagePlus size={15}/> Edit portfolio</button>) : null}
    <AnimatePresence>{selected && <ProjectModal project={selected} query={query} onClose={()=>setSelected(null)}/>}</AnimatePresence>
    <AnimatePresence>{EDITING_ENABLED && aboutEditorOpen && <AboutEditor
      content={aboutContent}
      onClose={() => setAboutEditorOpen(false)}
      onSave={saved => {
        try {
          window.localStorage.setItem(ABOUT_STORAGE_KEY, JSON.stringify(saved));
          setAboutContent(saved);
        } catch {
          window.alert("Could not save the About section in this browser. Check available storage space and try again.");
        }
      }}
    />}</AnimatePresence>
    <AnimatePresence>{EDITING_ENABLED && personalInfoEditorOpen && <PersonalInfoEditor
      info={personalInfo}
      onClose={() => setPersonalInfoEditorOpen(false)}
      onSave={saved => {
        try {
          window.localStorage.setItem(PERSONAL_INFO_STORAGE_KEY, JSON.stringify(saved));
          setPersonalInfo(saved);
        } catch {
          window.alert("Could not save personal information in this browser. Check available storage space and try again.");
        }
      }}
    />}</AnimatePresence>
    <AnimatePresence>{EDITING_ENABLED && experienceEditorOpen && <ExperienceEditor
      experiences={experiences}
      onClose={() => setExperienceEditorOpen(false)}
      onSave={saved => {
        try {
          window.localStorage.setItem(EXPERIENCE_STORAGE_KEY, JSON.stringify(saved));
          setExperiences(saved);
        } catch {
          window.alert("Could not save experiences in this browser. Check available storage space and try again.");
        }
      }}
    />}</AnimatePresence>
    <AnimatePresence>{EDITING_ENABLED && skillsEditorOpen && <SkillsEditor
      services={toolkitServices}
      tools={toolTags}
      onClose={() => setSkillsEditorOpen(false)}
      onSave={(savedServices, savedTools) => {
        try {
          window.localStorage.setItem(TOOLKIT_STORAGE_KEY, JSON.stringify({ services: savedServices, tools: savedTools }));
          setToolkitServices(savedServices);
          setToolTags(savedTools);
        } catch {
          window.alert("Could not save skills in this browser. Check available storage space and try again.");
        }
      }}
    />}</AnimatePresence>
    <AnimatePresence>{EDITING_ENABLED && editor && <Editor onClose={()=>setEditor(false)} onSave={(savedProjects, savedCategories) => { setPortfolioProjects(savedProjects); setPortfolioCategories(savedCategories); }}/>}</AnimatePresence>
  </main>;
}
