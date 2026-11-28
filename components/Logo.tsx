import Image from "next/image";
import { site } from "@/data";

const { brand } = site;

export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <a href="#home" className="group flex items-center gap-2.5 shrink-0" aria-label={brand.logo.alt}>
      <Image
        src={brand.logo.src}
        alt=""
        width={52}
        height={44}
        priority
        className="h-9 w-auto sm:h-11 transition duration-500 group-hover:rotate-[-10deg] group-hover:scale-110"
      />
      <div className="leading-none">
        <div className={`font-display text-2xl sm:text-3xl font-extrabold tracking-tight ${light ? "text-white" : "text-ink"}`}>
          {brand.nameFirst}<span className="text-brand">{brand.nameHighlight}</span>
        </div>
        <div className={`mt-1 text-[9px] sm:text-[10px] font-semibold tracking-[0.25em] ${light ? "text-white/70" : "text-muted"}`}>
          {brand.tagline}
        </div>
      </div>
    </a>
  );
}
