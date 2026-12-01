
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
      className="relative w-full overflow-hidden bg-white py-10 sm:py-14 lg:py-[clamp(24px,3vw,64px)]"
    >
      {/* Top Right Red Decorative Curve */}
      <svg
        className="pointer-events-none absolute -right-5 -top-12 z-0 hidden h-[clamp(90px,9vw,160px)] w-[25%] xl:block"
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

      {/* Main Layout */}
      <div className="relative z-10 mx-auto grid w-full max-w-[2200px] grid-cols-1 items-center lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">

        {/* LEFT SIDE - Main Fitness Image */}
        <motion.div
          style={{ y: imgY }}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="relative w-full min-w-0"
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
            className="relative mx-auto aspect-[905/887] w-full max-w-[1000px] [mask-image:linear-gradient(to_bottom,transparent,#000_9%,#000_86%,transparent)]"
          >
            {/* Desktop Image */}
            <Image
              src={about.images.desktop}
              alt={about.images.alt}
              fill
              priority
              sizes="(max-width:1024px) 100vw, 50vw"
              className="hidden object-contain object-center lg:block"
            />

            {/* Mobile / Tablet Image */}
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
            <div className="animate-float flex items-center gap-[clamp(10px,1vw,18px)] rounded-2xl bg-white/95 px-[clamp(12px,1.3vw,24px)] py-[clamp(10px,1vw,18px)] shadow-[0_20px_40px_-15px_rgba(17,17,20,0.3)] backdrop-blur-md">
              <span className="grid h-[clamp(40px,3.5vw,60px)] w-[clamp(40px,3.5vw,60px)] shrink-0 place-items-center rounded-xl bg-brand text-white">
                <Icon
                  name={about.stats.icon}
                  className="h-[clamp(19px,1.5vw,26px)] w-[clamp(19px,1.5vw,26px)]"
                />
              </span>

              <div>
                <div className="font-display text-[clamp(18px,1.5vw,28px)] font-extrabold italic leading-none text-ink">
                  <Counter
                    to={about.stats.number}
                    suffix={about.stats.suffix}
                  />
                </div>

                <p className="mt-1 text-[clamp(10px,0.85vw,15px)] font-medium text-muted">
                  {about.stats.label}
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* RIGHT SIDE - About Content */}
        <div className="relative min-w-0 px-4 pt-8 sm:px-8 sm:pt-10 lg:px-[clamp(28px,4.5vw,100px)] lg:py-[clamp(20px,3vw,65px)]">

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

            <span className="font-display text-[clamp(14px,1.15vw,21px)] font-bold uppercase tracking-wide text-ink">
              {about.badge}
            </span>
          </motion.div>

          {/* Main Heading */}
          <motion.h2
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            className="mt-[clamp(16px,1.5vw,30px)] font-display text-[clamp(32px,3.4vw,72px)] font-bold italic leading-[1.02] tracking-tight"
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
            className="-mt-1 ml-[18%] h-[clamp(16px,1.5vw,26px)] w-[55%]"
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
          <div className="mt-[clamp(22px,2.2vw,45px)] grid grid-cols-3 items-stretch gap-[clamp(7px,0.8vw,18px)]">
            {FEATURES.map((f, i) => (
              <motion.div
                key={f.id}
                custom={i + 1}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                whileHover={{ y: -8 }}
                className="group flex min-w-0 flex-col items-center justify-center rounded-[clamp(16px,1.5vw,30px)] bg-gradient-to-b from-white to-[#f8f8fa] px-1.5 py-[clamp(16px,2vw,38px)] text-center shadow-[0_16px_35px_-18px_rgba(17,17,20,0.25)] ring-1 ring-black/[0.05] transition-all duration-300 hover:shadow-[0_22px_40px_-18px_rgba(255,31,45,0.3)] sm:px-3"
              >
                <span className="grid h-[clamp(44px,5vw,100px)] w-[clamp(44px,5vw,100px)] place-items-center rounded-[clamp(12px,1.2vw,24px)] bg-brand/10 text-brand transition-all duration-500 group-hover:rotate-[-8deg] group-hover:scale-110 group-hover:bg-brand group-hover:text-white">
                  <Icon
                    name={f.icon}
                    className="h-[clamp(23px,2.3vw,48px)] w-[clamp(23px,2.3vw,48px)]"
                    strokeWidth={1.8}
                  />
                </span>

                <span className="mt-[clamp(10px,1.1vw,22px)] whitespace-pre-line font-display text-[clamp(10px,0.95vw,20px)] font-bold leading-tight text-ink">
                  {f.labelLine1}
                  {"\n"}
                  {f.labelLine2}
                </span>
              </motion.div>
            ))}
          </div>

          {/* Gym Gallery */}
          <div className="mt-[clamp(22px,2vw,45px)] grid grid-cols-2 gap-[clamp(12px,1.2vw,24px)]">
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
                  className={`absolute inset-0 rounded-[clamp(16px,1.5vw,30px)] bg-brand ${
                    i === 0
                      ? "-translate-x-2 -translate-y-1"
                      : "translate-x-2 translate-y-1"
                  } [clip-path:polygon(8%_0,100%_0,92%_100%,0_100%)]`}
                />

                {/* Gallery Image */}
                <div className="relative aspect-[16/10] overflow-hidden rounded-[clamp(16px,1.5vw,30px)] shadow-lg [clip-path:polygon(8%_0,100%_0,92%_100%,0_100%)]">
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
