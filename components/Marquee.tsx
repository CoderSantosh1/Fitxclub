import { site } from "@/data";

const { marquee } = site;

const WORDS = marquee.items.map((i) => i.label);

function Band({ reverse, className }: { reverse?: boolean; className: string }) {
  const row = [...WORDS, ...WORDS];
  return (
    <div className={`flex overflow-hidden border-y border-black/5 py-3 sm:py-4 ${className}`}>
      <div className={`flex shrink-0 animate-marquee items-center gap-8 pr-8 ${reverse ? "[animation-direction:reverse]" : ""}`}>
        {[...row, ...row].map((w, i) => (
          <span key={i} className="flex items-center gap-8 whitespace-nowrap font-display text-2xl sm:text-4xl font-extrabold italic">
            {w}
            <svg viewBox="0 0 24 24" className="h-6 w-6 sm:h-7 sm:w-7 fill-current" aria-hidden>
              <path d="M12 0l3 9h9l-7 5 3 10-8-6-8 6 3-10-7-5h9z" />
            </svg>
          </span>
        ))}
      </div>
    </div>
  );
}

/** Two crossing tilted bands */
export default function Marquee() {
  return (
    <div className="relative z-20 overflow-hidden py-14 sm:py-16">
      <Band className="-mx-4 rotate-[-3deg] bg-brand text-white" />
      <Band reverse className="-mx-4 -mt-4 sm:-mt-14 rotate-[2deg] bg-ink text-white" />
    </div>
  );
}
