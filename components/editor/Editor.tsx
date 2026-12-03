"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUp, Download, Plus, Save, Trash2, Upload, X } from "lucide-react";
import {
  PORTFOLIO_DRAFT_STORAGE_KEY,
  projects as initialProjects,
  categories as initialCategories,
  categoryGalleries as initialCategoryGalleries,
  type CategoryGallery,
  type GallerySection,
  type Project,
  type MediaItem
} from "@/data/projects";
import { getLocalMedia, saveLocalMedia } from "@/lib/local-media";

type EditorMedia = MediaItem & { previewSrc?: string };
type DraftGallerySection = Omit<GallerySection, "media"> & { media: EditorMedia[] };
type DraftProject = Omit<Project, "media" | "gallerySections"> & {
  media: EditorMedia[];
  gallerySections: DraftGallerySection[];
};
type DraftCategoryGallery = Omit<CategoryGallery, "media"> & { media: EditorMedia[] };

function makeCategoryId(name: string) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "") + "-" + Date.now().toString(36);
}

function defaultCategoryGalleries(projects: Project[]): DraftCategoryGallery[] {
  const names = Array.from(new Set([
    ...initialCategoryGalleries.map(gallery => gallery.name),
    ...initialCategories.filter(name => name !== "All"),
    ...projects.map(project => project.category)
  ]));
  return names.map(name => ({
    id: name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""),
    name,
    media: []
  }));
}

function toDraftProject(project: Project): DraftProject {
  const sourceSections = project.gallerySections && project.gallerySections.length > 0
    ? project.gallerySections
    : [{ id: project.id + "-main", title: "Main Gallery", media: project.media || [] }];

  const gallerySections = sourceSections.map(section => ({
    ...section,
    media: (section.media || []).map(media => ({ ...media }))
  }));

  return {
    ...project,
    gallerySections,
    media: gallerySections.reduce((all, section) => all.concat(section.media), [] as EditorMedia[])
  };
}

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

export default function Editor({ onClose, onSave }: { onClose: () => void; onSave: (savedProjects: Project[], savedCategoryGalleries: CategoryGallery[]) => void }) {
  const [items, setItems] = useState<DraftProject[]>(initialProjects.map(toDraftProject));
  const [categoryGalleryItems, setCategoryGalleryItems] = useState<DraftCategoryGallery[]>(() => defaultCategoryGalleries(initialProjects));
  const [activeCategoryGallery, setActiveCategoryGallery] = useState("");
  const [newCategoryName, setNewCategoryName] = useState("");
  const [active, setActive] = useState(initialProjects[0]?.id || "");
  const [notice, setNotice] = useState("Create named gallery sections for each project, then upload separate sets of photos or videos into each section.");
  const [title, setTitle] = useState("");
  const [client, setClient] = useState("");
  const [category, setCategory] = useState("Graphic Design");
  const [storageReady, setStorageReady] = useState(false);
  const current = items.find(project => project.id === active);
  const selectedCategoryGallery = categoryGalleryItems.find(gallery => gallery.id === activeCategoryGallery) || categoryGalleryItems[0];

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(PORTFOLIO_DRAFT_STORAGE_KEY);
      if (raw) {
        const saved = JSON.parse(raw) as { items?: Project[]; active?: string; categoryGalleries?: CategoryGallery[]; activeCategoryGallery?: string };
        const restored = Array.isArray(saved.items) ? saved.items.map(project => toDraftProject(project)) : initialProjects.map(toDraftProject);
        if (Array.isArray(saved.items)) {
          setItems(restored);
          setActive(saved.active && restored.some(project => project.id === saved.active)
            ? saved.active
            : restored[0]?.id || "");
        }
        const restoredGalleries = Array.isArray(saved.categoryGalleries)
          ? saved.categoryGalleries.map(gallery => ({ ...gallery, media: (gallery.media || []).map(media => ({ ...media })) }))
          : [];
        const defaults = defaultCategoryGalleries(restored);
        const mergedGalleries = [...restoredGalleries];
        for (const gallery of defaults) {
          if (!mergedGalleries.some(existing => existing.name.toLowerCase() === gallery.name.toLowerCase())) {
            mergedGalleries.push(gallery);
          }
        }
        setCategoryGalleryItems(mergedGalleries);
        setActiveCategoryGallery(saved.activeCategoryGallery && mergedGalleries.some(gallery => gallery.id === saved.activeCategoryGallery)
          ? saved.activeCategoryGallery
          : mergedGalleries[0]?.id || "");
        if (Array.isArray(saved.items) || restoredGalleries.length > 0) {
          setNotice("Restored your saved project galleries and category image collections from this browser.");
        }
      }
    } catch {
      setNotice("The saved browser draft could not be read. You can still edit and export the current projects.");
    } finally {
      setStorageReady(true);
    }
  }, []);

  const flattenSections = (sections: DraftGallerySection[]) =>
    sections.reduce((all, section) => all.concat(section.media), [] as EditorMedia[]);

  const updateCurrentSections = (sections: DraftGallerySection[], extra: Partial<DraftProject> = {}) => {
    if (!current) return;
    setItems(prev => prev.map(project => project.id === active
      ? { ...project, ...extra, gallerySections: sections, media: flattenSections(sections) }
      : project
    ));
  };

  const cleanProjects = (): Project[] => items.map(project => {
    const cleanSections: GallerySection[] = project.gallerySections.map(section => ({
      id: section.id,
      title: section.title,
      media: section.media.map(({ previewSrc, ...media }) => media)
    }));

    return {
      ...project,
      gallerySections: cleanSections,
      media: cleanSections.reduce((all, section) => all.concat(section.media), [] as MediaItem[])
    };
  });

  const saveDraft = () => {
    if (!storageReady) {
      setNotice("Editor is still loading. Please try Save Changes again.");
      return;
    }
    const cleaned = cleanProjects();
    const cleanedCategoryGalleries: CategoryGallery[] = categoryGalleryItems.map(gallery => ({
      id: gallery.id,
      name: gallery.name,
      media: gallery.media.map(({ previewSrc, ...media }) => media)
    }));
    try {
      window.localStorage.setItem(PORTFOLIO_DRAFT_STORAGE_KEY, JSON.stringify({
        items: cleaned,
        active,
        categoryGalleries: cleanedCategoryGalleries,
        activeCategoryGallery
      }));
      onSave(cleaned, cleanedCategoryGalleries);
      setNotice("Saved! Your project galleries and separate category image collections are saved in this browser. Original files still need to be added to GitHub when publishing.");
    } catch {
      setNotice("Could not save this draft in browser storage. Try exporting your project data as a backup.");
    }
  };

  const updateCurrent = (patch: Partial<DraftProject>) => {
    setItems(prev => prev.map(project => project.id === active ? { ...project, ...patch } : project));
  };

  const addCategory = () => {
    const name = newCategoryName.trim();
    if (!name) return;
    const existing = categoryGalleryItems.find(gallery => gallery.name.toLowerCase() === name.toLowerCase());
    if (existing) {
      setActiveCategoryGallery(existing.id);
      setNotice("That category already exists. Its image collection is now selected.");
      setNewCategoryName("");
      return;
    }
    const gallery: DraftCategoryGallery = { id: makeCategoryId(name), name, media: [] };
    setCategoryGalleryItems(prev => [...prev, gallery]);
    setActiveCategoryGallery(gallery.id);
    setNewCategoryName("");
    setNotice("Category created. Upload images or videos into this category collection.");
  };

  const addCategoryFiles = async (files: FileList | null, galleryId: string) => {
    if (!files) return;
    const target = categoryGalleryItems.find(gallery => gallery.id === galleryId);
    if (!target) return;
    setNotice("Saving media to " + target.name + "…");
    try {
      const added = await Promise.all(Array.from(files).map(async (file, index) => {
        const isVideo = file.type.startsWith("video/");
        const safeName = file.name.toLowerCase().replace(/[^a-z0-9._-]+/g, "-");
        const folder = target.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
        const path = "/" + (isVideo ? "videos" : "images") + "/categories/" + folder + "/" + Date.now() + "-" + index + "-" + safeName;
        const localAssetId = await saveLocalMedia(file);
        return {
          src: path,
          type: (isVideo ? "video" : "image") as "image" | "video",
          alt: file.name,
          localAssetId,
          previewSrc: URL.createObjectURL(file)
        };
      }));
      setCategoryGalleryItems(prev => prev.map(gallery => gallery.id === galleryId
        ? { ...gallery, media: [...gallery.media, ...added] }
        : gallery
      ));
      setNotice(added.length + " file(s) added to " + target.name + ". Click Save Changes to keep this category collection.");
    } catch {
      setNotice("The category media could not be stored in this browser. Check available storage space and try again.");
    }
  };

  const moveCategoryMedia = (galleryId: string, index: number, direction: -1 | 1) => {
    setCategoryGalleryItems(prev => prev.map(gallery => {
      if (gallery.id !== galleryId) return gallery;
      const target = index + direction;
      if (target < 0 || target >= gallery.media.length) return gallery;
      const media = [...gallery.media];
      [media[index], media[target]] = [media[target], media[index]];
      return { ...gallery, media };
    }));
  };

  const removeCategoryMedia = (galleryId: string, index: number) => {
    setCategoryGalleryItems(prev => prev.map(gallery => gallery.id === galleryId
      ? { ...gallery, media: gallery.media.filter((_, mediaIndex) => mediaIndex !== index) }
      : gallery
    ));
  };

  const addSection = () => {
    if (!current) return;
    const sectionNumber = current.gallerySections.length + 1;
    const newSection: DraftGallerySection = {
      id: current.id + "-section-" + Date.now(),
      title: "Section " + sectionNumber,
      media: []
    };
    updateCurrentSections([...current.gallerySections, newSection]);
    setNotice("New gallery section added. Rename it, then upload photos or videos directly into that section.");
  };

  const renameSection = (sectionId: string, newTitle: string) => {
    if (!current) return;
    updateCurrentSections(current.gallerySections.map(section =>
      section.id === sectionId ? { ...section, title: newTitle } : section
    ));
  };

  const removeSection = (sectionId: string) => {
    if (!current) return;
    if (current.gallerySections.length <= 1) {
      setNotice("Every project needs at least one gallery section. Rename this section or clear its media instead.");
      return;
    }

    const removed = current.gallerySections.find(section => section.id === sectionId);
    const sections = current.gallerySections.filter(section => section.id !== sectionId);
    const remainingMedia = flattenSections(sections);
    const coverRemoved = removed ? removed.media.some(media => media.src === current.cover) : false;
    const firstImage = remainingMedia.find(media => media.type === "image");

    updateCurrentSections(sections, coverRemoved ? {
      cover: firstImage?.src || "/images/replace-me/cover.webp",
      coverType: firstImage ? "image" : undefined,
      coverLocalAssetId: firstImage?.localAssetId
    } : {});
    setNotice("Gallery section removed from this project.");
  };

  const addFiles = async (files: FileList | null, sectionId: string) => {
    if (!files || !current) return;
    const projectId = current.id;
    const targetSection = current.gallerySections.find(section => section.id === sectionId);
    if (!targetSection) return;

    setNotice("Adding media to " + targetSection.title + "…");

    try {
      const added = await Promise.all(Array.from(files).map(async (file, index) => {
        const isVideo = file.type.startsWith("video/");
        const safeName = file.name.toLowerCase().replace(/[^a-z0-9._-]+/g, "-");
        const path = "/" + (isVideo ? "videos" : "images") + "/" + projectId + "/" + sectionId + "/" + Date.now() + "-" + index + "-" + safeName;
        const localAssetId = await saveLocalMedia(file);

        return {
          src: path,
          type: (isVideo ? "video" : "image") as "image" | "video",
          alt: file.name,
          localAssetId,
          previewSrc: URL.createObjectURL(file)
        };
      }));

      const firstImage = current.media.length === 0 ? added.find(media => media.type === "image") : undefined;
      const sections = current.gallerySections.map(section => section.id === sectionId
        ? { ...section, media: [...section.media, ...added] }
        : section
      );

      updateCurrentSections(sections, firstImage ? {
        cover: firstImage.src,
        coverType: "image",
        coverLocalAssetId: firstImage.localAssetId
      } : {});

      setNotice(added.length + " file(s) added to " + targetSection.title + " and stored in this browser. Click Save Changes to keep the project layout.");
    } catch {
      setNotice("Some files could not be stored in this browser. Check available storage space, then try uploading them again.");
    }
  };

  const moveMedia = (sectionId: string, index: number, direction: -1 | 1) => {
    if (!current) return;
    const sections = current.gallerySections.map(section => {
      if (section.id !== sectionId) return section;
      const target = index + direction;
      if (target < 0 || target >= section.media.length) return section;
      const media = [...section.media];
      [media[index], media[target]] = [media[target], media[index]];
      return { ...section, media };
    });
    updateCurrentSections(sections);
  };

  const removeMedia = (sectionId: string, index: number) => {
    if (!current) return;
    const removed = current.gallerySections.find(section => section.id === sectionId)?.media[index];
    const sections = current.gallerySections.map(section => section.id === sectionId
      ? { ...section, media: section.media.filter((_, mediaIndex) => mediaIndex !== index) }
      : section
    );
    const allRemainingMedia = flattenSections(sections);
    const removingCover = removed?.src === current.cover;
    const firstImage = allRemainingMedia.find(media => media.type === "image");

    updateCurrentSections(sections, removingCover ? {
      cover: firstImage?.src || "/images/replace-me/cover.webp",
      coverType: firstImage ? "image" : undefined,
      coverLocalAssetId: firstImage?.localAssetId
    } : {});
  };

  const create = () => {
    if (!title.trim()) return;
    const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
    const id = slug + "-" + Date.now().toString().slice(-4);
    const project: DraftProject = {
      id,
      title: title.trim(),
      client: client.trim() || "Independent",
      category: category.trim() || "Other",
      year: String(new Date().getFullYear()),
      description: "Add a project description.",
      cover: "/images/replace-me/cover.webp",
      color: "#D9FF3F",
      role: ["Creative production"],
      media: [],
      gallerySections: [{ id: id + "-main", title: "Main Gallery", media: [] }]
    };
    setItems(prev => [project, ...prev]);
    if (!categoryGalleryItems.some(gallery => gallery.name.toLowerCase() === project.category.toLowerCase())) {
      setCategoryGalleryItems(prev => [...prev, { id: makeCategoryId(project.category), name: project.category, media: [] }]);
    }
    setActive(id);
    setTitle("");
    setClient("");
    setNotice("Project draft created with a Main Gallery section. Add more sections whenever you need them.");
  };

  const removeProject = () => {
    if (!current) return;
    const remaining = items.filter(project => project.id !== active);
    setItems(remaining);
    setActive(remaining[0]?.id || "");
    setNotice("Project removed from this local draft. Export to keep the change.");
  };

  const moveProject = (direction: -1 | 1) => {
    const index = items.findIndex(project => project.id === active);
    const target = index + direction;
    if (index < 0 || target < 0 || target >= items.length) return;
    const next = [...items];
    [next[index], next[target]] = [next[target], next[index]];
    setItems(next);
  };

  const exportData = () => {
    const clean = items.map(project => {
      const cleanSections = project.gallerySections.map(section => ({
        id: section.id,
        title: section.title,
        media: section.media.map(({ previewSrc, localAssetId, ...media }) => media)
      }));
      const { coverLocalAssetId, ...withoutLocalCoverId } = project;

      return {
        ...withoutLocalCoverId,
        gallerySections: cleanSections,
        media: cleanSections.reduce((all, section) => all.concat(section.media), [] as MediaItem[])
      };
    });

    const cleanCategoryGalleries: CategoryGallery[] = categoryGalleryItems.map(gallery => ({
      id: gallery.id,
      name: gallery.name,
      media: gallery.media.map(({ previewSrc, localAssetId, ...media }) => media)
    }));

    const source = "export type MediaItem = {\n  src: string;\n  type: \"image\" | \"video\";\n  alt: string;\n  caption?: string;\n};\n\n" +
      "export type GallerySection = {\n  id: string;\n  title: string;\n  media: MediaItem[];\n};\n\n" +
      "export type Project = {\n  id: string;\n  title: string;\n  client: string;\n  category: string;\n  year: string;\n  description: string;\n  cover: string;\n  coverType?: \"image\" | \"video\";\n  featured?: boolean;\n  color: string;\n  role: string[];\n  media: MediaItem[];\n  gallerySections?: GallerySection[];\n};\n\n" +
      "export const projects: Project[] = " + JSON.stringify(clean, null, 2) + ";\n\n" +
      "export const categories = [\"All\", ...Array.from(new Set(projects.map(project => project.category)))];\n";

    const categoryGalleryType = [
      "export type CategoryGallery = {",
      "  id: string;",
      "  name: string;",
      "  media: MediaItem[];",
      "};"
    ].join("\n");
    const sourceWithCategoryGalleries = source.replace(
      "export type Project =",
      categoryGalleryType + "\n\nexport type Project ="
    ) + "\n\nexport const categoryGalleries: CategoryGallery[] = " + JSON.stringify(cleanCategoryGalleries, null, 2) + ";\n";
    const blob = new Blob([sourceWithCategoryGalleries], { type: "text/typescript" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "projects.ts";
    anchor.click();
    URL.revokeObjectURL(url);
    setNotice("Project data and category image collections exported. Copy each original media file into the matching public folder, then replace data/projects.ts with the exported file.");
  };

  return <motion.div className="fixed inset-0 z-[90] overflow-y-auto bg-[#171717] text-[#fff8e9]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
    <div className="sticky top-0 z-10 flex items-center justify-between border-b border-white/15 bg-[#171717]/95 px-5 py-4 backdrop-blur">
      <div><p className="mono text-[10px] uppercase tracking-[.2em] text-[#D9FF3F]">Local editor / no CMS</p><h2 className="display text-xl">Portfolio studio</h2></div>
      <button onClick={onClose} className="rounded-full border border-white/20 p-2" aria-label="Close editor"><X /></button>
    </div>
    <div className="editor-shell mx-auto grid max-w-7xl gap-6 px-5 py-6 xl:grid-cols-[270px_1fr] xl:gap-8 xl:px-10 xl:py-8">
      <aside>
        <div className="mb-4 flex items-center justify-between"><p className="mono text-[10px] uppercase tracking-widest text-white/45">Projects · {items.length}</p><div className="flex gap-1"><button onClick={() => moveProject(-1)} disabled={!current || items[0]?.id === active} aria-label="Move project up" className="rounded border border-white/15 p-2 disabled:opacity-25"><ArrowUp size={14}/></button><button onClick={() => moveProject(1)} disabled={!current || items[items.length - 1]?.id === active} aria-label="Move project down" className="rounded border border-white/15 p-2 disabled:opacity-25"><ArrowDown size={14}/></button></div></div>
        <div className="editor-project-list flex flex-row gap-2 overflow-x-auto pb-2 xl:flex-col xl:overflow-visible">{items.map(project => <button key={project.id} onClick={() => setActive(project.id)} className={"shrink-0 rounded-lg px-4 py-3 text-left text-sm xl:w-full " + (project.id === active ? "bg-[#D9FF3F] text-black" : "bg-white/5 hover:bg-white/10")}>{project.title}<span className="mt-1 block text-[10px] opacity-55">{project.client}</span></button>)}</div>
        <button onClick={removeProject} disabled={!current} className="mt-5 flex items-center gap-2 text-xs text-red-300 disabled:opacity-30"><Trash2 size={14}/> Delete selected project</button>
      </aside>

      <div className="min-w-0">
        <div className="mb-8 rounded-xl border border-white/10 bg-white/5 p-5">
          <h3 className="display text-2xl">Create a project</h3>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <input value={title} onChange={event => setTitle(event.target.value)} placeholder="Project title" className="rounded-lg bg-black/30 px-3 py-3 text-sm outline-none"/>
            <input value={client} onChange={event => setClient(event.target.value)} placeholder="Client / brand" className="rounded-lg bg-black/30 px-3 py-3 text-sm outline-none"/>
            <input value={category} onChange={event => setCategory(event.target.value)} placeholder="Category" className="rounded-lg bg-black/30 px-3 py-3 text-sm outline-none"/>
          </div>
          <button onClick={create} className="mt-3 inline-flex items-center gap-2 rounded-full bg-[#D9FF3F] px-4 py-2 text-xs font-bold text-black"><Plus size={14}/> Add project draft</button>
        </div>

        <div className="mb-8 rounded-2xl border border-[#D9FF3F]/25 bg-[#D9FF3F]/[.045] p-4 sm:p-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="mono text-[10px] uppercase tracking-[.2em] text-[#D9FF3F]">Portfolio category galleries</p>
              <h3 className="display mt-2 text-2xl">Images by category</h3>
              <p className="mt-1 max-w-xl text-xs leading-relaxed text-white/45">These image collections belong to the category filter tabs — Campaign &amp; Content, Brand Campaign, Digital Content, Entertainment, and more — not to an individual project.</p>
            </div>
            <div className="flex w-full gap-2 lg:max-w-sm">
              <input value={newCategoryName} onChange={event => setNewCategoryName(event.target.value)} onKeyDown={event => { if (event.key === "Enter") addCategory(); }} placeholder="New category name" className="min-w-0 flex-1 rounded-lg bg-white/10 px-3 py-3 text-sm text-white outline-none"/>
              <button onClick={addCategory} className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full bg-[#D9FF3F] px-4 py-3 text-xs font-bold text-black"><Plus size={14}/> Add category</button>
            </div>
          </div>

          <div className="media-scroll mt-5 flex gap-2 overflow-x-auto pb-2">
            {categoryGalleryItems.map(gallery => <button key={gallery.id} onClick={() => setActiveCategoryGallery(gallery.id)} className={"shrink-0 rounded-full border px-4 py-2.5 text-xs transition " + (selectedCategoryGallery?.id === gallery.id ? "border-[#D9FF3F] bg-[#D9FF3F] text-black" : "border-white/20 text-white/75 hover:bg-white/10")}>
              {gallery.name} <span className="ml-1 opacity-60">({gallery.media.length})</span>
            </button>)}
          </div>

          {selectedCategoryGallery ? <div className="mt-5 border-t border-white/10 pt-5">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="mono text-[10px] uppercase tracking-widest text-white/40">Selected category</p>
                <h4 className="display mt-2 text-2xl">{selectedCategoryGallery.name}</h4>
              </div>
              <label className="editor-control inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-white/20 px-4 py-3 text-xs hover:bg-white/10">
                <Upload size={15}/> Add images / videos to this category
                <input type="file" accept="image/*,video/mp4,video/webm" multiple className="hidden" onChange={event => { addCategoryFiles(event.target.files, selectedCategoryGallery.id); event.currentTarget.value = ""; }}/>
              </label>
            </div>

            {selectedCategoryGallery.media.length === 0 ? <div className="mt-4 rounded-xl border border-dashed border-white/15 px-4 py-9 text-center">
              <Upload size={22} className="mx-auto text-white/35"/>
              <p className="mt-3 text-sm text-white/55">No category images yet.</p>
              <p className="mt-1 text-xs text-white/35">Upload images here and they will appear when visitors select “{selectedCategoryGallery.name}” on your portfolio.</p>
            </div> : <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {selectedCategoryGallery.media.map((media, index) => <div key={media.localAssetId || media.src} className="overflow-hidden rounded-xl border border-white/10 bg-black/20">
                <div className="aspect-[4/3] bg-black/30"><EditorMediaPreview media={media}/></div>
                <div className="flex items-center justify-between gap-2 p-2">
                  <span className="min-w-0 truncate text-[10px] text-white/55">{media.alt}</span>
                  <div className="flex shrink-0 gap-1">
                    <button onClick={() => moveCategoryMedia(selectedCategoryGallery.id, index, -1)} disabled={index === 0} aria-label="Move category media up" className="rounded border border-white/15 p-2 disabled:opacity-25"><ArrowUp size={12}/></button>
                    <button onClick={() => moveCategoryMedia(selectedCategoryGallery.id, index, 1)} disabled={index === selectedCategoryGallery.media.length - 1} aria-label="Move category media down" className="rounded border border-white/15 p-2 disabled:opacity-25"><ArrowDown size={12}/></button>
                    <button onClick={() => removeCategoryMedia(selectedCategoryGallery.id, index)} aria-label="Remove category media" className="rounded border border-red-300/30 p-2 text-red-300"><Trash2 size={12}/></button>
                  </div>
                </div>
              </div>)}
            </div>}
          </div> : null}
        </div>

        {current ? <div>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div><p className="mono text-[10px] uppercase tracking-widest text-white/45">Selected project</p><h3 className="display mt-2 text-4xl">{current.title}</h3></div>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-2">
            <label className="text-xs text-white/55">Project title<input value={current.title} onChange={event => updateCurrent({ title: event.target.value })} className="mt-2 w-full rounded-lg bg-white/10 px-3 py-3 text-sm text-white outline-none"/></label>
            <label className="text-xs text-white/55">Client / brand<input value={current.client} onChange={event => updateCurrent({ client: event.target.value })} className="mt-2 w-full rounded-lg bg-white/10 px-3 py-3 text-sm text-white outline-none"/></label>
            <div className="sm:col-span-2">
              <p className="text-xs text-white/55">Project section / Choose a category</p>
              <p className="mt-1 text-xs text-white/35">Choose which portfolio tab this project belongs to. Each category has its own separate image collection.</p>
              <div className="media-scroll mt-3 flex gap-2 overflow-x-auto pb-2">
                {categoryGalleryItems.map(gallery => {
                  const selected = current.category.toLowerCase() === gallery.name.toLowerCase();
                  return <button
                    key={gallery.id}
                    type="button"
                    onClick={() => updateCurrent({ category: gallery.name })}
                    aria-pressed={selected}
                    className={"min-w-[170px] shrink-0 rounded-xl border px-4 py-3 text-left transition " + (selected ? "border-[#D9FF3F] bg-[#D9FF3F] text-black" : "border-white/15 bg-white/[.04] text-white hover:border-white/40 hover:bg-white/[.08]")}
                  >
                    <span className="block text-sm font-semibold">{gallery.name}</span>
                    <span className={"mt-1 block text-[10px] " + (selected ? "text-black/65" : "text-white/40")}>Separate image collection</span>
                    <span className={"mt-2 block mono text-[9px] uppercase tracking-wider " + (selected ? "text-black/55" : "text-white/30")}>{gallery.media.length} media items</span>
                  </button>;
                })}
              </div>
            </div>
            <label className="text-xs text-white/55">Year<input value={current.year} onChange={event => updateCurrent({ year: event.target.value })} className="mt-2 w-full rounded-lg bg-white/10 px-3 py-3 text-sm text-white outline-none"/></label>
            <label className="text-xs text-white/55 sm:col-span-2">Description<textarea value={current.description} onChange={event => updateCurrent({ description: event.target.value })} rows={3} className="mt-2 w-full rounded-lg bg-white/10 px-3 py-3 text-sm text-white outline-none"/></label>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-b border-white/15 pb-4">
            <div>
              <p className="mono text-[10px] uppercase tracking-widest text-[#D9FF3F]">Project galleries</p>
              <p className="mt-1 text-sm text-white/45">Keep different kinds of work in their own sections.</p>
            </div>
            <button onClick={addSection} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#D9FF3F] px-5 py-3 text-xs font-bold text-black transition hover:bg-white">
              <Plus size={15}/> Add New Section
            </button>
          </div>

          <div className="mt-5 space-y-6">
            {current.gallerySections.map((section, sectionIndex) => <section key={section.id} className="rounded-2xl border border-white/10 bg-white/[.035] p-3 sm:p-5">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div className="min-w-0 flex-1">
                  <p className="mono text-[10px] uppercase tracking-widest text-white/40">Section {String(sectionIndex + 1).padStart(2, "0")} · {section.media.length} items</p>
                  <label className="mt-2 block text-xs text-white/55">Section name
                    <input value={section.title} onChange={event => renameSection(section.id, event.target.value)} placeholder="e.g. Poster Designs, Social Media, Behind the Scenes" className="mt-2 w-full rounded-lg bg-white/10 px-3 py-3 text-base text-white outline-none"/>
                  </label>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <label className="editor-control inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-white/20 px-4 py-3 text-xs hover:bg-white/10">
                    <Upload size={15}/> Add media to this section
                    <input type="file" accept="image/*,video/mp4,video/webm" multiple className="hidden" onChange={event => { addFiles(event.target.files, section.id); event.currentTarget.value = ""; }}/>
                  </label>
                  <button onClick={() => removeSection(section.id)} disabled={current.gallerySections.length <= 1} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-red-300/30 px-4 py-3 text-xs text-red-300 disabled:cursor-not-allowed disabled:opacity-25">
                    <Trash2 size={14}/> Remove section
                  </button>
                </div>
              </div>

              {section.media.length === 0 ? <div className="mt-4 rounded-xl border border-dashed border-white/15 px-4 py-10 text-center">
                <Upload size={22} className="mx-auto text-white/35"/>
                <p className="mt-3 text-sm text-white/55">This section is empty.</p>
                <p className="mt-1 text-xs text-white/35">Use “Add media to this section” to upload its photos or videos.</p>
              </div> : <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                {section.media.map((media, mediaIndex) => <div key={media.localAssetId || media.src} className="overflow-hidden rounded-xl border border-white/10 bg-black/20">
                  <div className="aspect-[4/3] bg-black/30"><EditorMediaPreview media={media}/></div>
                  <div className="flex items-center justify-between gap-2 p-2">
                    <span className="min-w-0 truncate text-[10px] text-white/55">{media.alt}</span>
                    <div className="flex shrink-0 gap-1">
                      <button onClick={() => moveMedia(section.id, mediaIndex, -1)} disabled={mediaIndex === 0} aria-label="Move media up" className="rounded border border-white/15 p-2 disabled:opacity-25"><ArrowUp size={12}/></button>
                      <button onClick={() => moveMedia(section.id, mediaIndex, 1)} disabled={mediaIndex === section.media.length - 1} aria-label="Move media down" className="rounded border border-white/15 p-2 disabled:opacity-25"><ArrowDown size={12}/></button>
                      <button onClick={() => removeMedia(section.id, mediaIndex)} aria-label="Remove media" className="rounded border border-red-300/30 p-2 text-red-300"><Trash2 size={12}/></button>
                    </div>
                  </div>
                </div>)}
              </div>}
            </section>)}
          </div>
        </div> : <div className="rounded-xl border border-dashed border-white/20 p-14 text-center text-white/45">Choose a project or create a new one.</div>}

        <div className="mt-10 rounded-xl border border-[#D9FF3F]/30 bg-[#D9FF3F]/[.07] p-5">
          <p className="mono text-xs leading-relaxed text-[#D9FF3F]">{notice}</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <button onClick={saveDraft} disabled={!storageReady} className="inline-flex items-center gap-2 rounded-full bg-[#D9FF3F] px-5 py-3 text-xs font-bold text-black transition hover:bg-white disabled:cursor-wait disabled:opacity-50"><Save size={15}/> Save Changes</button>
            <button onClick={exportData} className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-3 text-xs font-semibold text-white transition hover:bg-white/10"><Download size={15}/> Export project data</button>
          </div>
        </div>
        <p className="mt-5 text-xs leading-relaxed text-white/40">Use Portfolio category galleries to upload images directly into Campaign & Content, Brand Campaign, Digital Content, Entertainment, and other category tabs. Project galleries remain available for collections belonging to an individual project. Save Changes stores both types of galleries in this browser; publishing requires copying original media files into GitHub.</p>
      </div>
    </div>
  </motion.div>;
}
