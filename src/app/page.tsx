"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type FormEvent } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  type Variants
} from "framer-motion";
import { portfolio, type PortfolioProject } from "@/data/portfolio";

const reveal: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] }
  }
};

const stagger: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09 } }
};

function ArrowIcon({ diagonal = false }: { diagonal?: boolean }) {
  return diagonal ? (
    <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" className="h-4 w-4 shrink-0">
      <path d="M4 12 12 4M5 4h7v7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ) : (
    <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" className="h-4 w-4 shrink-0">
      <path d="M2.5 8h10m-4-4 4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function DownloadIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" className="h-4 w-4 shrink-0">
      <path
        d="M8 2.5v7.25m0 0-3-3m3 3 3-3M3 12.75h10"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CherryMark({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 40 40" fill="none" className={className}>
      <path
        d="M19.8 19.1C19.5 11.6 14.6 7.8 11 5.2m8.7 14.1C20 11.2 24 6.7 30.1 4.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path d="M27.2 4.9c3.5-2.4 7.3-1.6 8.6-.4-.4 3.6-3.1 6.5-8.6 5.8" fill="#588157" />
      <path
        d="M20 20.1c-1.8-3.5-7.3-4.1-10.4-1.6-3.4 2.7-3.5 8.7-.5 11.7 2.7 2.6 8.8 2.6 11-1.2m0-8.9c1.9-3.5 7.4-4.1 10.5-1.6 3.3 2.7 3.4 8.7.4 11.7-2.7 2.6-8.8 2.6-11-1.2"
        fill="#D92648"
        stroke="#D92648"
        strokeWidth="1.4"
      />
      <path d="M9.8 21.3c.9-1 2.2-1.4 3.4-1.2" stroke="#FFF8F9" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M24.2 21.3c.9-1 2.2-1.4 3.4-1.2" stroke="#FFF8F9" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

function ThemeIcon({ dark }: { dark: boolean }) {
  return dark ? (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-[18px] w-[18px]">
      <circle cx="10" cy="10" r="3.5" stroke="currentColor" strokeWidth="1.4" />
      <path
        d="M10 1.8v1.5m0 13.4v1.5m8.2-8.2h-1.5M3.3 10H1.8m14-5.8-1.1 1.1M5.3 14.7l-1.1 1.1m11.6 0-1.1-1.1M5.3 5.3 4.2 4.2"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  ) : (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-[18px] w-[18px]">
      <path
        d="M16.4 12.3A7 7 0 0 1 7.7 3.6a7 7 0 1 0 8.7 8.7Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ExternalLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      className="focus-ring inline-flex items-center gap-1.5 text-sm font-medium text-[var(--muted)] transition-colors hover:text-[var(--cherry)]"
      href={href}
      target="_blank"
      rel="noreferrer"
    >
      {children}
      <ArrowIcon diagonal />
    </a>
  );
}

function DeploymentBadge({ deployed, label }: { deployed: boolean; label: string }) {
  if (deployed) {
    return (
      <span className="inline-flex items-center gap-2 rounded-full border border-[var(--sage-border)] bg-[var(--sage-wash)] px-3 py-1 text-[0.68rem] font-semibold text-[var(--sage)]">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--sage)] opacity-45" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--sage)]" />
        </span>
        {label}
      </span>
    );
  }

  return (
    <span className="surface-pill inline-flex items-center gap-2 rounded-full px-3 py-1 text-[0.68rem] font-medium text-[var(--muted)]">
      <span className="h-1.5 w-1.5 rounded-full bg-[var(--subtle)]" />
      {label}
    </span>
  );
}

function SectionHeading({
  index,
  eyebrow,
  title,
  description
}: {
  index: string;
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
}) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      className="mb-10 grid gap-5 md:mb-14 md:grid-cols-[1fr_1.1fr] md:items-end"
      variants={reveal}
      initial={reduceMotion ? false : "hidden"}
      whileInView={reduceMotion ? undefined : "visible"}
      viewport={{ once: true, amount: 0.3 }}
    >
      <div>
        <p className="eyebrow mb-3 flex items-center gap-2">
          <CherryMark className="h-4 w-4" />
          {index} / {eyebrow}
        </p>
        <h2 className="font-display text-4xl leading-[1.06] tracking-[-0.04em] sm:text-5xl">{title}</h2>
      </div>
      {description && (
        <p className="max-w-lg text-base leading-7 text-[var(--muted)] md:justify-self-end">{description}</p>
      )}
    </motion.div>
  );
}

function ProjectPreview({
  project,
  frame = 0
}: {
  project: PortfolioProject;
  frame?: number;
}) {
  const [imageUnavailable, setImageUnavailable] = useState(false);
  const screenshotPath =
    project.screenshots.length > 0 ? project.screenshots[frame % project.screenshots.length] : null;
  const screen = project.screens[frame % project.screens.length];

  if (screenshotPath && !imageUnavailable) {
    return (
      <div className="preview-frame relative aspect-[16/10] overflow-hidden rounded-2xl border border-[var(--rose-border)]">
        <Image
          src={screenshotPath}
          alt={`${project.name} — ${screen?.title ?? "system screenshot"}`}
          fill
          sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 35vw"
          className="object-cover"
          onError={() => setImageUnavailable(true)}
        />
      </div>
    );
  }

  return (
    <div
      className={`preview-frame preview-frame-${frame % 3} relative overflow-hidden rounded-2xl border border-[var(--rose-border)] p-3.5 sm:p-4`}
    >
      <div className="flex items-center justify-between gap-2 border-b border-[var(--rose-border)] pb-2.5">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2 w-2 rounded-full bg-[var(--cherry)]/75" />
          <span className="h-2 w-2 rounded-full bg-[var(--blossom)]/75" />
          <span className="h-2 w-2 rounded-full bg-[var(--sage)]/70" />
        </div>
        <span className="mono truncate rounded-full bg-[var(--pink-wash)] px-2.5 py-0.5 text-[0.6rem] font-medium text-[var(--berry-soft)]">
          {screen.badge}
        </span>
      </div>

      <div className="mt-3">
        <p className="text-xs font-semibold tracking-tight text-[var(--berry)]">{screen.title}</p>
        <div className="mt-2.5 grid grid-cols-2 gap-2">
          {screen.metrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded-xl border border-[var(--rose-border)] bg-[var(--surface-elevated)] px-2.5 py-2"
            >
              <span className="mono block text-[0.55rem] uppercase tracking-wider text-[var(--subtle)]">
                {metric.label}
              </span>
              <span className="mt-0.5 block truncate text-xs font-semibold text-[var(--berry)]">
                {metric.value}
              </span>
            </div>
          ))}
        </div>

        <ul className="mt-2.5 space-y-1.5">
          {screen.rows.map((row, rowIndex) => (
            <li
              key={row}
              className="flex items-center gap-2 rounded-lg bg-[var(--pink-wash)]/65 px-2.5 py-1.5 text-[0.7rem] text-[var(--berry)]"
            >
              <span
                aria-hidden="true"
                className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                  rowIndex === 0 ? "bg-[var(--cherry)]" : rowIndex === 1 ? "bg-[var(--sage)]" : "bg-[var(--blossom)]"
                }`}
              />
              <span className="truncate">{row}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function ProjectCard({
  project,
  index,
  onSelect
}: {
  project: PortfolioProject;
  index: number;
  onSelect: () => void;
}) {
  const reduceMotion = useReducedMotion();
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const rotateX = useSpring(tiltX, { stiffness: 180, damping: 22 });
  const rotateY = useSpring(tiltY, { stiffness: 180, damping: 22 });

  function handlePointerMove(event: React.MouseEvent<HTMLElement>) {
    if (reduceMotion || window.matchMedia("(pointer: coarse)").matches) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    tiltX.set(((bounds.top + bounds.height / 2 - event.clientY) / bounds.height) * 3);
    tiltY.set(((event.clientX - bounds.left - bounds.width / 2) / bounds.width) * 3);
  }

  function resetTilt() {
    tiltX.set(0);
    tiltY.set(0);
  }

  return (
    <motion.article
      layout
      variants={reveal}
      style={{ rotateX, rotateY, transformPerspective: 1000 }}
      onMouseMove={handlePointerMove}
      onMouseLeave={resetTilt}
      whileHover={reduceMotion ? undefined : { y: -5 }}
      transition={{ type: "spring", stiffness: 250, damping: 24 }}
      className="glass-card group relative flex flex-col overflow-hidden rounded-[2rem] p-6 sm:p-8"
    >
      <div
        aria-hidden="true"
        className="project-wash absolute inset-x-0 top-0 h-32 opacity-80 transition-opacity duration-500 group-hover:opacity-100"
      />

      <div className="relative mb-4 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <span className="mono text-xs font-semibold text-[var(--berry-soft)]">0{index + 1}</span>
          <span className="surface-pill rounded-full px-3 py-1 text-[0.68rem] font-medium text-[var(--muted)]">
            {project.type}
          </span>
        </div>
        <DeploymentBadge deployed={project.deployed} label={project.deploymentLabel} />
      </div>

      <ProjectPreview project={project} />

      <h3 className="font-display relative mt-5 text-3xl tracking-[-0.035em]">{project.name}</h3>
      <p className="relative mt-2.5 text-sm leading-6 text-[var(--muted)]">{project.description}</p>

      <div className="relative mt-5 flex flex-wrap gap-2">
        {project.technologies.map((technology) => (
          <span
            key={technology}
            className="surface-pill mono rounded-full px-3 py-1.5 text-[0.64rem] text-[var(--berry-soft)]"
          >
            {technology}
          </span>
        ))}
      </div>

      <div className="relative mt-3 flex flex-wrap gap-2">
        {project.proof.map((item) => (
          <span
            key={item}
            className="rounded-full bg-[var(--pink-wash)] px-3 py-1.5 text-[0.64rem] font-semibold text-[var(--berry-soft)]"
          >
            {item}
          </span>
        ))}
      </div>

      <div className="relative mt-auto pt-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--rose-border)] pt-4">
          <div className="flex flex-wrap items-center gap-3">
            {project.liveDemo && (
              <a
                href={project.liveDemo}
                target="_blank"
                rel="noreferrer"
                className="focus-ring shine-button inline-flex min-h-9 items-center gap-1.5 rounded-full bg-[var(--cherry)] px-4 text-xs font-semibold text-white shadow-[0_8px_18px_rgba(217,38,72,.2)]"
              >
                Visit live site <ArrowIcon diagonal />
              </a>
            )}
            <button
              type="button"
              className="focus-ring inline-flex items-center gap-2 text-sm font-semibold text-[var(--cherry)] transition-transform hover:translate-x-0.5"
              aria-haspopup="dialog"
              onClick={onSelect}
            >
              View case study <ArrowIcon />
            </button>
          </div>

          {project.github ? (
            <ExternalLink href={project.github}>GitHub repo</ExternalLink>
          ) : (
            <span className="mono text-[0.62rem] text-[var(--subtle)]">ServiceNow instance</span>
          )}
        </div>
      </div>
    </motion.article>
  );
}

function ProjectDialog({
  project,
  onClose,
  reduceMotion
}: {
  project: PortfolioProject;
  onClose: () => void;
  reduceMotion: boolean | null;
}) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== "Tab" || !dialogRef.current) return;
      const focusable = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      if (previousFocus instanceof HTMLElement) previousFocus.focus();
    };
  }, [onClose]);

  return (
    <motion.div
      className="case-backdrop fixed inset-0 z-[80] flex items-center justify-center p-3 sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.2 }}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <motion.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="case-study-title"
        tabIndex={-1}
        initial={reduceMotion ? false : { opacity: 0, y: 16, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 12, scale: 0.98 }}
        transition={{ duration: reduceMotion ? 0 : 0.24, ease: "easeOut" }}
        className="case-dialog relative w-full max-w-5xl overflow-y-auto rounded-[2rem] outline-none sm:rounded-[2.4rem]"
      >
        <div className="sticky top-0 z-20 flex items-center justify-between gap-3 border-b border-[var(--rose-border)] bg-[var(--dialog-bg)]/95 px-5 py-4 backdrop-blur-md sm:px-8">
          <div className="flex flex-wrap items-center gap-3">
            <span className="eyebrow">Project case study</span>
            <DeploymentBadge deployed={project.deployed} label={project.deploymentLabel} />
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            className="focus-ring surface-pill flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xl text-[var(--berry)] transition-colors hover:border-[var(--cherry)] hover:text-[var(--cherry)]"
            onClick={onClose}
            aria-label="Close project case study"
          >
            ×
          </button>
        </div>

        <div className="p-5 sm:p-8 md:p-10">
          <div className="flex flex-wrap items-start justify-between gap-5">
            <div>
              <p className="eyebrow mb-2.5">{project.type}</p>
              <h2 id="case-study-title" className="font-display text-4xl tracking-[-0.04em] sm:text-5xl">
                {project.name}
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-[var(--muted)] sm:text-[0.94rem] sm:leading-7">
                {project.description}
              </p>
            </div>
            <div className="flex flex-wrap gap-2 sm:justify-end">
              {project.proof.map((item) => (
                <span
                  key={item}
                  className="rounded-full bg-[var(--pink-wash)] px-3 py-1.5 text-xs font-semibold text-[var(--berry-soft)]"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-8 grid gap-3.5 md:grid-cols-3">
            {[
              { label: "Problem", text: project.caseStudy.problem },
              { label: "Solution", text: project.caseStudy.solution },
              { label: "Impact", text: project.caseStudy.impact }
            ].map((item, index) => (
              <section
                key={item.label}
                className="rounded-2xl border border-[var(--rose-border)] bg-[var(--surface-elevated)] p-5"
              >
                <p className="eyebrow mb-2.5">
                  {String(index + 1).padStart(2, "0")} · {item.label}
                </p>
                <p className="text-sm leading-6 text-[var(--berry)]">{item.text}</p>
              </section>
            ))}
          </div>

          <div className="mt-7">
            <p className="eyebrow mb-3">Built with</p>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((technology) => (
                <span
                  key={technology}
                  className="surface-pill mono rounded-full px-3 py-1.5 text-xs text-[var(--berry-soft)]"
                >
                  {technology}
                </span>
              ))}
            </div>
          </div>

          <section id="project-gallery" className="mt-8 scroll-mt-24">
            <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="eyebrow mb-1.5">System modules</p>
                <h3 className="font-display text-2xl">Key workflows inside {project.name}</h3>
              </div>
            </div>
            <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
              {project.screens.map((screen, index) => (
                <div key={screen.title} className="flex flex-col">
                  <ProjectPreview project={project} frame={index} />
                </div>
              ))}
            </div>
          </section>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--rose-border)] pt-6">
            <div className="flex flex-wrap items-center gap-3">
              {project.liveDemo ? (
                <a
                  className="focus-ring shine-button inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--cherry)] px-5 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(217,38,72,.22)]"
                  href={project.liveDemo}
                  target="_blank"
                  rel="noreferrer"
                >
                  Visit live site <ArrowIcon diagonal />
                </a>
              ) : (
                <span className="text-xs leading-5 text-[var(--muted)]">
                  This system is not publicly hosted ({project.deploymentLabel.toLowerCase()}).
                </span>
              )}

              {project.github && (
                <a
                  className="focus-ring surface-pill inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-sm font-semibold text-[var(--berry)] transition-colors hover:border-[var(--cherry)] hover:text-[var(--cherry)]"
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  View GitHub repository <ArrowIcon diagonal />
                </a>
              )}
            </div>

            <button
              type="button"
              className="focus-ring rounded-full border border-[var(--rose-border)] px-4 py-2 text-sm font-medium text-[var(--muted)] transition-colors hover:border-[var(--cherry)] hover:text-[var(--cherry)]"
              onClick={onClose}
            >
              Close preview
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function subscribeTheme(onStoreChange: () => void) {
  window.addEventListener("portfolio-theme", onStoreChange);
  return () => window.removeEventListener("portfolio-theme", onStoreChange);
}

function getThemeSnapshot() {
  return document.documentElement.classList.contains("dark");
}

function getThemeServerSnapshot() {
  return false;
}

export default function Home() {
  const darkMode = useSyncExternalStore(subscribeTheme, getThemeSnapshot, getThemeServerSnapshot);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);
  const [copyState, setCopyState] = useState<"idle" | "copied" | "error">("idle");
  const [inquiryNotice, setInquiryNotice] = useState("");
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.25 });

  useEffect(() => {
    const sectionIds = ["home", ...portfolio.navigation.map((item) => item.href.slice(1))];

    function updateActiveOnScroll() {
      const scrollPosition = window.scrollY + 180;
      const nearPageBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 48;

      if (nearPageBottom) {
        setActiveSection(sectionIds[sectionIds.length - 1]);
        return;
      }

      let current = "home";
      for (const id of sectionIds) {
        const element = document.getElementById(id);
        if (element && element.offsetTop <= scrollPosition) {
          current = id;
        }
      }
      setActiveSection(current);
    }

    updateActiveOnScroll();
    window.addEventListener("scroll", updateActiveOnScroll, { passive: true });
    window.addEventListener("resize", updateActiveOnScroll);
    return () => {
      window.removeEventListener("scroll", updateActiveOnScroll);
      window.removeEventListener("resize", updateActiveOnScroll);
    };
  }, []);

  function toggleTheme() {
    const nextIsDark = !darkMode;
    document.documentElement.classList.toggle("dark", nextIsDark);
    try {
      window.localStorage.setItem("theme", nextIsDark ? "dark" : "light");
    } catch {
      // Ignore storage write errors.
    }
    window.dispatchEvent(new Event("portfolio-theme"));
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(portfolio.email);
      setCopyState("copied");
      window.setTimeout(() => setCopyState("idle"), 2200);
    } catch {
      setCopyState("error");
    }
  }

  function submitInquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const inquiryType = String(formData.get("inquiryType") ?? "");
    const message = String(formData.get("message") ?? "").trim();
    const subject = `${inquiryType} inquiry from ${name}`;
    const body = `Name: ${name}\nEmail: ${email}\nInquiry type: ${inquiryType}\n\n${message}`;
    setInquiryNotice("Your email app is opening with your inquiry ready. Send the draft there to complete it.");
    window.location.href = `mailto:${portfolio.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <div className="min-h-screen overflow-x-clip bg-[var(--background)] text-[var(--ink)]">
      <motion.div
        aria-hidden="true"
        className="scroll-ribbon fixed inset-x-0 top-0 z-[70] h-[3px] origin-left"
        style={{ scaleX: reduceMotion ? scrollYProgress : progress }}
      />

      <header className="fixed inset-x-0 top-3 z-50 px-3 sm:top-5">
        <nav
          aria-label="Main navigation"
          className="nav-glass relative mx-auto flex max-w-5xl items-center justify-between rounded-full px-3 py-2 sm:px-4"
        >
          <a
            href="#home"
            aria-label="Richemmae Bigno home"
            onClick={() => {
              setActiveSection("home");
              setMenuOpen(false);
            }}
            className="focus-ring flex shrink-0 items-center gap-2.5 rounded-full px-2 py-1 font-semibold"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--pink-wash)] text-[var(--cherry)]">
              <CherryMark className="h-6 w-6" />
            </span>
            <span className="font-display text-lg tracking-tight text-[var(--berry)]">
              {portfolio.initials}
            </span>
          </a>

          <div className="flex items-center gap-2 md:hidden">
            <button
              type="button"
              aria-label={`Switch to ${darkMode ? "light" : "dark"} theme`}
              onClick={toggleTheme}
              className="focus-ring surface-pill flex h-10 w-10 items-center justify-center rounded-full text-[var(--berry)] transition-colors hover:border-[var(--cherry)] hover:text-[var(--cherry)]"
            >
              <ThemeIcon dark={darkMode} />
            </button>
            <button
              type="button"
              className="focus-ring surface-pill flex h-10 w-10 items-center justify-center rounded-full text-xl text-[var(--berry)]"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <span aria-hidden="true">{menuOpen ? "×" : "☰"}</span>
            </button>
          </div>

          <div
            className={`${
              menuOpen ? "flex" : "hidden"
            } nav-menu absolute left-2 right-2 top-[calc(100%+0.6rem)] flex-col gap-1 rounded-[1.6rem] p-3 md:static md:flex md:flex-row md:items-center md:gap-1 md:p-0`}
          >
            {portfolio.navigation.map((item) => {
              const section = item.href.slice(1);
              const isActive = activeSection === section;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => {
                    setActiveSection(section);
                    setMenuOpen(false);
                  }}
                  aria-current={isActive ? "location" : undefined}
                  className={`focus-ring relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                    isActive ? "text-[var(--cherry)]" : "text-[var(--muted)] hover:text-[var(--berry)]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="active-nav"
                      className="absolute inset-0 z-0 rounded-full bg-[var(--pink-wash)]"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </a>
              );
            })}
            <div className="mt-2 flex items-center justify-between gap-2.5 border-t border-[var(--rose-border)] pt-3 md:ml-2 md:mt-0 md:border-0 md:pt-0">
              <a
                href={portfolio.resumeHref}
                download="Richemmae-Bigno-Resume.pdf"
                className="focus-ring shine-button inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-full bg-[var(--cherry)] px-4 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(217,38,72,.2)] md:w-auto"
              >
                Download resume <DownloadIcon />
              </a>
              <button
                type="button"
                aria-label={`Switch to ${darkMode ? "light" : "dark"} theme`}
                onClick={toggleTheme}
                className="focus-ring surface-pill hidden h-10 w-10 items-center justify-center rounded-full text-[var(--berry)] transition-colors hover:border-[var(--cherry)] hover:text-[var(--cherry)] md:flex"
              >
                <ThemeIcon dark={darkMode} />
              </button>
            </div>
          </div>
        </nav>
      </header>

      <main>
        <section
          id="home"
          className="hero-glow relative isolate mx-auto max-w-7xl px-5 pb-20 pt-28 sm:px-8 sm:pb-24 sm:pt-32 md:pt-36"
        >
          {!reduceMotion && (
            <>
              <motion.span
                aria-hidden="true"
                className="ambient-orb orb-one"
                animate={{ y: [0, -16, 5, 0], x: [0, 7, -4, 0] }}
                transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
              />
              <motion.span
                aria-hidden="true"
                className="ambient-orb orb-two"
                animate={{ y: [0, 12, -9, 0], x: [0, -8, 3, 0] }}
                transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
              />
              <motion.span
                aria-hidden="true"
                className="ambient-orb orb-three"
                animate={{ y: [0, -10, 8, 0], rotate: [0, 12, -8, 0] }}
                transition={{ duration: 17, repeat: Infinity, ease: "easeInOut" }}
              />
            </>
          )}

          <div className="relative grid min-h-[560px] items-center gap-12 md:grid-cols-[1.12fr_0.88fr]">
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10"
            >
              <p className="eyebrow mb-7 flex items-center gap-3">
                <span className="relative flex h-2.5 w-2.5 shrink-0">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--sage)] opacity-45" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[var(--sage)]" />
                </span>
                <span>Available for Software Engineering Roles & Freelance Projects</span>
              </p>

              <h1 className="font-display max-w-3xl text-[clamp(3.6rem,9.5vw,7.4rem)] leading-[0.92] tracking-[-0.06em]">
                Richemmae
                <br />
                <span className="font-editorial-italic text-[var(--cherry)]">V. Bigno</span>
                <span className="text-[var(--cherry)]">.</span>
              </h1>

              <p className="mt-7 max-w-2xl text-lg leading-8 text-[var(--berry)] sm:text-xl">
                {portfolio.role}
              </p>
              <p className="mt-4 max-w-xl text-[0.97rem] leading-7 text-[var(--muted)]">
                {portfolio.introduction}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <motion.a
                  href="#projects"
                  whileHover={reduceMotion ? undefined : { y: -2 }}
                  whileTap={reduceMotion ? undefined : { scale: 0.98 }}
                  className="focus-ring shine-button inline-flex h-12 items-center gap-3 rounded-full bg-[var(--cherry)] px-6 text-sm font-semibold text-white shadow-[0_12px_28px_rgba(217,38,72,.24)]"
                >
                  View Selected Work <ArrowIcon />
                </motion.a>
                <motion.a
                  href="#contact"
                  whileHover={reduceMotion ? undefined : { y: -2 }}
                  className="focus-ring surface-pill inline-flex h-12 items-center rounded-full px-6 text-sm font-semibold text-[var(--berry)] transition-colors hover:border-[var(--cherry)] hover:text-[var(--cherry)]"
                >
                  Hire Me / Get in Touch
                </motion.a>
              </div>

              <div className="mt-8 flex items-center gap-6">
                {portfolio.socialLinks.map((link) => (
                  <ExternalLink key={link.label} href={link.href}>
                    {link.label}
                  </ExternalLink>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="relative mx-auto flex min-h-[380px] w-full max-w-[500px] items-center justify-center md:min-h-[480px]"
            >
              <div aria-hidden="true" className="hero-halo absolute inset-[8%] rounded-full" />
              <motion.div
                aria-hidden="true"
                className="absolute left-[12%] top-[12%] h-16 w-16 rounded-full bg-[var(--pink-wash)] blur-2xl"
                animate={reduceMotion ? undefined : { scale: [1, 1.2, 1], opacity: [0.45, 0.8, 0.45] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              />
              <div className="hero-card glass-card relative z-10 flex aspect-[0.9] w-[70%] max-w-[315px] flex-col items-center justify-center rounded-[48%_48%_42%_42%] p-8 text-center">
                <div className="absolute inset-3 rounded-[48%_48%_42%_42%] border border-[var(--rose-border)]" />
                <span className="eyebrow relative mb-5 text-[0.62rem]">A little about me</span>
                <CherryMark className="relative h-32 w-32 drop-shadow-[0_12px_24px_rgba(217,38,72,.13)] sm:h-40 sm:w-40" />
                <p className="font-display relative mt-5 text-2xl italic text-[var(--berry)]">
                  build with heart
                </p>
                <span className="mono relative mt-2 text-[0.62rem] tracking-[0.18em] text-[var(--muted)]">
                  CIT-U · IT · CLASS OF 2027
                </span>
              </div>

              <div className="sticker sticker-top glass-card absolute left-0 top-[12%] z-20 rotate-[-6deg] rounded-2xl px-4 py-3">
                <span className="eyebrow block text-[0.58rem]">Certified</span>
                <span className="mt-1 block text-sm font-semibold text-[var(--berry)]">PhilNITS FE Passer</span>
              </div>
              <div className="sticker sticker-right glass-card absolute right-0 top-[38%] z-20 rotate-[5deg] rounded-2xl px-4 py-3">
                <span className="eyebrow block text-[0.58rem]">Champion</span>
                <span className="mt-1 block text-sm font-semibold text-[var(--berry)]">EY GDS Hackathon</span>
              </div>
              <div className="sticker sticker-bottom glass-card absolute bottom-[8%] left-[5%] z-20 rotate-[4deg] rounded-2xl px-4 py-3">
                <span className="eyebrow block text-[0.58rem]">Proudly</span>
                <span className="mt-1 block text-sm font-semibold text-[var(--berry)]">DOST Scholar</span>
              </div>

              <span aria-hidden="true" className="sparkle sparkle-a">
                ✳
              </span>
              <span aria-hidden="true" className="sparkle sparkle-b">
                ✧
              </span>
              <span aria-hidden="true" className="sparkle sparkle-c">
                ✳
              </span>
            </motion.div>
          </div>

          <div className="relative mt-8 flex items-center justify-center gap-3 text-center">
            <span className="h-px w-8 bg-[var(--berry-soft)]/30" />
            <span className="mono text-[0.62rem] uppercase tracking-[0.18em] text-[var(--muted)]">
              Scroll for the sweet details
            </span>
            <span className="h-px w-8 bg-[var(--berry-soft)]/30" />
          </div>
        </section>

        <section id="about" className="section-rule mx-auto max-w-7xl scroll-mt-24 px-5 py-20 sm:px-8 md:py-24">
          <SectionHeading
            index="01"
            eyebrow="The story so far"
            title={
              <>
                A little <em className="font-editorial-italic text-[var(--cherry)]">about me.</em>
              </>
            }
            description="I love turning real-world needs into clear, reliable digital experiences—from the first interface to the systems behind it."
          />

          <motion.div
            className="bento-grid grid gap-4 md:grid-cols-12"
            variants={stagger}
            initial={reduceMotion ? false : "hidden"}
            whileInView={reduceMotion ? undefined : "visible"}
            viewport={{ once: true, amount: 0.12 }}
          >
            <motion.article
              variants={reveal}
              className="glass-card relative flex flex-col justify-between overflow-hidden rounded-[2rem] p-7 md:col-span-5 md:row-span-2 md:p-9"
            >
              <span aria-hidden="true" className="bento-flower absolute -right-7 -top-8 opacity-40">
                <CherryMark className="h-36 w-36" />
              </span>
              <div>
                <p className="eyebrow relative mb-7">01 · Education</p>
                <div className="relative">
                  <span className="mb-4 inline-flex rounded-full bg-[var(--pink-wash)] px-3 py-1.5 text-xs font-semibold text-[var(--cherry)]">
                    {portfolio.education.dates}
                  </span>
                  <h3 className="font-display max-w-sm text-3xl leading-tight tracking-tight">
                    {portfolio.education.degree}
                  </h3>
                  <p className="mt-2.5 max-w-xs text-sm leading-6 text-[var(--muted)]">
                    {portfolio.education.school}
                  </p>
                </div>

                <div className="relative mt-7 border-t border-[var(--rose-border)] pt-6">
                  <span className="mono text-[0.65rem] font-semibold uppercase tracking-wider text-[var(--berry-soft)]">
                    {portfolio.education.secondary.dates}
                  </span>
                  <p className="mt-1.5 text-base font-semibold text-[var(--berry)]">
                    {portfolio.education.secondary.track}
                  </p>
                  <p className="mt-1 text-xs leading-5 text-[var(--muted)]">
                    {portfolio.education.secondary.school}
                  </p>
                </div>
              </div>
              <div className="relative mt-10 flex items-center gap-3 border-t border-[var(--rose-border)] pt-5">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--pink-wash)] text-[var(--cherry)]">
                  <CherryMark className="h-6 w-6" />
                </span>
                <span className="mono text-[0.62rem] tracking-[0.12em] text-[var(--muted)]">
                  LEARNING, ALWAYS
                </span>
              </div>
            </motion.article>

            <motion.article variants={reveal} className="glass-card rounded-[2rem] p-7 md:col-span-7 md:p-9">
              <p className="eyebrow mb-6">02 · Honors & credentials</p>
              <ul className="grid gap-3 sm:grid-cols-2">
                {portfolio.honors.map((honor, index) => (
                  <li
                    key={honor}
                    className={`flex items-center gap-3.5 rounded-2xl border border-[var(--rose-border)] bg-[var(--surface-elevated)] p-4 text-sm font-medium leading-6 text-[var(--berry)] ${
                      portfolio.honors.length % 2 === 1 && index === portfolio.honors.length - 1
                        ? "sm:col-span-2"
                        : ""
                    }`}
                  >
                    <CherryMark className="h-5 w-5 shrink-0" />
                    <span>{honor}</span>
                  </li>
                ))}
              </ul>
            </motion.article>

            <motion.article
              variants={reveal}
              className="glass-card relative flex min-h-40 flex-col justify-center overflow-hidden rounded-[2rem] p-7 md:col-span-7 md:p-9"
            >
              <div className="relative z-10">
                <p className="eyebrow mb-3">03 · My approach</p>
                <p className="font-display max-w-xl text-2xl leading-snug text-[var(--berry)] sm:text-3xl">
                  Curious by nature. Thoughtful by design.{" "}
                  <em className="font-editorial-italic text-[var(--cherry)]">Always building.</em>
                </p>
              </div>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-10 -right-6 rotate-[-15deg] text-[7.5rem] leading-none text-[var(--pink-wash)]"
              >
                ✿
              </span>
            </motion.article>
          </motion.div>
        </section>

        <section
          id="experience"
          className="section-rule mx-auto max-w-7xl scroll-mt-24 px-5 py-20 sm:px-8 md:py-24"
        >
          <SectionHeading
            index="02"
            eyebrow="Experience"
            title={
              <>
                Little steps, <em className="font-editorial-italic text-[var(--cherry)]">real impact.</em>
              </>
            }
            description="Working alongside a product team gave me a practical view of how good software gets designed, tested, and shipped."
          />

          <motion.div
            className="glass-card rounded-[2rem] p-6 sm:p-9 md:p-10"
            variants={reveal}
            initial={reduceMotion ? false : "hidden"}
            whileInView={reduceMotion ? undefined : "visible"}
            viewport={{ once: true, amount: 0.2 }}
          >
            {portfolio.experience.map((item) => (
              <article key={item.company} className="grid gap-7 md:grid-cols-[0.8fr_2fr] md:gap-12">
                <div className="md:border-r md:border-[var(--rose-border)] md:pr-8">
                  <span className="inline-flex rounded-full bg-[var(--pink-wash)] px-3 py-1.5 text-xs font-semibold text-[var(--cherry)]">
                    {item.dates}
                  </span>
                  <p className="mt-4 text-base font-semibold text-[var(--berry)]">{item.company}</p>
                  <CherryMark className="mt-6 hidden h-9 w-9 md:block" />
                </div>
                <div>
                  <p className="eyebrow mb-2.5">Internship</p>
                  <h3 className="font-display text-3xl">{item.role}</h3>
                  <ul className="mt-5 space-y-3">
                    {item.description.map((description) => (
                      <li key={description} className="flex gap-3 text-sm leading-7 text-[var(--muted)]">
                        <span className="mt-[11px] h-2 w-2 shrink-0 rounded-full bg-[var(--sage)]" />
                        <span>{description}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </motion.div>
        </section>

        <section
          id="projects"
          className="section-rule mx-auto max-w-7xl scroll-mt-24 px-5 py-20 sm:px-8 md:py-24"
        >
          <SectionHeading
            index="03"
            eyebrow="Selected work"
            title={
              <>
                Made with purpose{" "}
                <em className="font-editorial-italic text-[var(--cherry)]">& a little love.</em>
              </>
            }
            description="A mix of live production software, ServiceNow enterprise builds, and full-stack applications designed around real workflows."
          />

          <motion.div
            className="grid gap-5 md:grid-cols-2"
            variants={stagger}
            initial={reduceMotion ? false : "hidden"}
            whileInView={reduceMotion ? undefined : "visible"}
            viewport={{ once: true, amount: 0.08 }}
          >
            {portfolio.projects.map((project, index) => (
              <ProjectCard
                key={project.name}
                project={project}
                index={index}
                onSelect={() => setSelectedProject(project)}
              />
            ))}
          </motion.div>
        </section>

        <section
          id="skills"
          className="section-rule mx-auto max-w-7xl scroll-mt-24 px-5 py-20 sm:px-8 md:py-24"
        >
          <SectionHeading
            index="04"
            eyebrow="My toolkit"
            title={
              <>
                A few favorite <em className="font-editorial-italic text-[var(--cherry)]">ingredients.</em>
              </>
            }
            description="A practical toolkit across product development, cloud platforms, and workflow automation."
          />

          <motion.div
            className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
            variants={stagger}
            initial={reduceMotion ? false : "hidden"}
            whileInView={reduceMotion ? undefined : "visible"}
            viewport={{ once: true, amount: 0.12 }}
          >
            {portfolio.skills.map((group, index) => (
              <motion.article
                key={group.category}
                variants={reveal}
                className="glass-card flex flex-col rounded-[2rem] p-6 sm:p-7"
              >
                <div className="mb-5 flex items-center justify-between">
                  <span className="eyebrow">{String(index + 1).padStart(2, "0")} · Toolkit</span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--pink-wash)] text-[var(--cherry)]">
                    <CherryMark className="h-6 w-6" />
                  </span>
                </div>
                <h3 className="font-display mb-5 text-2xl leading-tight">{group.category}</h3>
                <div className="flex flex-wrap content-start gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="surface-pill mono rounded-full px-3 py-1.5 text-[0.66rem] text-[var(--berry)]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.article>
            ))}
          </motion.div>
        </section>

        <section
          id="contact"
          className="section-rule mx-auto max-w-7xl scroll-mt-24 px-5 py-20 sm:px-8 md:py-24"
        >
          <motion.div
            className="contact-card relative overflow-hidden rounded-[2.5rem] border border-[var(--rose-border)] p-6 sm:p-10 md:p-14"
            variants={reveal}
            initial={reduceMotion ? false : "hidden"}
            whileInView={reduceMotion ? undefined : "visible"}
            viewport={{ once: true, amount: 0.2 }}
          >
            <CherryMark className="pointer-events-none absolute -right-4 -top-6 h-36 w-36 rotate-[-14deg] opacity-10 sm:right-6 sm:top-2 sm:h-48 sm:w-48" />

            <div className="relative grid gap-10 xl:grid-cols-[0.88fr_1.12fr] xl:gap-14">
              <div className="flex flex-col">
                <p className="eyebrow mb-4">05 / Get in touch</p>
                <h2 className="font-display max-w-xl text-4xl leading-tight tracking-[-0.045em] sm:text-5xl md:text-6xl">
                  Let&apos;s build something{" "}
                  <span className="font-editorial-italic text-[var(--cherry)]">worth remembering.</span>
                </h2>
                <p className="mt-5 max-w-md text-sm leading-6 text-[var(--muted)]">
                  For software engineering roles, internships, or a client project, send a note and tell me
                  what you&apos;re working on.
                </p>

                <motion.a
                  href={`mailto:${portfolio.email}`}
                  whileHover={reduceMotion ? undefined : { x: 2 }}
                  className="focus-ring mt-6 inline-flex items-center gap-2.5 self-start text-lg font-semibold text-[var(--cherry)]"
                >
                  {portfolio.email}
                  <ArrowIcon diagonal />
                </motion.a>

                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <motion.button
                    type="button"
                    onClick={copyEmail}
                    whileHover={reduceMotion ? undefined : { y: -2 }}
                    whileTap={reduceMotion ? undefined : { scale: 0.97 }}
                    className="focus-ring surface-pill inline-flex min-h-10 items-center gap-2 rounded-full px-4 text-sm font-semibold text-[var(--berry)] transition-colors hover:border-[var(--cherry)] hover:text-[var(--cherry)]"
                    aria-label={copyState === "copied" ? "Email address copied" : "Copy email address"}
                  >
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.span
                        key={copyState}
                        initial={reduceMotion ? false : { opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: reduceMotion ? 0 : 0.16 }}
                        className="inline-flex items-center gap-2"
                      >
                        {copyState === "copied" ? (
                          <svg aria-hidden="true" viewBox="0 0 16 16" className="h-4 w-4" fill="none">
                            <path
                              d="m3 8 3.2 3.2L13 4.5"
                              stroke="var(--sage)"
                              strokeWidth="1.8"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        ) : (
                          <svg aria-hidden="true" viewBox="0 0 16 16" className="h-4 w-4" fill="none">
                            <rect
                              x="5.2"
                              y="5.2"
                              width="8"
                              height="8"
                              rx="1.4"
                              stroke="currentColor"
                              strokeWidth="1.3"
                            />
                            <path
                              d="M10.8 5V3.9A1.4 1.4 0 0 0 9.4 2.5H3.9a1.4 1.4 0 0 0-1.4 1.4v5.5a1.4 1.4 0 0 0 1.4 1.4H5"
                              stroke="currentColor"
                              strokeWidth="1.3"
                            />
                          </svg>
                        )}
                        {copyState === "copied"
                          ? "Copied!"
                          : copyState === "error"
                            ? "Try selecting email"
                            : "Copy email"}
                      </motion.span>
                    </AnimatePresence>
                  </motion.button>

                  <a
                    href={portfolio.resumeHref}
                    download="Richemmae-Bigno-Resume.pdf"
                    className="focus-ring shine-button inline-flex min-h-10 items-center gap-2 rounded-full bg-[var(--cherry)] px-4 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(217,38,72,.18)] transition-transform hover:-translate-y-0.5"
                  >
                    Download resume <DownloadIcon />
                  </a>
                </div>

                <p aria-live="polite" className="mt-2 min-h-5 text-xs text-[var(--muted)]">
                  {copyState === "copied"
                    ? "Email address copied to your clipboard."
                    : copyState === "error"
                      ? `Clipboard unavailable. You can copy ${portfolio.email} manually.`
                      : ""}
                </p>

                <div className="mt-4 grid gap-4 border-t border-[var(--rose-border)] pt-5 sm:grid-cols-2">
                  <div>
                    <p className="eyebrow mb-2">Phone</p>
                    <a
                      className="text-sm font-medium text-[var(--berry)] transition-colors hover:text-[var(--cherry)]"
                      href={`tel:${portfolio.phone.replace(/\s/g, "")}`}
                    >
                      {portfolio.phone}
                    </a>
                  </div>
                  <div>
                    <p className="eyebrow mb-2">Based in</p>
                    <p className="text-sm font-medium text-[var(--berry)]">{portfolio.location}</p>
                  </div>
                </div>

                <div className="mt-5">
                  <p className="eyebrow mb-3">Find me elsewhere</p>
                  <div className="flex flex-wrap gap-5">
                    {portfolio.socialLinks.map((link) => (
                      <ExternalLink key={link.label} href={link.href}>
                        {link.label}
                      </ExternalLink>
                    ))}
                  </div>
                </div>
              </div>

              <form
                className="grid gap-4 rounded-[1.75rem] border border-[var(--rose-border)] bg-[var(--surface-elevated)] p-5 sm:p-7"
                onSubmit={submitInquiry}
                aria-describedby="inquiry-help"
              >
                <div>
                  <p className="eyebrow mb-2">Start a conversation</p>
                  <h3 className="font-display text-2xl">Tell me what you need</h3>
                  <p id="inquiry-help" className="mt-2 text-xs leading-5 text-[var(--muted)]">
                    All fields are required. Enter a valid email address so I can reply.
                  </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="grid gap-1.5 text-sm font-medium text-[var(--berry)]" htmlFor="inquiry-name">
                    Name <span className="sr-only">(required)</span>
                    <input
                      id="inquiry-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      maxLength={100}
                      required
                      className="contact-input"
                      placeholder="Your name"
                    />
                  </label>
                  <label className="grid gap-1.5 text-sm font-medium text-[var(--berry)]" htmlFor="inquiry-email">
                    Email <span className="sr-only">(required)</span>
                    <input
                      id="inquiry-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      maxLength={254}
                      required
                      className="contact-input"
                      placeholder="you@example.com"
                    />
                  </label>
                </div>

                <label className="grid gap-1.5 text-sm font-medium text-[var(--berry)]" htmlFor="inquiry-type">
                  Inquiry type <span className="sr-only">(required)</span>
                  <select id="inquiry-type" name="inquiryType" required defaultValue="" className="contact-input">
                    <option value="" disabled>
                      Select an inquiry type
                    </option>
                    <option value="Full-Time Role">Full-Time Role</option>
                    <option value="Internship">Internship</option>
                    <option value="Client Project">Client Project</option>
                  </select>
                </label>

                <label className="grid gap-1.5 text-sm font-medium text-[var(--berry)]" htmlFor="inquiry-message">
                  Message <span className="sr-only">(required)</span>
                  <textarea
                    id="inquiry-message"
                    name="message"
                    rows={4}
                    maxLength={3000}
                    required
                    className="contact-input resize-y"
                    placeholder="A little about the role, project, or idea..."
                  />
                </label>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <button
                    type="submit"
                    className="focus-ring shine-button inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--cherry)] px-5 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(217,38,72,.18)]"
                  >
                    Prepare inquiry <ArrowIcon />
                  </button>
                  <p aria-live="polite" className="max-w-xs text-xs leading-5 text-[var(--muted)]">
                    {inquiryNotice}
                  </p>
                </div>

                <p className="text-[0.68rem] leading-5 text-[var(--subtle)]">
                  Your email app opens with the message filled in; no form data is stored on this site.
                </p>
              </form>
            </div>
          </motion.div>
        </section>
      </main>

      <footer className="section-rule">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-8 text-xs text-[var(--muted)] sm:px-8 md:flex-row md:items-center md:justify-between">
          <p className="flex items-center gap-2">
            © {new Date().getFullYear()} {portfolio.name}. Made with{" "}
            <span className="text-[var(--cherry)]">♥</span> in Cebu.
          </p>
          <div className="flex flex-wrap gap-5">
            {portfolio.navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="focus-ring transition-colors hover:text-[var(--cherry)]"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </footer>

      <AnimatePresence>
        {selectedProject && (
          <ProjectDialog
            key={selectedProject.slug}
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
            reduceMotion={reduceMotion}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
