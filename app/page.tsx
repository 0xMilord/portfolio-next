"use client";

import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number = 1) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.08,
      duration: 0.7,
      ease: [0.23, 1, 0.32, 1],
    },
  }),
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const projects = [
  {
    title: "Bluewave Analytics",
    description:
      "A data storytelling platform that surfaces key trends through animated insight cards.",
  },
  {
    title: "NotionFlow Templates",
    description:
      "A curated set of productivity templates blending minimal design with powerful automation.",
  },
  {
    title: "Pulse Portfolio",
    description:
      "A self-updating portfolio that syncs with GitHub to highlight your latest work in real-time.",
  },
];

const experiences = [
  {
    role: "Senior Product Designer",
    company: "Lumen Studio",
    time: "2022 — Present",
    summary: "Leading cross-functional teams to ship polished digital experiences.",
  },
  {
    role: "Design Engineer",
    company: "Northwind Labs",
    time: "2019 — 2022",
    summary: "Bridged design and development to create interactive design systems.",
  },
  {
    role: "Freelance Creator",
    company: "Independent",
    time: "2016 — 2019",
    summary: "Helped startups craft their visual identities and early MVPs.",
  },
];

export default function Home() {
  return (
    <main>
      <motion.section
        className="glass-panel"
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        <motion.span className="tagline" variants={fadeUp} initial="hidden" animate="visible">
          Portfolio 2024
        </motion.span>
        <motion.h1 variants={fadeUp} initial="hidden" animate="visible" custom={1}>
          Designing calm, focused experiences for ambitious teams.
        </motion.h1>
        <motion.p variants={fadeUp} initial="hidden" animate="visible" custom={2}>
          I combine systems thinking with motion design to transform complex products into
          delightful journeys. Currently shaping the future of workspaces at Lumen Studio.
        </motion.p>
        <motion.div
          className="badge"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={3}
        >
          Available for select collaborations
        </motion.div>
      </motion.section>

      <motion.section variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }}>
        <motion.h2 variants={fadeUp}>Experience</motion.h2>
        <motion.div className="timeline" variants={staggerContainer}>
          {experiences.map((experience, index) => (
            <motion.article className="timeline-item" key={experience.role} variants={fadeUp} custom={index + 1}>
              <h3 style={{ fontSize: "1.15rem", fontWeight: 600 }}>{experience.role}</h3>
              <p style={{ color: "var(--color-foreground)", fontWeight: 500, marginBottom: "0.35rem" }}>
                {experience.company} · {experience.time}
              </p>
              <p>{experience.summary}</p>
            </motion.article>
          ))}
        </motion.div>
      </motion.section>

      <motion.section variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }}>
        <motion.h2 variants={fadeUp}>Selected Projects</motion.h2>
        <motion.div className="grid grid--two" variants={staggerContainer}>
          {projects.map((project, index) => (
            <motion.article className="project-card" key={project.title} variants={fadeUp} custom={index + 1}>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
            </motion.article>
          ))}
        </motion.div>
      </motion.section>

      <motion.section
        className="glass-panel"
        initial={{ opacity: 0, scale: 0.96, y: 40 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        viewport={{ once: true, margin: "-80px" }}
      >
        <motion.h2 variants={fadeUp} initial="hidden" whileInView="visible">
          Let&apos;s collaborate
        </motion.h2>
        <motion.p variants={fadeUp} initial="hidden" whileInView="visible" custom={1}>
          Share a challenge, ask a question, or say hello. I&apos;m always eager to explore ideas that
          balance clarity, purpose, and a hint of magic.
        </motion.p>
        <motion.a
          href="mailto:hello@minimalblue.design"
          className="button"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          custom={2}
        >
          Start a conversation
        </motion.a>
      </motion.section>

      <footer>© {new Date().getFullYear()} Minimal Blue Portfolio. Crafted with calm energy.</footer>
    </main>
  );
}
