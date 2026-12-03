"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Download, FileImage, FileVideo, GripVertical, Plus, Trash2, Upload, X } from "lucide-react";
import { projects as initialProjects, type Project, type MediaItem } from "@/data/projects";

type DraftProject = Project & { localCover?: string; localMedia?: string[] };

export default function Editor({ onClose }: { onClose: () => void }) {
  const [items, setItems] = useState<DraftProject[]>(initialProjects.map(p=>({...p})));
  const [active, setActive] = useState(initialProjects[0]?.id || "");
  const [notice, setNotice] = useState("Local preview only — export your data to publish changes.");
  const current = items.find(p=>p.id===active);
  const [title,setTitle] = useState("");
  const [client,setClient] = useState("");
  const [category,setCategory] = useState("Graphic Design");

  const addFiles = (files: FileList | null) => {
    if (!files || !current) return;
    const urls = Array.from(files).map(f=>({url:URL.createObjectURL(f), type:(f.type.startsWith("video/")?"video":"image") as "image"|"video", name:f.name}));
    setItems(prev=>prev.map(p=>p.id===active?{...p,localMedia:[...(p.localMedia||[]),...urls.map(x=>x.url)],media:[...p.media,...urls.map(x=>({src:x.url,type:x.type,alt:x.name}))]}:p));
    setNotice("Files previewed in this browser session. Export project data and copy originals into public media folders to publish.");
  };
  const create = () => {
    if (!title.trim()) return;
    const id=title.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/(^-|-$)/g,"")+"-"+Date.now().toString().slice(-4);
    const p:DraftProject={id,title,client:client||"Independent",category,year:String(new Date().getFullYear()),description:"Add a project description in data/projects.ts.",cover:"/images/new-project/cover.webp",color:"#D9FF3F",role:["Creative production"],media:[]};
    setItems(prev=>[p,...prev]);setActive(id);setTitle("");setClient("");setNotice("Project draft created. Add its media and export when ready.");
  };
  const remove = () => { if(!current)return;setItems(prev=>prev.filter(p=>p.id!==active));setActive(items.filter(p=>p.id!==active)[0]?.id||""); };
  const exportData = () => {
    const clean=items.map(({localCover,localMedia,...p})=>({...p,media:p.media.filter(m=>!m.src.startsWith("blob:"))}));
    const content=`import type { Project } from "./projects";\n\nexport const projects: Project[] = ${JSON.stringify(clean,null,2)};\n`;
    const blob=new Blob([content],{type:"text/typescript"});
    const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download="projects-export.ts";a.click();URL.revokeObjectURL(url);
    setNotice("Export downloaded. Review it, merge it into data/projects.ts, then add your media files to public/images or public/videos.");
  };
  return <motion.div className="fixed inset-0 z-[90] overflow-y-auto bg-[#171717] text-[#fff8e9]" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}>
    <div className="sticky top-0 z-10 flex items-center justify-between border-b border-white/15 bg-[#171717]/95 px-5 py-4 backdrop-blur"><div><p className="mono text-[10px] uppercase tracking-[.2em] text-[#D9FF3F]">Local editor / no CMS</p><h2 className="display text-xl">Portfolio studio</h2></div><button onClick={onClose} className="rounded-full border border-white/20 p-2"><X/></button></div>
    <div className="mx-auto grid max-w-7xl gap-8 px-5 py-8 md:grid-cols-[260px_1fr] md:px-10">
      <aside><p className="mono mb-4 text-[10px] uppercase tracking-widest text-white/45">Projects · {items.length}</p><div className="flex flex-col gap-2">{items.map(p=><button key={p.id} onClick={()=>setActive(p.id)} className={`rounded-lg px-4 py-3 text-left text-sm ${p.id===active?"bg-[#D9FF3F] text-black":"bg-white/5 hover:bg-white/10"}`}>{p.title}<span className="mt-1 block text-[10px] opacity-55">{p.client}</span></button>)}</div><button onClick={remove} disabled={!current} className="mt-5 flex items-center gap-2 text-xs text-red-300 disabled:opacity-30"><Trash2 size={14}/> Delete selected draft</button></aside>
      <div className="min-w-0">
        <div className="mb-8 rounded-xl border border-white/10 bg-white/5 p-5"><h3 className="display text-2xl">Create a project</h3><div className="mt-4 grid gap-3 md:grid-cols-3"><input value={title} onChange={e=>setTitle(e.target.value)} placeholder="Project title" className="rounded-lg bg-black/30 px-3 py-3 text-sm outline-none"/><input value={client} onChange={e=>setClient(e.target.value)} placeholder="Client / brand" className="rounded-lg bg-black/30 px-3 py-3 text-sm outline-none"/><input value={category} onChange={e=>setCategory(e.target.value)} placeholder="Category" className="rounded-lg bg-black/30 px-3 py-3 text-sm outline-none"/></div><button onClick={create} className="mt-3 inline-flex items-center gap-2 rounded-full bg-[#D9FF3F] px-4 py-2 text-xs font-bold text-black"><Plus size={14}/> Add project draft</button></div>
        {current ? <div><div className="flex flex-wrap items-end justify-between gap-4"><div><p className="mono text-[10px] uppercase tracking-widest text-white/45">Selected project</p><h3 className="display mt-2 text-4xl">{current.title}</h3></div><label className="flex cursor-pointer items-center gap-2 rounded-full border border-white/20 px-4 py-3 text-xs hover:bg-white/10"><Upload size={15}/> Add images / videos<input type="file" accept="image/*,video/mp4,video/webm" multiple className="hidden" onChange={e=>addFiles(e.target.files)}/></label></div>
          <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{current.media.map((m,i)=><div key={m.src+i} className="relative aspect-[4/3] overflow-hidden rounded-lg bg-white/10">{m.type==="video"?<video src={m.src} controls className="h-full w-full object-contain"/>:<img src={m.src} alt={m.alt} className="h-full w-full object-contain"/>}<span className="absolute bottom-2 left-2 rounded bg-black/65 px-2 py-1 text-[9px] uppercase">{m.type}</span></div>)}</div>
        </div>:<div className="rounded-xl border border-dashed border-white/20 p-14 text-center text-white/45">Choose a project or create a new one.</div>}
        <div className="mt-10 rounded-xl border border-[#D9FF3F]/30 bg-[#D9FF3F]/[.07] p-5"><p className="mono text-xs leading-relaxed text-[#D9FF3F]">{notice}</p><button onClick={exportData} className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#D9FF3F] px-5 py-3 text-xs font-bold text-black"><Download size={15}/> Export project data</button></div>
        <p className="mt-5 text-xs leading-relaxed text-white/40">This editor uses temporary browser previews. It does not upload, overwrite or publish files to GitHub. To make edits live, put the original media files under public/images or public/videos, update data/projects.ts using the export as a reference, then commit and push.</p>
      </div>
    </div>
  </motion.div>;
}
