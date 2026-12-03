"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import JSZip from "jszip";
import { ArrowDown, ArrowUp, Check, Download, Pencil, Plus, Save, Trash2, Upload, X } from "lucide-react";
import {
  PORTFOLIO_DRAFT_STORAGE_KEY,
  projects as initialProjects,
  categories as initialCategories,
  type GallerySection,
  type Project,
  type MediaItem
} from "@/data/projects";
import { getAllLocalMedia, getLocalMedia, saveLocalMedia } from "@/lib/local-media";

type EditorMedia = MediaItem & { previewSrc?: string };
type DraftGallerySection = Omit<GallerySection, "media"> & { media: EditorMedia[] };
type DraftProject = Omit<Project, "media" | "gallerySections"> & {
  media: EditorMedia[];
  gallerySections: DraftGallerySection[];
  coverPreviewSrc?: string;
};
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

function EditorMediaPreview({
  media,
  fit = "contain",
  position = "50% 50%",
  scale = 1
}: {
  media: EditorMedia;
  fit?: "cover" | "contain";
  position?: string;
  scale?: number;
}) {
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
  const mediaStyle = {
    objectFit: fit,
    objectPosition: position,
    transform: `scale(${scale})`,
    transformOrigin: "center"
  } as const;

  return media.type === "video"
    ? <video src={displaySrc} controls style={mediaStyle} className="h-full w-full"/>
    : <img src={displaySrc} alt={media.alt} style={mediaStyle} className="h-full w-full"/>;
}

export default function Editor({ onClose, onSave }: { onClose: () => void; onSave: (savedProjects: Project[], savedCategories: string[]) => void }) {
  const [items, setItems] = useState<DraftProject[]>(initialProjects.map(toDraftProject));
  const [categoryNames, setCategoryNames] = useState<string[]>(() => Array.from(new Set([
    ...initialCategories.filter(name => name !== "All"),
    ...initialProjects.map(project => project.category)
  ])));
  const [isEditingCategories, setIsEditingCategories] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState("");
  const [active, setActive] = useState(initialProjects[0]?.id || "");
  const [notice, setNotice] = useState("Choose a category for each project. Every project appears in its chosen category and in All.");
  const [title, setTitle] = useState("");
  const [client, setClient] = useState("");
  const [category, setCategory] = useState("Graphic Design");
  const [storageReady, setStorageReady] = useState(false);
  const [exportingWebsitePack, setExportingWebsitePack] = useState(false);
  const current = items.find(project => project.id === active);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(PORTFOLIO_DRAFT_STORAGE_KEY);
      if (raw) {
        const saved = JSON.parse(raw) as {
          items?: Project[];
          active?: string;
          categoryNames?: string[];
          categoryGalleries?: { name: string }[];
        };
        const restored = Array.isArray(saved.items)
          ? saved.items.map(project => toDraftProject(project))
          : initialProjects.map(toDraftProject);

        if (Array.isArray(saved.items)) {
          setItems(restored);
          setActive(saved.active && restored.some(project => project.id === saved.active)
            ? saved.active
            : restored[0]?.id || "");
        }

        // Migrate existing category names from the previous category-gallery editor.
        const legacyNames = Array.isArray(saved.categoryGalleries)
          ? saved.categoryGalleries.map(gallery => gallery.name)
          : [];
        const sourceNames = Array.isArray(saved.categoryNames)
          ? saved.categoryNames
          : [...initialCategories.filter(name => name !== "All"), ...legacyNames];
        const mergedNames = Array.from(new Set([
          ...sourceNames.map(name => name.trim()).filter(Boolean),
          ...restored.map(project => project.category.trim()).filter(Boolean)
        ]));
        setCategoryNames(mergedNames);
        if (Array.isArray(saved.items) || Array.isArray(saved.categoryNames) || legacyNames.length > 0) {
          setNotice("Restored your projects and category assignments from this browser.");
        }
      }
    } catch {
      setNotice("The saved browser draft could not be read. You can still edit and export your projects.");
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

    const { coverPreviewSrc, ...savedProject } = project;

    return {
      ...savedProject,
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
    const cleanedCategories = Array.from(new Set([
      ...categoryNames.map(name => name.trim()).filter(Boolean),
      ...cleaned.map(project => project.category.trim()).filter(Boolean)
    ]));
    try {
      window.localStorage.setItem(PORTFOLIO_DRAFT_STORAGE_KEY, JSON.stringify({
        items: cleaned,
        active,
        categoryNames: cleanedCategories
      }));
      setCategoryNames(cleanedCategories);
      onSave(cleaned, cleanedCategories);
      setNotice("Saved! Each project is assigned to its selected category and also appears in All. Project gallery sections remain separate.");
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
    if (categoryNames.some(existing => existing.toLowerCase() === name.toLowerCase())) {
      setNotice("That category already exists.");
      return;
    }
    setCategoryNames(prev => [...prev, name]);
    setNewCategoryName("");
    setNotice(name + " added. You can now assign projects to this category.");
  };

  const renameCategory = (oldName: string, value: string) => {
    const nextName = value.trim();
    if (!nextName) {
      setNotice("Category names cannot be empty.");
      return;
    }
    const duplicate = categoryNames.some(name =>
      name.toLowerCase() !== oldName.toLowerCase() &&
      name.trim().toLowerCase() === nextName.toLowerCase()
    );
    if (duplicate) {
      setNotice("Another category already uses that name.");
      return;
    }
    setCategoryNames(prev => prev.map(name => name === oldName ? nextName : name));
    setItems(prev => prev.map(project =>
      project.category.toLowerCase() === oldName.toLowerCase()
        ? { ...project, category: nextName }
        : project
    ));
    setNotice("Category renamed to " + nextName + ". Projects assigned to it were updated too.");
  };

  const removeCategory = (name: string) => {
    const assignedCount = items.filter(project => project.category.toLowerCase() === name.toLowerCase()).length;
    if (assignedCount > 0) {
      setNotice("Move the " + assignedCount + " project(s) assigned to " + name + " before deleting this category.");
      return;
    }
    setCategoryNames(prev => prev.filter(existing => existing.toLowerCase() !== name.toLowerCase()));
    setNotice(name + " category removed.");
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

  const addCoverPhoto = async (files: FileList | null) => {
    if (!files || !current) return;
    const file = Array.from(files).find(candidate => candidate.type.startsWith("image/"));
    if (!file) {
      setNotice("Choose an image file for the project cover.");
      return;
    }

    setNotice("Saving cover photo…");
    try {
      const localAssetId = await saveLocalMedia(file);
      const safeName = file.name.toLowerCase().replace(/[^a-z0-9._-]+/g, "-");
      const path = "/images/" + current.id + "/cover/" + Date.now() + "-" + safeName;
      const previewSrc = URL.createObjectURL(file);

      updateCurrent({
        cover: path,
        coverType: "image",
        coverLocalAssetId: localAssetId,
        coverPreviewSrc: previewSrc,
        coverFit: "cover",
        coverScale: 1,
        coverPositionX: 50,
        coverPositionY: 50
      });
      setNotice("Cover photo added and stored in this browser. Adjust the crop below, then click Save Changes.");
    } catch {
      setNotice("Could not store this cover photo in your browser. Check available storage space and try again.");
    }
  };

  const chooseGalleryCover = (src: string) => {
    if (!current || !src) return;
    const media = current.media.find(item => item.src === src && item.type === "image");
    if (!media) return;

    updateCurrent({
      cover: media.src,
      coverType: "image",
      coverLocalAssetId: media.localAssetId,
      coverPreviewSrc: media.previewSrc,
      coverFit: current.coverFit || "cover",
      coverScale: current.coverScale ?? 1,
      coverPositionX: current.coverPositionX ?? 50,
      coverPositionY: current.coverPositionY ?? 50
    });
    setNotice("Cover photo set from this project's gallery. Adjust the framing and click Save Changes.");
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
    setCategoryNames(prev => prev.some(name => name.toLowerCase() === project.category.toLowerCase())
      ? prev
      : [...prev, project.category]);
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
      const { coverLocalAssetId, coverPreviewSrc, ...withoutLocalCoverId } = project;

      return {
        ...withoutLocalCoverId,
        gallerySections: cleanSections,
        media: cleanSections.reduce((all, section) => all.concat(section.media), [] as MediaItem[])
      };
    });

    const exportCategories = Array.from(new Set([
      ...categoryNames.map(name => name.trim()).filter(Boolean),
      ...clean.map(project => project.category.trim()).filter(Boolean)
    ]));

    const source = "export type MediaItem = {\n  src: string;\n  type: \"image\" | \"video\";\n  alt: string;\n  caption?: string;\n};\n\n" +
      "export type GallerySection = {\n  id: string;\n  title: string;\n  media: MediaItem[];\n};\n\n" +
      "export type Project = {\n  id: string;\n  title: string;\n  client: string;\n  category: string;\n  year: string;\n  description: string;\n  cover: string;\n  coverType?: \"image\" | \"video\";\n  featured?: boolean;\n  color: string;\n  role: string[];\n  media: MediaItem[];\n  gallerySections?: GallerySection[];\n};\n\n" +
      "export const projects: Project[] = " + JSON.stringify(clean, null, 2) + ";\n\n" +
      "export const categories = " + JSON.stringify(["All", ...exportCategories]) + ";\n";

    const sourceWithCoverLayout = source.replace(
      '  coverType?: "image" | "video";',
      '  coverType?: "image" | "video";\n  coverFit?: "cover" | "contain";\n  coverScale?: number;\n  coverPositionX?: number;\n  coverPositionY?: number;'
    );
    const blob = new Blob([sourceWithCoverLayout], { type: "text/typescript" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "projects.ts";
    anchor.click();
    URL.revokeObjectURL(url);
    setNotice("Project data and category image collections exported. Copy each original media file into the matching public folder, then replace data/projects.ts with the exported file.");
  };

  const exportFinalWebsitePack = async () => {
    if (!storageReady || exportingWebsitePack) return;
    setExportingWebsitePack(true);

    try {
      // Save the current project editor state before taking the browser snapshot.
      const cleanedProjects = cleanProjects();
      const cleanedCategories = Array.from(new Set([
        ...categoryNames.map(name => name.trim()).filter(Boolean),
        ...cleanedProjects.map(project => project.category.trim()).filter(Boolean)
      ]));

      const currentPortfolioDraft = {
        items: cleanedProjects,
        active,
        categoryNames: cleanedCategories
      };
      window.localStorage.setItem(PORTFOLIO_DRAFT_STORAGE_KEY, JSON.stringify(currentPortfolioDraft));

      // Include every Jhonas portfolio draft saved by the independent section editors.
      const browserDrafts: Record<string, unknown> = {};
      for (let index = 0; index < window.localStorage.length; index += 1) {
        const key = window.localStorage.key(index);
        if (!key || !key.startsWith("jhonas-portfolio-")) continue;
        const raw = window.localStorage.getItem(key);
        if (raw === null) continue;
        try {
          browserDrafts[key] = JSON.parse(raw);
        } catch {
          browserDrafts[key] = raw;
        }
      }

      const assetReferences = new Map<string, { src?: string; name?: string; type?: string }>();
      const visitDraft = (value: unknown) => {
        if (Array.isArray(value)) {
          value.forEach(visitDraft);
          return;
        }
        if (!value || typeof value !== "object") return;

        const record = value as Record<string, unknown>;
        if (typeof record.localAssetId === "string") {
          assetReferences.set(record.localAssetId, {
            src: typeof record.src === "string" ? record.src : undefined,
            name: typeof record.alt === "string" ? record.alt : undefined,
            type: typeof record.type === "string" ? record.type : undefined
          });
        }
        if (typeof record.coverLocalAssetId === "string") {
          assetReferences.set(record.coverLocalAssetId, {
            src: typeof record.cover === "string" ? record.cover : undefined,
            name: typeof record.title === "string" ? record.title + "-cover" : "project-cover",
            type: "image"
          });
        }
        Object.values(record).forEach(visitDraft);
      };
      Object.values(browserDrafts).forEach(visitDraft);

      const localAssets = await getAllLocalMedia();
      const zip = new JSZip();
      const mediaManifest: Array<{
        id: string;
        zipPath: string;
        publicPath: string;
        originalName: string;
        contentType: string;
        size: number;
        referencedInDraft: boolean;
      }> = [];

      const extensionFrom = (blob: Blob, name?: string) => {
        const match = name?.match(/\.([a-z0-9]{2,8})$/i);
        if (match) return match[1].toLowerCase();
        const mime = blob.type.toLowerCase();
        const mimeMap: Record<string, string> = {
          "image/jpeg": "jpg",
          "image/png": "png",
          "image/webp": "webp",
          "image/gif": "gif",
          "image/svg+xml": "svg",
          "video/mp4": "mp4",
          "video/webm": "webm",
          "video/quicktime": "mov"
        };
        return mimeMap[mime] || "bin";
      };

      for (const asset of localAssets) {
        const reference = assetReferences.get(asset.id);
        const originalName = reference?.name || asset.id;
        const extension = extensionFrom(asset.blob, originalName);
        const suggestedPath = reference?.src && /^\/(images|videos)\//.test(reference.src)
          ? reference.src.replace(/^\/+/, "")
          : "uploads/local-media/" + asset.id + "." + extension;
        const zipPath = "website/public/" + suggestedPath;

        zip.file(zipPath, asset.blob);
        mediaManifest.push({
          id: asset.id,
          zipPath,
          publicPath: "/" + suggestedPath,
          originalName,
          contentType: asset.blob.type || "application/octet-stream",
          size: asset.blob.size,
          referencedInDraft: Boolean(reference)
        });
      }

      const projectExport = {
        projects: cleanedProjects,
        categories: ["All", ...cleanedCategories]
      };

      zip.file("website-content.json", JSON.stringify({
        exportedAt: new Date().toISOString(),
        exportFormat: "jhonas-portfolio-final-pack-v1",
        projectData: projectExport,
        browserDrafts,
        mediaManifest
      }, null, 2));

      zip.file("MEDIA-AND-PUBLISHING-GUIDE.txt", [
        "JHONAS CABUTIN — FINAL WEBSITE CONTENT PACK",
        "",
        "This archive contains browser-saved portfolio text, project/category drafts, and original media uploads stored by the local editor.",
        "",
        "FILES:",
        "- website-content.json: About, Experience, Skills, Personal Info, projects, categories and other saved portfolio drafts.",
        "- website/public/: original uploaded media arranged using the suggested public folder paths.",
        "",
        "NEXT STEP:",
        "Upload this ZIP back to the ChatGPT conversation where the portfolio is being built. The content and media can then be transferred into the GitHub repository before deploying to Vercel.",
        "",
        "IMPORTANT:",
        "This archive does not publish anything by itself. Review the content and media before making the final production deployment."
      ].join("\n"));

      setNotice("Preparing your complete website pack… " + localAssets.length + " original media file(s) found.");
      const archive = await zip.generateAsync(
        { type: "blob", compression: "STORE" },
        metadata => setNotice("Creating website pack… " + Math.round(metadata.percent) + "%")
      );

      const url = URL.createObjectURL(archive);
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = "jhonas-final-website-pack-" + new Date().toISOString().slice(0, 10) + ".zip";
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1500);

      const missingCount = Array.from(assetReferences.keys()).filter(id => !localAssets.some(asset => asset.id === id)).length;
      setNotice(
        "Website pack exported successfully. Included " + Object.keys(browserDrafts).length +
        " saved section draft(s) and " + localAssets.length + " original media file(s)." +
        (missingCount ? " Warning: " + missingCount + " referenced media file(s) were not found in local storage." : "") +
        " Upload this ZIP here so the saved content can be transferred into GitHub."
      );
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unknown export error.";
      setNotice("Could not export the final website pack: " + message);
    } finally {
      setExportingWebsitePack(false);
    }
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

        {current ? <div>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div><p className="mono text-[10px] uppercase tracking-widest text-white/45">Selected project</p><h3 className="display mt-2 text-4xl">{current.title}</h3></div>
          </div>

          <section className="mt-6 rounded-2xl border border-[#D9FF3F]/25 bg-[#D9FF3F]/[.045] p-4 sm:p-5">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="mono text-[10px] uppercase tracking-[.18em] text-[#D9FF3F]">Project cover / headline photo</p>
                <h4 className="display mt-2 text-2xl">Choose your cover image</h4>
                <p className="mt-1 max-w-xl text-xs leading-relaxed text-white/45">This is the large photo shown on the project card. Upload a new image or reuse one from this project’s gallery.</p>
              </div>
              <label className="editor-control inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#D9FF3F] px-5 py-3 text-xs font-bold text-black transition hover:bg-white">
                <Upload size={15}/> Upload Cover Photo
                <input type="file" accept="image/*" className="hidden" onChange={event => { addCoverPhoto(event.target.files); event.currentTarget.value = ""; }}/>
              </label>
            </div>

            {current.media.some(media => media.type === "image") ? <label className="mt-4 block text-xs text-white/55">
              Or choose an existing project image
              <select
                value={current.media.some(media => media.type === "image" && media.src === current.cover) ? current.cover : ""}
                onChange={event => chooseGalleryCover(event.target.value)}
                className="mt-2 w-full rounded-lg bg-[#303030] px-3 py-3 text-sm text-white outline-none"
              >
                <option value="">Keep uploaded cover photo</option>
                {current.media.filter(media => media.type === "image").map(media => <option key={media.src} value={media.src}>{media.alt}</option>)}
              </select>
            </label> : null}

            <div className="mt-5 grid gap-5 lg:grid-cols-[1.35fr_.85fr]">
              <div>
                <div className="mb-2 flex items-center justify-between gap-3">
                  <span className="mono text-[10px] uppercase tracking-widest text-white/45">Cover preview · 4:3 ratio</span>
                  <span className="mono text-[10px] text-[#D9FF3F]">{current.coverFit === "contain" ? "FULL IMAGE" : "CROPPED COVER"}</span>
                </div>
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-white/15 bg-[#303030]">
                  <EditorMediaPreview
                    media={{
                      src: current.cover,
                      type: "image",
                      alt: current.title + " cover photo",
                      localAssetId: current.coverLocalAssetId,
                      previewSrc: current.coverPreviewSrc
                    }}
                    fit={current.coverFit || "cover"}
                    position={(current.coverPositionX ?? 50) + "% " + (current.coverPositionY ?? 50) + "%"}
                    scale={current.coverScale ?? 1}
                  />
                  <span className="pointer-events-none absolute bottom-3 left-3 rounded-full bg-black/65 px-3 py-1.5 mono text-[9px] uppercase tracking-widest text-white">Project card preview</span>
                </div>
              </div>

              <div className="space-y-4">
                <label className="block text-xs text-white/55">Image fitting
                  <select value={current.coverFit || "cover"} onChange={event => updateCurrent({ coverFit: event.target.value as "cover" | "contain" })} className="mt-2 w-full rounded-lg bg-[#303030] px-3 py-3 text-sm text-white outline-none">
                    <option value="cover">Fill cover area (crop edges)</option>
                    <option value="contain">Show full photo (no crop)</option>
                  </select>
                </label>

                <label className="block text-xs text-white/55">
                  Zoom <span className="float-right mono text-[#D9FF3F]">{Math.round((current.coverScale ?? 1) * 100)}%</span>
                  <input type="range" min="100" max="200" step="5" value={Math.round((current.coverScale ?? 1) * 100)} onChange={event => updateCurrent({ coverScale: Number(event.target.value) / 100 })} className="mt-3 w-full accent-[#D9FF3F]"/>
                </label>

                <label className="block text-xs text-white/55">
                  Horizontal position <span className="float-right mono text-[#D9FF3F]">{current.coverPositionX ?? 50}%</span>
                  <input type="range" min="0" max="100" step="1" value={current.coverPositionX ?? 50} onChange={event => updateCurrent({ coverPositionX: Number(event.target.value) })} className="mt-3 w-full accent-[#D9FF3F]"/>
                </label>

                <label className="block text-xs text-white/55">
                  Vertical position <span className="float-right mono text-[#D9FF3F]">{current.coverPositionY ?? 50}%</span>
                  <input type="range" min="0" max="100" step="1" value={current.coverPositionY ?? 50} onChange={event => updateCurrent({ coverPositionY: Number(event.target.value) })} className="mt-3 w-full accent-[#D9FF3F]"/>
                </label>

                <button type="button" onClick={() => updateCurrent({ coverFit: "cover", coverScale: 1, coverPositionX: 50, coverPositionY: 50 })} className="inline-flex min-h-10 items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-xs text-white/80 transition hover:bg-white/10">Reset crop</button>
              </div>
            </div>
            <p className="mt-4 text-[10px] leading-relaxed text-white/35">The selected image is stored in this browser for your private preview. To publish it, copy the original photo to the path shown in the exported project data (inside public/images), then commit it to GitHub.</p>
          </section>

          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-2">
            <label className="text-xs text-white/55">Project title<input value={current.title} onChange={event => updateCurrent({ title: event.target.value })} className="mt-2 w-full rounded-lg bg-white/10 px-3 py-3 text-sm text-white outline-none"/></label>
            <label className="text-xs text-white/55">Client / brand<input value={current.client} onChange={event => updateCurrent({ client: event.target.value })} className="mt-2 w-full rounded-lg bg-white/10 px-3 py-3 text-sm text-white outline-none"/></label>
            <div className="sm:col-span-2">
              <div className="flex flex-wrap items-end justify-between gap-2">
                <div>
                  <p className="text-xs text-white/55">Project section / Choose a category</p>
                  <p className="mt-1 text-xs text-white/35">Assign this project to one category. It will also appear in the default All section.</p>
                </div>
              </div>

              <div className="media-scroll mt-3 flex gap-2 overflow-x-auto pb-2">
                {categoryNames.map(categoryName => {
                  const selectedCategory = current.category.toLowerCase() === categoryName.toLowerCase();
                  const projectCount = items.filter(project => project.category.toLowerCase() === categoryName.toLowerCase()).length;

                  return isEditingCategories ? <div key={categoryName} className="flex min-w-[220px] shrink-0 items-center gap-2 rounded-xl border border-white/15 bg-white/[.04] p-2">
                    <input
                      aria-label={"Rename category " + categoryName}
                      defaultValue={categoryName}
                      onBlur={event => renameCategory(categoryName, event.currentTarget.value)}
                      className="min-w-0 flex-1 bg-transparent px-2 py-2 text-sm text-white outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => removeCategory(categoryName)}
                      disabled={projectCount > 0}
                      title={projectCount > 0 ? "Move projects out of this category before deleting it" : "Delete category"}
                      aria-label={"Delete category " + categoryName}
                      className="rounded-lg border border-red-300/25 p-2 text-red-300 disabled:cursor-not-allowed disabled:opacity-20"
                    >
                      <Trash2 size={14}/>
                    </button>
                  </div> : <button
                    key={categoryName}
                    type="button"
                    onClick={() => updateCurrent({ category: categoryName })}
                    aria-pressed={selectedCategory}
                    className={"min-w-[180px] shrink-0 rounded-xl border px-4 py-3 text-left transition " + (selectedCategory ? "border-[#D9FF3F] bg-[#D9FF3F] text-black" : "border-white/15 bg-white/[.04] text-white hover:border-white/40 hover:bg-white/[.08]")}
                  >
                    <span className="block text-sm font-semibold">{categoryName}</span>
                    <span className={"mt-1 block text-[10px] " + (selectedCategory ? "text-black/65" : "text-white/40")}>Project category</span>
                    <span className={"mt-2 block mono text-[9px] uppercase tracking-wider " + (selectedCategory ? "text-black/55" : "text-white/30")}>{projectCount} projects</span>
                  </button>;
                })}
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsEditingCategories(value => !value)}
                  className={"inline-flex min-h-10 items-center gap-2 rounded-full border px-4 py-2 text-xs transition " + (isEditingCategories ? "border-[#D9FF3F] bg-[#D9FF3F] text-black" : "border-white/20 text-white/75 hover:bg-white/10")}
                >
                  {isEditingCategories ? <Check size={14}/> : <Pencil size={14}/>}
                  {isEditingCategories ? "Done Editing" : "Edit Categories"}
                </button>

                {isEditingCategories ? <>
                  <input
                    value={newCategoryName}
                    onChange={event => setNewCategoryName(event.target.value)}
                    onKeyDown={event => { if (event.key === "Enter") addCategory(); }}
                    placeholder="New category name"
                    className="min-h-10 min-w-[180px] rounded-full bg-white/10 px-4 py-2 text-xs text-white outline-none"
                  />
                  <button type="button" onClick={addCategory} className="inline-flex min-h-10 items-center gap-2 rounded-full bg-[#D9FF3F] px-4 py-2 text-xs font-bold text-black">
                    <Plus size={14}/> Add Category
                  </button>
                </> : null}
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
            <button onClick={exportFinalWebsitePack} disabled={!storageReady || exportingWebsitePack} className="inline-flex items-center gap-2 rounded-full border border-[#D9FF3F]/60 px-5 py-3 text-xs font-semibold text-[#D9FF3F] transition hover:bg-[#D9FF3F]/10 disabled:cursor-wait disabled:opacity-50">
              <Download size={15}/> {exportingWebsitePack ? "Preparing website pack…" : "Export Final Website Pack"}
            </button>
          </div>
        </div>
        <p className="mt-5 text-xs leading-relaxed text-white/40">Before exporting, save your About, Experience, Skills, and Personal Info edits in their own editors, then click Save Changes here. Export Final Website Pack collects those browser drafts and original media so they can be transferred into GitHub.</p>
      </div>
    </div>
  </motion.div>;
}
