
"use client";

import Image from "next/image";
import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  type Variants,
} from "framer-motion";
import Counter from "./Counter";
import Icon from "./Icon";
import { site } from "@/data";

const { about } = site;

const ease = [0.22, 1, 0.36, 1] as const;

const FEATURES = about.features;
const PHOTOS = about.photos;

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 35 },
  show: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      delay: i * 0.12,
      ease,
    },
  }),
};

export default function About() {
  const ref = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const imgY = useTransform(scrollYProgress, [0, 1], [25, -25]);

  return (
    <section
      id="about"
      ref={ref}
      className="relative w-full overflow-hidden bg-white py-12 sm:py-16 lg:py-0"
    >
      {/* Top Right Red Decorative Curve - Desktop Only */}
      <svg
        className="pointer-events-none absolute -right-5 -top-12 z-0 hidden h-32 w-[25%] xl:block"
        viewBox="0 0 600 160"
        preserveAspectRatio="none"
        aria-hidden
      >
        <motion.path
          d="M170 130 C 300 100, 460 45, 620 -15"
          stroke="#ff1f2d"
          strokeWidth="17"
          strokeLinecap="round"
          fill="none"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease: "easeInOut" }}
        />
      </svg>

      {/* Main Full Width Layout */}
      <div className="relative z-10 mx-auto grid w-full grid-cols-1 items-center lg:grid-cols-2">

        {/* LEFT SIDE - Main Fitness Image */}
        <motion.div
          style={{ y: imgY }}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="relative w-full"
        >
          <motion.div
            variants={{
              hidden: {
                clipPath: "inset(0 100% 0 0)",
                scale: 1.06,
              },
              show: {
                clipPath: "inset(0 0% 0 0)",
                scale: 1,
                transition: {
                  duration: 1.3,
                  ease,
                },
              },
            }}
            className="relative mx-auto aspect-[905/887] w-full max-w-[850px] lg:max-w-none [mask-image:linear-gradient(to_bottom,transparent,#000_9%,#000_86%,transparent)]"
          >
            {/* Desktop: transparent background, keeps the red frame lines */}
            <Image
              src={about.images.desktop}
              alt={about.images.alt}
              fill
              sizes="50vw"
              className="hidden object-contain object-center lg:block"
            />
            {/* Mobile/tablet: transparent background, red frame lines removed */}
            <Image
              src={about.images.mobile}
              alt={about.images.alt}
              fill
              sizes="100vw"
              className="object-contain object-center lg:hidden"
            />
          </motion.div>

          {/* Floating Members Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.7, y: 20 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              delay: 0.8,
              type: "spring",
              stiffness: 180,
              damping: 15,
            }}
            className="absolute bottom-[7%] left-[5%] z-20 sm:bottom-[8%] sm:left-[10%]"
          >
            <div className="animate-float flex items-center gap-3 rounded-2xl bg-white/95 px-4 py-3 shadow-[0_20px_40px_-15px_rgba(17,17,20,0.3)] backdrop-blur-md sm:px-5 sm:py-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand text-white sm:h-12 sm:w-12">
                <Icon name={about.stats.icon} className="h-5 w-5 sm:h-6 sm:w-6" />
              </span>

              <div>
                <div className="font-display text-xl font-extrabold italic leading-none text-ink sm:text-2xl">
                  <Counter to={about.stats.number} suffix={about.stats.suffix} />
                </div>

                <p className="mt-1 text-[11px] font-medium text-muted sm:text-sm">
                  {about.stats.label}
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* RIGHT SIDE - About Content */}
        <div className="relative min-w-0 px-4 pt-10 sm:px-8 sm:pt-12 lg:px-[5%] lg:py-16 xl:px-[6%]">

          {/* About Label */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="flex items-center gap-4"
          >
            <motion.span
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="h-7 w-2.5 origin-bottom skew-x-[-20deg] rounded-sm bg-brand sm:h-8"
            />

            <span className="font-display text-base font-bold uppercase tracking-wide text-ink sm:text-lg">
              {about.badge}
            </span>
          </motion.div>

          {/* Main Heading */}
          <motion.h2
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            className="mt-5 font-display text-[36px] font-bold italic leading-[1.02] tracking-tight sm:text-5xl xl:text-[64px]"
          >
            <span className="block overflow-hidden pb-1">
              <motion.span
                variants={{
                  hidden: { y: "110%" },
                  show: {
                    y: 0,
                    transition: {
                      duration: 0.9,
                      ease,
                    },
                  },
                }}
                className="block text-ink"
              >
                {about.titlePrefix}
              </motion.span>
            </span>

            <span className="block overflow-hidden pb-3">
              <motion.span
                variants={{
                  hidden: { y: "110%" },
                  show: {
                    y: 0,
                    transition: {
                      duration: 0.9,
                      delay: 0.15,
                      ease,
                    },
                  },
                }}
                className="block pl-[4%] text-brand"
              >
                {about.titleHighlight}
              </motion.span>
            </span>
          </motion.h2>

          {/* Red Heading Underline */}
          <svg
            viewBox="0 0 400 24"
            className="-mt-1 ml-[18%] h-5 w-[55%] sm:h-6"
            aria-hidden
          >
            <motion.path
              d="M4 20 C 110 4, 260 2, 396 10"
              stroke="#ff1f2d"
              strokeWidth="6"
              strokeLinecap="round"
              fill="none"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.9,
                delay: 0.5,
              }}
            />
          </svg>

          {/* Feature Cards */}
          <div className="mt-9 grid grid-cols-3 items-stretch gap-2 sm:mt-12 sm:gap-3 lg:gap-2 xl:gap-4">
            {FEATURES.map((f, i) => (
              <motion.div
                key={f.id}
                custom={i + 1}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                whileHover={{ y: -8 }}
                className="group flex min-w-0 flex-col items-center justify-center rounded-[1.5rem] bg-gradient-to-b from-white to-[#f8f8fa] px-1.5 py-5 text-center shadow-[0_16px_35px_-18px_rgba(17,17,20,0.25)] ring-1 ring-black/[0.05] transition-all duration-300 hover:shadow-[0_22px_40px_-18px_rgba(255,31,45,0.3)] sm:rounded-[2rem] sm:px-3 sm:py-7 xl:py-8"
              >
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-brand/10 text-brand transition-all duration-500 group-hover:rotate-[-8deg] group-hover:scale-110 group-hover:bg-brand group-hover:text-white sm:h-[76px] sm:w-[76px] sm:rounded-[1.4rem] xl:h-24 xl:w-24">
                  <Icon
                    name={f.icon}
                    className="h-7 w-7 sm:h-9 sm:w-9 xl:h-11 xl:w-11"
                    strokeWidth={1.8}
                  />
                </span>

                <span className="mt-4 whitespace-pre-line font-display text-[11px] font-bold leading-tight text-ink sm:text-base xl:text-xl">
                  {f.labelLine1}
                  {"\n"}
                  {f.labelLine2}
                </span>
              </motion.div>
            ))}
          </div>

          {/* Gym Gallery */}
          <div className="mt-8 grid grid-cols-2 gap-4 sm:mt-10 sm:gap-5 xl:mt-12">
            {PHOTOS.map((p, i) => (
              <motion.div
                key={p.id}
                initial={{
                  opacity: 0,
                  x: i === 0 ? -50 : 50,
                }}
                whileInView={{
                  opacity: 1,
                  x: 0,
                }}
                viewport={{
                  once: true,
                  amount: 0.25,
                }}
                transition={{
                  duration: 0.9,
                  delay: 0.2 + i * 0.15,
                  ease,
                }}
                className="group relative min-w-0"
              >
                {/* Red Background Accent */}
                <div
                  className={`absolute inset-0 rounded-[1.3rem] bg-brand sm:rounded-[1.7rem] ${
                    i === 0
                      ? "-translate-x-2 -translate-y-1"
                      : "translate-x-2 translate-y-1"
                  } [clip-path:polygon(8%_0,100%_0,92%_100%,0_100%)]`}
                />

                {/* Gallery Image */}
                <div className="relative aspect-[16/10] overflow-hidden rounded-[1.3rem] shadow-lg [clip-path:polygon(8%_0,100%_0,92%_100%,0_100%)] sm:rounded-[1.7rem]">
                  <Image
                    src={p.src}
                    alt={p.alt}
                    fill
                    sizes="(max-width:1024px) 45vw, 25vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
