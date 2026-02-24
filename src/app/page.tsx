"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, useMotionValue, useSpring } from "framer-motion";

type Experience = {
  company: string;
  role: string;
  period: string;
  location: string;
  bullets: string[];
};

type Project = {
  name: string;
  type?: string;
  stack: string[];
  description: string;
  url?: string;
};

type ProjectFilter = "All" | "Shopify" | "WordPress";

const experiences: Experience[] = [
  {
    company: "Brandent (Marketing Agency)",
    role: "Web Developer",
    period: "Feb 2024 – Present",
    location: "Delhi, India",
    bullets: [
      "Developed industry-level Shopify storefronts, custom web apps and dynamic websites with best-practice CRO and performance optimizations.",
      "Guided the team as a senior developer, helping raise average conversion rates to around 89% from under 24%.",
      "Managed 47+ client websites end-to-end, providing continuous support and resolving issues hand-in-hand with customers.",
      "Integrated custom payment gateways and checkout flows to create smoother experiences and contribute to ~30% higher sales after integration.",
      "Built custom software solutions and theme components to replace paid apps, saving money and avoiding performance degradation.",
    ],
  },
  {
    company: "Primite Marketing Solutions",
    role: "Web Developer",
    period: "Oct 2023 – Feb 2024",
    location: "Gurugram, Haryana",
    bullets: [
      "Delivered multiple company portfolio sites and landing-page funnels using CMS platforms and custom code tailored to each client.",
      "Implemented strong UI/UX practices and performance optimizations so sites could rank and convert better.",
      "Developed and managed 10+ projects including e‑commerce solutions, landing pages and company sites.",
      "Guided and trained clients on basic site and store management once projects were handed over.",
      "Moodboarded, wireframed and designed interfaces in collaboration with designers and brand managers to match brand guidelines.",
    ],
  },
  {
    company: "Scientificatt (Marketing Agency)",
    role: "Web Developer",
    period: "Jun 2022 – Sep 2023",
    location: "Delhi, India",
    bullets: [
      "Designed and developed custom web applications and experiences tailored to client workflows and requirements.",
      "Ran client consultation sessions to gather requirements, provide technical guidance and recommend best practices.",
      "Translated business needs into technical solutions that enhanced workflows and delivered measurable value.",
    ],
  },
];

const projects: Project[] = [
  {
    name: "Peach Flores",
    type: "Shopify storefront",
    url: "https://peachflores.com",
    stack: ["Shopify", "Liquid"],
    description:
      "Custom storefront for a women’s footwear brand with UX-first layout, CRO implementations and a smooth custom checkout integration.",
  },
  {
    name: "Cao Jewellery",
    type: "Shopify storefront",
    url: "https://caojewellery.com",
    stack: ["Shopify", "Liquid"],
    description:
      "High-end jewellery storefront built with best-in-class UX and CRO patterns, paired with custom checkout flows for higher AOV.",
  },
  {
    name: "Sport Sun",
    type: "Shopify storefront",
    url: "https://sportsun.in",
    stack: ["Shopify", "Liquid"],
    description:
      "Revamped storefront for a leading Indian sports brand established in 1988, with modern UI and CRO enhancements improving conversions by 20–25%.",
  },
  {
    name: "Mccoy Shoes",
    type: "Shopify storefront",
    url: "https://mccoyshoes.com",
    stack: ["Shopify", "Liquid"],
    description:
      "E‑commerce experience for a men’s footwear startup, focused on clean navigation, product discovery and conversion-driven checkout.",
  },
  {
    name: "Shiv Naresh",
    type: "Shopify storefront",
    url: "https://shivnaresh.in",
    stack: ["Shopify", "Liquid"],
    description:
      "Custom storefront for an athletic sportswear brand, with CRO-focused UX, tailored checkout and a custom store-locator experience.",
  },
  {
    name: "Abros Shoes",
    type: "Shopify storefront",
    url: "https://abrosshoes.com",
    stack: ["Shopify", "Liquid"],
    description:
      "Performance-optimized storefront for a reputed sports footwear brand, featuring custom checkout integrations and a store locator.",
  },
  {
    name: "Toni & Guy",
    type: "Company website",
    url: "https://toniandguyindia.com",
    stack: ["WordPress", "HTML", "CSS", "JavaScript", "PHP"],
    description:
      "Corporate site for a 65+ year-old salon franchise with CMS integration and custom lead-generation flows for academy enrollment.",
  },
  {
    name: "Toni & Guy Academy",
    type: "Booking website",
    url: "https://toniandguyindia.com",
    stack: ["WordPress", "HTML", "CSS", "JavaScript", "PHP"],
    description:
      "Appointment and query-focused experience for academy branches, wired into WordPress with custom booking and contact workflows.",
  },
  {
    name: "Gargee Designer",
    type: "Shopify storefront",
    url: "https://gargee.com",
    stack: ["Shopify", "Liquid"],
    description:
      "Luxury menswear storefront for a legacy designer brand, with bespoke theme snippets, CRO tweaks and custom checkout integrations.",
  },
  {
    name: "Fit and Fierce",
    type: "Shopify storefront",
    url: "https://fitandfierce.in",
    stack: ["Shopify", "Liquid"],
    description:
      "Multi-brand e‑commerce site for imported gym equipment, designed for clarity, trust and frictionless purchase journeys.",
  },
  {
    name: "MothVerse",
    type: "Shopify storefront",
    url: "https://mothverse.in",
    stack: ["Shopify", "Liquid"],
    description:
      "Bold, luxury streetwear storefront with a clean, editorial layout and CRO-focused product and cart flows.",
  },
  {
    name: "ID AND U",
    type: "Shopify storefront",
    url: "https://idandu.com",
    stack: ["Shopify", "Liquid"],
    description:
      "Custom storefront for a women’s footwear brand, balancing minimal design with CRO best practices and custom checkout.",
  },
  {
    name: "Bharat Solve",
    type: "Company website",
    url: "https://bharatsolve.com",
    stack: ["WordPress", "HTML", "CSS", "JavaScript", "PHP"],
    description:
      "Website for an online dispute-resolution company, including structured case filing flows and coordination tools backed by a CMS.",
  },
];

const languages = ["HTML5", "CSS", "JavaScript", "Liquid"];

const tools = ["AWS", "Postman", "Git", "CLI", "ChatGPT", "Figma"];

const frameworks = [
  "React",
  "Next.js",
  "Hydrogen",
  "Tailwind CSS",
  "Bootstrap",
  "PostgreSQL",
];

const fadeUp: any = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: 0.15 * i,
      duration: 0.6,
    },
  }),
};

function ArtisticCursor() {
  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);

  const springX = useSpring(cursorX, { stiffness: 300, damping: 40 });
  const springY = useSpring(cursorY, { stiffness: 300, damping: 40 });

  const trailX = useSpring(cursorX, { stiffness: 120, damping: 18 });
  const trailY = useSpring(cursorY, { stiffness: 120, damping: 18 });

  useEffect(() => {
    if (typeof window === "undefined") return;
    const isCoarse = window.matchMedia("(pointer: coarse)").matches;
    if (isCoarse) return;

    const move = (event: MouseEvent) => {
      cursorX.set(event.clientX);
      cursorY.set(event.clientY);
    };

    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, [cursorX, cursorY]);

  return (
    <>
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-40 hidden h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-400 md:block"
        style={{ x: springX, y: springY }}
      />
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-40 hidden h-10 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full border border-emerald-400/60 md:block"
        style={{ x: trailX, y: trailY }}
      />
    </>
  );
}

export default function Home() {
  const [projectFilter, setProjectFilter] = useState<ProjectFilter>("All");

  const filteredProjects = projects.filter((project) => {
    if (projectFilter === "All") return true;
    if (projectFilter === "Shopify") return project.stack.includes("Shopify");
    if (projectFilter === "WordPress")
      return project.stack.includes("WordPress");
    return true;
  });

  const brandNames = Array.from(new Set(projects.map((p) => p.name)));

  return (
    <div className="relative min-h-screen overflow-hidden bg-linear-to-b from-zinc-950 via-black to-zinc-900 text-zinc-50">
      <ArtisticCursor />
      {/* Top navigation */}
      <header className="sticky top-0 z-30 border-b border-zinc-900/70 bg-black/60 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-center px-6 py-3 md:px-10 lg:px-16">
          <nav className="flex items-center gap-4 rounded-full border border-zinc-800/80 bg-zinc-950/70 px-4 py-1.5 text-xs font-medium text-zinc-300 shadow-[0_18px_45px_rgba(0,0,0,0.65)] backdrop-blur-xl md:gap-6">
            {[
              { href: "#education", label: "Education" },
              { href: "#experience", label: "Experience" },
              { href: "#projects", label: "Projects" },
              { href: "#skills", label: "Skills" },
              { href: "#contact", label: "Contact" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group relative inline-flex items-center gap-1 px-1.5 py-0.5 hover:text-emerald-300"
              >
                <span>{item.label}</span>
                <span className="absolute -bottom-1 left-2 h-px w-0 bg-linear-to-r from-emerald-400 to-sky-400 transition-all group-hover:w-[calc(100%-1rem)]" />
              </Link>
            ))}
          </nav>
        </div>
      </header>

      {/* Orbital background */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <motion.div
          className="absolute -top-40 left-10 h-80 w-80 rounded-full bg-linear-to-br from-emerald-400/50 via-sky-500/40 to-purple-500/40 blur-3xl"
          animate={{
            x: [0, 20, -10, 0],
            y: [0, -10, 10, 0],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute -bottom-40 right-0 h-96 w-96 rounded-full bg-linear-to-tr from-amber-400/30 via-pink-500/30 to-purple-500/30 blur-3xl"
          animate={{
            x: [0, -30, 10, 0],
            y: [0, 10, -10, 0],
          }}
          transition={{
            duration: 22,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.12),transparent_55%),radial-gradient(circle_at_bottom,rgba(59,130,246,0.18),transparent_55%)]" />
      </div>

      <main
        id="top"
        className="relative mx-auto flex min-h-screen max-w-6xl flex-col gap-20 px-6 py-10 md:px-10 lg:px-16 lg:py-16"
      >
        {/* Hero */}
        <section className="grid gap-10 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] md:items-center">
          <div className="space-y-8">
            <motion.p
              className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1 text-xs font-medium uppercase tracking-[0.2em] text-emerald-300"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              Available for Shopify & web projects
            </motion.p>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0}
              className="space-y-4"
            >
              <h1 className="text-balance text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                Madhur Gautam
              </h1>
              <p className="text-balance text-lg text-zinc-300 sm:text-xl">
                Shopify Developer & Web Engineer building{" "}
                <span className="font-semibold text-emerald-300">
                  high‑converting storefronts and brand sites
                </span>{" "}
                for fashion, fitness and D2C brands.
              </p>
            </motion.div>

            <motion.div
              className="flex flex-wrap items-center gap-4"
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={1}
            >
              <Link
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-full bg-emerald-500 px-6 py-2.5 text-sm font-medium text-emerald-950 shadow-lg shadow-emerald-500/40 transition hover:-translate-y-0.5 hover:bg-emerald-400"
              >
                View projects
                <span className="transition-transform group-hover:translate-y-0.5 group-hover:translate-x-0.5">
                  ↓
                </span>
              </Link>
              <Link
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-zinc-700/80 bg-zinc-900/40 px-5 py-2.5 text-sm font-medium text-zinc-200 shadow-[0_0_0_1px_rgba(24,24,27,0.8)] transition hover:border-emerald-500/60 hover:text-emerald-200"
              >
                Contact
              </Link>
            </motion.div>

            <motion.div
              className="flex flex-wrap gap-3 text-xs text-zinc-300"
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={2}
            >
              <Chip label="Shopify + Liquid" />
              <Chip label="E‑commerce UX & CRO" />
              <Chip label="Landing page funnels" />
              <Chip label="Hydrogen / React" />
              <Chip label="Design systems with Figma" />
            </motion.div>
          </div>

          <motion.div
            className="relative rounded-3xl border border-zinc-800/80 bg-zinc-900/60 p-5 shadow-[0_18px_60px_rgba(0,0,0,0.75)] backdrop-blur-xl"
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="mb-4 flex items-center justify-between text-xs text-zinc-400">
              <span className="inline-flex items-center gap-2">
                <span className="flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
                Live impact
              </span>
              <span>Since 2022</span>
            </div>
            <dl className="grid grid-cols-2 gap-4 text-sm">
              <Stat label="Client websites managed" value="47+" />
              <Stat label="Average conversion lift" value="↑ 89%" />
              <Stat label="Sales uplift from checkouts" value="↑ 30%" />
              <Stat label="Agencies partnered with" value="3" />
              <Stat label="E‑commerce brands shipped" value="13+" />
              <Stat label="Years building for the web" value="3+" />
            </dl>
          </motion.div>
        </section>

        {/* Education */}
        <Section
          id="education"
          title="Education"
          eyebrow="Academic background"
        >
          <motion.div
            className="rounded-2xl border border-zinc-800/80 bg-zinc-900/60 p-5 shadow-[0_18px_60px_rgba(0,0,0,0.7)] md:p-6"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-10%" }}
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <p className="text-sm font-semibold text-zinc-50 md:text-base">
                  Swami Vivek Anand University
                </p>
                <p className="text-xs text-zinc-400 md:text-sm">
                  Bachelor of Computer Applications · Minor Artificial
                  Intelligence
                </p>
              </div>
            </div>
            <p className="mt-3 text-xs text-zinc-300 md:text-sm">
              Courses: Software Engineering Practice, Applied Machine Learning,
              Operating Systems, Computer Architecture, Algorithms and Data
              Structures, Intro. to Software Development.
            </p>
          </motion.div>
        </Section>

        {/* Experience */}
        <Section
          id="experience"
          title="Work experience"
          eyebrow="Agency-side Shopify focus"
        >
          <div className="space-y-6">
            {experiences.map((exp, idx) => (
              <motion.article
                key={exp.company + exp.period}
                className="group rounded-2xl border border-zinc-800/80 bg-zinc-900/60 p-5 shadow-[0_18px_60px_rgba(0,0,0,0.7)] transition hover:border-emerald-500/60 hover:shadow-emerald-500/20 md:p-6"
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-10%" }}
                custom={idx}
              >
                <header className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-semibold text-zinc-50 md:text-base">
                      {exp.role}
                    </h3>
                    <p className="text-xs text-zinc-400 md:text-sm">
                      {exp.company} · {exp.location}
                    </p>
                  </div>
                  <p className="text-xs text-zinc-400 md:text-sm">
                    {exp.period}
                  </p>
                </header>
                <ul className="mt-4 space-y-2 text-xs text-zinc-300 md:text-sm">
                  {exp.bullets.map((b) => (
                    <li
                      key={b}
                      className="flex gap-2 leading-relaxed group-hover:text-zinc-100"
                    >
                      <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400/80" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </div>
        </Section>

        {/* Brands */}
        <Section
          id="brands"
          title="Brands I’ve shipped for"
          eyebrow="From footwear to fitness"
        >
          <motion.div
            className="relative overflow-hidden rounded-2xl border border-zinc-800/80 bg-zinc-900/60 p-4 shadow-[0_18px_60px_rgba(0,0,0,0.7)]"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-10%" }}
          >
            <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-linear-to-r from-zinc-900 to-transparent" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-linear-to-l from-zinc-900 to-transparent" />
            <motion.div
              className="flex gap-10 whitespace-nowrap"
              animate={{ x: ["0%", "-50%"] }}
              transition={{
                duration: 28,
                repeat: Infinity,
                ease: "linear",
              }}
            >
              {[...brandNames, ...brandNames].map((name, idx) => (
                <span
                  key={name + idx}
                  className="text-xs font-medium uppercase tracking-[0.24em] text-zinc-300"
                >
                  {name}
                </span>
              ))}
            </motion.div>
          </motion.div>
        </Section>

        {/* Projects */}
        <Section
          id="projects"
          title="Client storefronts & sites"
          eyebrow="Shipped to production"
        >
          <div className="mb-4 flex flex-wrap gap-2 text-xs">
            {(["All", "Shopify", "WordPress"] as ProjectFilter[]).map(
              (filter) => (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setProjectFilter(filter)}
                  className={`rounded-full border px-3 py-1 transition ${
                    projectFilter === filter
                      ? "border-emerald-400 bg-emerald-500/20 text-emerald-200"
                      : "border-zinc-700/80 bg-zinc-900/60 text-zinc-300 hover:border-emerald-400/60 hover:text-emerald-200"
                  }`}
                >
                  {filter === "All" ? "All projects" : filter}
                </button>
              )
            )}
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {filteredProjects.map((project, idx) => (
              <motion.article
                key={project.name}
                className="group relative overflow-hidden rounded-2xl border border-zinc-800/80 bg-zinc-900/60 p-5 shadow-[0_18px_60px_rgba(0,0,0,0.7)] backdrop-blur-xl transition hover:-translate-y-1 hover:border-emerald-500/60 hover:shadow-emerald-500/25"
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-10%" }}
                custom={idx}
                whileHover={{ rotateX: 1.5, rotateY: -1.5 }}
              >
                <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <div className="absolute -inset-32 bg-[radial-gradient(circle_at_top,rgba(16,185,129,0.28),transparent_55%)]" />
                </div>
                <div className="relative space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-semibold text-zinc-50 md:text-base">
                      {project.name}
                    </h3>
                    {project.type && (
                      <span className="rounded-full bg-zinc-800/80 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-zinc-300">
                        {project.type}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-zinc-300 md:text-sm">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full bg-zinc-800/80 px-2 py-1 text-[11px] text-zinc-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="pt-3 text-xs text-zinc-400">
                    {project.url ? (
                      <p>
                        Live at{" "}
                        <a
                          href={project.url}
                          target="_blank"
                          rel="noreferrer"
                          className="font-medium text-emerald-300 underline-offset-4 hover:underline"
                        >
                          {project.url.replace(/^https?:\/\//, "")}
                        </a>
                        .
                      </p>
                    ) : (
                      <p>
                        More work on{" "}
                        <a
                          href="https://github.com/madhur89"
                          target="_blank"
                          rel="noreferrer"
                          className="font-medium text-emerald-300 underline-offset-4 hover:underline"
                        >
                          GitHub
                        </a>
                        .
                      </p>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </Section>

        {/* Skills */}
        <Section
          id="skills"
          title="Technical skills"
          eyebrow="How I build"
        >
          <div className="grid gap-6 md:grid-cols-3">
            <SkillGroup title="Languages" items={languages} />
            <SkillGroup title="Developer tools" items={tools} />
            <SkillGroup title="Libraries & frameworks" items={frameworks} />
          </div>
        </Section>

        {/* Contact */}
        <Section
          id="contact"
          title="Let’s build what’s next"
          eyebrow="Contact"
        >
          <motion.div
            className="grid gap-6 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] md:items-center"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-10%" }}
          >
            <div className="space-y-3 text-sm text-zinc-300 md:text-base">
              <p>
                Whether it&apos;s a high‑converting Shopify storefront, a
                company site, or a launch funnel, I&apos;d love to collaborate.
              </p>
              <p>
                I care deeply about performance, UX and brand consistency so
                your site not only looks great but also converts.
              </p>
            </div>
            <div className="space-y-3 rounded-2xl border border-zinc-800/80 bg-zinc-900/60 p-5 text-sm text-zinc-200 shadow-[0_18px_60px_rgba(0,0,0,0.75)]">
              <ContactRow label="Email" value="madhurgautam21@gmail.com" />
              <ContactRow label="Phone" value="+91 9821270184" />
              <ContactLink
                label="LinkedIn"
                href="https://linkedin.com/in/madhur-gautam-4751101ab"
              />
              <ContactLink
                label="GitHub"
                href="https://github.com/madhur89"
              />
              <ContactLink
                label="Previous portfolio"
                href="https://symphonious-rolypoly-8328d2.netlify.app"
              />
            </div>
          </motion.div>
        </Section>

        <footer className="pb-4 text-xs text-zinc-500 md:pb-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-zinc-800/80 pt-4">
            <p>© {new Date().getFullYear()} Madhur Gautam.</p>
            <p className="text-[11px]">
              Crafted with Next.js, Tailwind CSS & Framer Motion.
            </p>
          </div>
        </footer>
      </main>
    </div>
  );
}

function Section({
  id,
  title,
  eyebrow,
  children,
}: {
  id?: string;
  title: string;
  eyebrow?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="space-y-5">
      <header className="space-y-1">
        {eyebrow && (
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-emerald-300">
            {eyebrow}
          </p>
        )}
        <h2 className="text-xl font-semibold text-zinc-50 sm:text-2xl">
          {title}
        </h2>
      </header>
      {children}
    </section>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="space-y-1 rounded-xl bg-zinc-900/70 p-3 ring-1 ring-zinc-800/80">
      <p className="text-xs text-zinc-400">{label}</p>
      <p className="text-lg font-semibold text-zinc-50">{value}</p>
    </div>
  );
}

function Chip({ label }: { label: string }) {
  return (
    <span className="rounded-full border border-zinc-700/80 bg-zinc-900/60 px-3 py-1 text-[11px] font-medium text-zinc-200">
      {label}
    </span>
  );
}

function SkillGroup({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="space-y-3 rounded-2xl border border-zinc-800/80 bg-zinc-900/60 p-4 shadow-[0_18px_60px_rgba(0,0,0,0.6)] md:p-5">
      <h3 className="text-sm font-semibold text-zinc-50">{title}</h3>
      <div className="flex flex-wrap gap-1.5">
        {items.map((item) => (
          <span
            key={item}
            className="rounded-full bg-zinc-800/80 px-2.5 py-1 text-[11px] text-zinc-200"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

function ContactRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-0.5">
      <p className="text-[11px] uppercase tracking-[0.2em] text-zinc-400">
        {label}
      </p>
      <p className="font-medium text-zinc-50">{value}</p>
    </div>
  );
}

function ContactLink({ label, href }: { label: string; href: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="group flex flex-col gap-0.5"
    >
      <p className="text-[11px] uppercase tracking-[0.2em] text-zinc-400">
        {label}
      </p>
      <span className="inline-flex items-center gap-1.5 font-medium text-emerald-300">
        <span>{href.replace(/^https?:\/\//, "")}</span>
        <span className="text-xs transition-transform group-hover:translate-x-0.5">
          ↗
        </span>
      </span>
    </a>
  );
}
