import Link from "next/link";
import { ArrowLeft, Asterisk } from "lucide-react";

export default function NotFound() {
  return <main className="flex min-h-screen flex-col justify-between bg-[#fff8e9] px-6 py-8 text-[#202020] md:px-12 md:py-10">
    <Link href="/" className="display text-2xl font-extrabold">jc<span className="text-[#3457ff]">.</span></Link>
    <div className="mx-auto w-full max-w-4xl py-24">
      <p className="mono text-xs uppercase tracking-[.2em] text-[#3457ff]">404 / Wrong turn</p>
      <h1 className="display mt-6 text-[clamp(5rem,17vw,13rem)] leading-[.78]">LOST<span className="text-[#ff7938]">.</span></h1>
      <p className="mt-10 max-w-md text-lg opacity-65">This page took a creative detour. Let’s get you back to the good stuff.</p>
      <Link href="/" className="mono mt-8 inline-flex items-center gap-3 rounded-full bg-[#202020] px-6 py-4 text-xs uppercase tracking-widest text-white"><ArrowLeft size={16}/> Back home</Link>
    </div>
    <div className="flex items-center justify-between"><span className="mono text-[10px] uppercase tracking-widest opacity-45">Jhonas Cabutin · Creative Portfolio</span><Asterisk className="text-[#ff7938]" size={32}/></div>
  </main>;
}
