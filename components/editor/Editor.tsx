"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDown, ArrowUp, Download, Plus, Save, Trash2, Upload, X } from "lucide-react";
import { PORTFOLIO_DRAFT_STORAGE_KEY, projects as initialProjects, type Project, type MediaItem } from "@/data/projects";
import { getLocalMedia, saveLocalMedia } from "@/lib/local-media";

type EditorMedia = MediaItem & { previewSrc?: string };

type DraftProject = Omit<Project, "media"> & { media: EditorMedia[] };

function EditorMediaPreview({ media }: { media: EditorMedia }) {
  const [displaySrc, setDisplaySrc] = useState<string | null>(media.previewSrc || (media.localAssetId ? null : media.src));

  useEffect(() => {
    let cancelled = false;
    let objectUrl: string | undefined;

    if (media.previewSrc) {
      setDisplaySrc(media.previewSrc);
      return;
    }

    if (!media.localAssetId) {
      setDisplaySrc(media.src);
      return;
    }

    setDisplaySrc(null);
    getLocalMedia(media.localAssetId)
      .then(blob => {
        if (cancelled) return;
        if (blob) {
          objectUrl = URL.createObjectURL(blob);
          setDisplaySrc(objectUrl);
        } else {
          setDisplaySrc(media.src);
        }
      })
      .catch(() => {
        if (!cancelled) setDisplaySrc(media.src);
      });

    return () => {
      cancelled = true;
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [media.previewSrc, media.localAssetId, media.src]);

  if (displaySrc === null) return <div className="flex h-full items-center justify-center text-xs text-white/40">Loading saved media…</div>;
  return media.type === "video"
    ? <video src={displaySrc} controls className="h-full w-full object-contain"/>
    : <img src={displaySrc} alt={media.alt} className="h-full w-full object-contain"/>;
}

export default function Editor({ onClose, onSave }: { onClose: () => void; onSave: (savedProjects: Project[]) => void }) {
  const [items, setItems] = useState<DraftProject[]>(initialProjects.map(p => ({ ...p, media: p.media.map(m => ({ ...m })) })));
  const [active, setActive] = useState(initialProjects[0]?.id || "");
  const [notice, setNotice] = useState("Local preview only. Export your project data and copy the original media files into the matching public folder.");
  const [title, setTitle] = useState("");
  const [client, setClient] = useState("");
  const [category, setCategory] = useState("Graphic Design");
  const [storageReady, setStorageReady] = useState(false);
  const current = items.find(p => p.id === active);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(PORTFOLIO_DRAFT_STORAGE_KEY);
      if (raw) {
        const saved = JSON.parse(raw) as { items?: DraftProject[]; active?: string };
        if (Array.isArray(saved.items)) {
          const restored = saved.items.map(project => ({
            ...project,
            media: Array.isArray(project.media)
              ? project.media.map(({ previewSrc, ...media }) => media)
              : []
          }));
          setItems(restored);
          setActive(saved.active && restored.some(project => project.id === saved.active)
            ? saved.active
            : restored[0]?.id || "");
          setNotice("Restored your saved draft and locally stored media from this browser. Add original files to public/images or public/videos when you are ready to publish.");
        }
      }
    } catch {
      setNotice("The saved browser draft could not be read. You can still edit and export the current projects.");
    } finally {
      setStorageReady(true);
    }
  }, []);

  const cleanProjects = () => items.map(project => ({
    ...project,
    media: project.media.map(({ previewSrc, ...media }) => media)
  }));

  const saveDraft = () => {
    if (!storageReady) {
      setNotice("Editor is still loading. Please try Save Changes again.");
      return;
    }
    const cleaned = cleanProjects();
    try {
      window.localStorage.setItem(PORTFOLIO_DRAFT_STORAGE_KEY, JSON.stringify({
        items: cleaned,
        active
      }));
      onSave(cleaned);
      setNotice("Saved! Your project details, ordering and media paths are saved in this browser and shown in this portfolio. Original image/video files are not uploaded to GitHub; use Export project data and copy the originals into the public folders to publish them.");
    } catch {
      setNotice("Could not save this draft in browser storage. Try removing large amounts of project data, then export your project data as a backup.");
    }
  };

  const updateCurrent = (patch: Partial<DraftProject>) => {
    setItems(prev => prev.map(p => p.id === active ? { ...p, ...patch } : p));
  };

  const addFiles = async (files: FileList | null) => {
    if (!files || !current) return;
    const projectId = current.id;
    setNotice("Saving selected media in this browser…");

    try {
      const added = await Promise.all(Array.from(files).map(async (file, index) => {
        const isVideo = file.type.startsWith("video/");
        const safeName = file.name.toLowerCase().replace(/[^a-z0-9._-]+/g, "-");
        const path = `/${isVideo ? "videos" : "images"}/${projectId}/${Date.now()}-${index}-${safeName}`;
        const localAssetId = await saveLocalMedia(file);
        return {
          src: path,
          type: (isVideo ? "video" : "image") as "image" | "video",
          alt: file.name,
          localAssetId,
          previewSrc: URL.createObjectURL(file)
        };
      }));

      const firstImage = added.find(media => media.type === "image");
      setItems(prev => prev.map(project => project.id === projectId ? {
        ...project,
        media: [...project.media, ...added],
        ...(firstImage && project.media.length === 0
          ? { cover: firstImage.src, coverType: "image" as const, coverLocalAssetId: firstImage.localAssetId }
          : {})
      } : project));

      setNotice("Media added and stored in this browser. It will remain visible after Save Changes and when you reopen this site in the same browser. Add the original files to the matching public folders when publishing to GitHub.");
    } catch {
      setNotice("The file could not be stored in this browser. Check available storage space, then try the upload again.");
    }
  };

  const create = () => {
    if (!title.trim()) return;
    const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
    const id = `${slug}-${Date.now().toString().slice(-4)}`;
    const project: DraftProject = {
      id, title: title.trim(), client: client.trim() || "Independent", category: category.trim() || "Other",
      year: String(new Date().getFullYear()), description: "Add a project description.", cover: "/images/replace-me/cover.webp",
      color: "#D9FF3F", role: ["Creative production"], media: []
    };
    setItems(prev => [project, ...prev]);
    setActive(id);
    setTitle("");
    setClient("");
    setNotice("Project draft created. Add a description, roles and media before exporting.");
  };

  const removeProject = () => {
    if (!current) return;
    const remaining = items.filter(p => p.id !== active);
    setItems(remaining);
    setActive(remaining[0]?.id || "");
    setNotice("Project removed from this local draft. Export to keep the change.");
  };

  const moveProject = (direction: -1 | 1) => {
    const index = items.findIndex(p => p.id === active);
    const target = index + direction;
    if (index < 0 || target < 0 || target >= items.length) return;
    const next = [...items];
    [next[index], next[target]] = [next[target], next[index]];
    setItems(next);
  };

  const moveMedia = (index: number, direction: -1 | 1) => {
    if (!current) return;
    const target = index + direction;
    if (target < 0 || target >= current.media.length) return;
    const media = [...current.media];
    [media[index], media[target]] = [media[target], media[index]];
    updateCurrent({ media });
  };

  const removeMedia = (index: number) => {
    if (!current) return;
    const media = current.media.filter((_, i) => i !== index);
    const firstImage = media.find(m => m.type === "image");
    const removingCover = current.cover === current.media[index]?.src;
    updateCurrent({
      media,
      ...(removingCover ? {
        cover: firstImage?.src || "/images/replace-me/cover.webp",
        coverType: firstImage ? "image" as const : undefined,
        coverLocalAssetId: firstImage?.localAssetId
      } : {})
    });
  };

  const exportData = () => {
    const clean = items.map(({ coverLocalAssetId, ...project }) => ({
      ...project,
      media: project.media.map(({ previewSrc, localAssetId, ...media }) => media)
    }));
    const source = `export type MediaItem = {
  src: string;
  type: "image" | "video";
  alt: string;
  caption?: string;
};

export type Project = {
  id: string;
  title: string;
  client: string;
  category: string;
  year: string;
  description: string;
  cover: string;
  coverType?: "image" | "video";
  featured?: boolean;
  color: string;
  role: string[];
  media: MediaItem[];
};

export const projects: Project[] = ${JSON.stringify(clean, null, 2)};

export const categories = ["All", ...Array.from(new Set(projects.map(project => project.category)))];
`;
    const blob = new Blob([source], { type: "text/typescript" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "projects.ts";
    anchor.click();
    URL.revokeObjectURL(url);
    setNotice("Project data exported as projects.ts. Replace data/projects.ts with it, then copy the originals to the exact public paths shown in the exported file.");
  };

  return <motion.div className="fixed inset-0 z-[90] overflow-y-auto bg-[#171717] text-[#fff8e9]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
    <div className="sticky top-0 z-10 flex items-center justify-between border-b border-white/15 bg-[#171717]/95 px-5 py-4 backdrop-blur">
      <div><p className="mono text-[10px] uppercase tracking-[.2em] text-[#D9FF3F]">Local editor / no CMS</p><h2 className="display text-xl">Portfolio studio</h2></div>
      <button onClick={onClose} className="rounded-full border border-white/20 p-2" aria-label="Close editor"><X /></button>
    </div>
    <div className="editor-shell mx-auto grid max-w-7xl gap-6 px-5 py-6 xl:grid-cols-[270px_1fr] xl:gap-8 xl:px-10 xl:py-8">
      <aside>
        <div className="mb-4 flex items-center justify-between"><p className="mono text-[10px] uppercase tracking-widest text-white/45">Projects · {items.length}</p><div className="flex gap-1"><button onClick={() => moveProject(-1)} disabled={!current || items[0]?.id === active} aria-label="Move project up" className="rounded border border-white/15 p-2 disabled:opacity-25"><ArrowUp size={14}/></button><button onClick={() => moveProject(1)} disabled={!current || items[items.length - 1]?.id === active} aria-label="Move project down" className="rounded border border-white/15 p-2 disabled:opacity-25"><ArrowDown size={14}/></button></div></div>
        <div className="editor-project-list flex flex-row gap-2 overflow-x-auto pb-2 xl:flex-col xl:overflow-visible">{items.map(p => <button key={p.id} onClick={() => setActive(p.id)} className={`shrink-0 rounded-lg px-4 py-3 text-left text-sm xl:w-full ${p.id === active ? "bg-[#D9FF3F] text-black" : "bg-white/5 hover:bg-white/10"}`}>{p.title}<span className="mt-1 block text-[10px] opacity-55">{p.client}</span></button>)}</div>
        <button onClick={removeProject} disabled={!current} className="mt-5 flex items-center gap-2 text-xs text-red-300 disabled:opacity-30"><Trash2 size={14}/> Delete selected project</button>
      </aside>
      <div className="min-w-0">
        <div className="mb-8 rounded-xl border border-white/10 bg-white/5 p-5">
          <h3 className="display text-2xl">Create a project</h3>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3"><input value={title} onChange={e => setTitle(e.target.value)} placeholder="Project title" className="rounded-lg bg-black/30 px-3 py-3 text-sm outline-none"/><input value={client} onChange={e => setClient(e.target.value)} placeholder="Client / brand" className="rounded-lg bg-black/30 px-3 py-3 text-sm outline-none"/><input value={category} onChange={e => setCategory(e.target.value)} placeholder="Category" className="rounded-lg bg-black/30 px-3 py-3 text-sm outline-none"/></div>
          <button onClick={create} className="mt-3 inline-flex items-center gap-2 rounded-full bg-[#D9FF3F] px-4 py-2 text-xs font-bold text-black"><Plus size={14}/> Add project draft</button>
        </div>
        {current ? <div>
          <div className="flex flex-wrap items-end justify-between gap-4"><div><p className="mono text-[10px] uppercase tracking-widest text-white/45">Selected project</p><h3 className="display mt-2 text-4xl">{current.title}</h3></div><label className="editor-control flex cursor-pointer items-center gap-2 rounded-full border border-white/20 px-4 py-3 text-xs hover:bg-white/10"><Upload size={15}/> Add images / videos<input type="file" accept="image/*,video/mp4,video/webm" multiple className="hidden" onChange={e => { addFiles(e.target.files); e.currentTarget.value = ""; }}/></label></div>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-2">
            <label className="text-xs text-white/55">Project title<input value={current.title} onChange={e => updateCurrent({ title: e.target.value })} className="mt-2 w-full rounded-lg bg-white/10 px-3 py-3 text-sm text-white outline-none"/></label>
            <label className="text-xs text-white/55">Client / brand<input value={current.client} onChange={e => updateCurrent({ client: e.target.value })} className="mt-2 w-full rounded-lg bg-white/10 px-3 py-3 text-sm text-white outline-none"/></label>
            <label className="text-xs text-white/55">Category<input value={current.category} onChange={e => updateCurrent({ category: e.target.value })} className="mt-2 w-full rounded-lg bg-white/10 px-3 py-3 text-sm text-white outline-none"/></label>
            <label className="text-xs text-white/55">Year<input value={current.year} onChange={e => updateCurrent({ year: e.target.value })} className="mt-2 w-full rounded-lg bg-white/10 px-3 py-3 text-sm text-white outline-none"/></label>
            <label className="text-xs text-white/55 sm:col-span-2">Description<textarea value={current.description} onChange={e => updateCurrent({ description: e.target.value })} rows={3} className="mt-2 w-full rounded-lg bg-white/10 px-3 py-3 text-sm text-white outline-none"/></label>
          </div>
          <div className="mt-7 flex items-center justify-between"><p className="mono text-[10px] uppercase tracking-widest text-white/45">Media gallery · {current.media.length} items</p><p className="text-[10px] text-white/35">Use arrows to reorder</p></div>
          <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{current.media.map((m, index) => <div key={m.src} className="overflow-hidden rounded-lg border border-white/10 bg-white/5">
            <div className="aspect-[4/3] bg-black/30"><EditorMediaPreview media={m}/></div>
            <div className="flex items-center justify-between gap-2 p-2"><span className="min-w-0 truncate text-[10px] text-white/55">{m.alt}</span><div className="flex shrink-0 gap-1"><button onClick={() => moveMedia(index,-1)} disabled={index===0} aria-label="Move media left" className="rounded border border-white/15 p-1.5 disabled:opacity-25"><ArrowUp size={12}/></button><button onClick={() => moveMedia(index,1)} disabled={index===current.media.length-1} aria-label="Move media right" className="rounded border border-white/15 p-1.5 disabled:opacity-25"><ArrowDown size={12}/></button><button onClick={() => removeMedia(index)} aria-label="Remove media" className="rounded border border-red-300/30 p-1.5 text-red-300"><Trash2 size={12}/></button></div></div>
          </div>)}</div>
        </div> : <div className="rounded-xl border border-dashed border-white/20 p-14 text-center text-white/45">Choose a project or create a new one.</div>}
        <div className="mt-10 rounded-xl border border-[#D9FF3F]/30 bg-[#D9FF3F]/[.07] p-5">
          <p className="mono text-xs leading-relaxed text-[#D9FF3F]">{notice}</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <button onClick={saveDraft} disabled={!storageReady} className="inline-flex items-center gap-2 rounded-full bg-[#D9FF3F] px-5 py-3 text-xs font-bold text-black transition hover:bg-white disabled:cursor-wait disabled:opacity-50"><Save size={15}/> Save Changes</button>
            <button onClick={exportData} className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-3 text-xs font-semibold text-white transition hover:bg-white/10"><Download size={15}/> Export project data</button>
          </div>
        </div>
        <p className="mt-5 text-xs leading-relaxed text-white/40">This editor creates previews in your browser only. Because the portfolio has no backend or database, it cannot publish media or update GitHub from the live site. After export, copy originals from your computer to the suggested public paths, replace data/projects.ts with the export, then commit and push to GitHub.</p>
      </div>
    </div>
  </motion.div>;
}
