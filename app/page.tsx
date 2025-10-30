"use client";

import { motion } from "framer-motion";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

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
    <>
      <Header />
      <main className="container max-w-6xl mx-auto px-4 py-8 md:py-12">
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="mb-12 md:mb-20"
      >
        <Card id="about" className="border-2">
          <CardContent className="p-6 md:p-8">
            <motion.span 
              className="text-xs uppercase tracking-wider text-muted-foreground mb-4 block"
              variants={fadeUp} 
              initial="hidden" 
              animate="visible"
            >
              Portfolio 2024
            </motion.span>
            <motion.h1 
              className="text-3xl md:text-5xl font-semibold mb-4"
              variants={fadeUp} 
              initial="hidden" 
              animate="visible" 
              custom={1}
            >
              Designing calm, focused experiences for ambitious teams.
            </motion.h1>
            <motion.p 
              className="text-muted-foreground text-lg mb-4"
              variants={fadeUp} 
              initial="hidden" 
              animate="visible" 
              custom={2}
            >
              I combine systems thinking with motion design to transform complex products into
              delightful journeys. Currently shaping the future of workspaces at Lumen Studio.
            </motion.p>
            <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={3}>
              <Badge variant="secondary" className="gap-2">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
                Available for select collaborations
              </Badge>
            </motion.div>
          </CardContent>
        </Card>
      </motion.div>

      <motion.section 
        id="experience"
        variants={staggerContainer} 
        initial="hidden" 
        whileInView="visible" 
        viewport={{ once: true, margin: "-100px" }}
        className="mb-12 md:mb-20"
      >
        <motion.h2 className="text-2xl md:text-4xl font-semibold mb-8" variants={fadeUp}>Experience</motion.h2>
        <motion.div className="relative pl-6 border-l-2 border-border" variants={staggerContainer}>
          {experiences.map((experience, index) => (
            <motion.article 
              className="relative pl-6 mb-8 last:mb-0" 
              key={experience.role} 
              variants={fadeUp} 
              custom={index + 1}
            >
              <div className="absolute -left-[9px] top-2 w-4 h-4 rounded-full border-2 border-background bg-primary shadow-sm"></div>
              <h3 className="text-lg font-semibold mb-1">{experience.role}</h3>
              <p className="font-medium mb-2">
                {experience.company} · {experience.time}
              </p>
              <p className="text-muted-foreground">{experience.summary}</p>
            </motion.article>
          ))}
        </motion.div>
      </motion.section>

      <motion.section 
        id="projects"
        variants={staggerContainer} 
        initial="hidden" 
        whileInView="visible" 
        viewport={{ once: true, margin: "-100px" }}
        className="mb-12 md:mb-20"
      >
        <motion.h2 className="text-2xl md:text-4xl font-semibold mb-8" variants={fadeUp}>Selected Projects</motion.h2>
        <motion.div className="grid grid-cols-1 md:grid-cols-2 gap-6" variants={staggerContainer}>
          {projects.map((project, index) => (
            <motion.div key={project.title} variants={fadeUp} custom={index + 1}>
              <Card className="group hover:shadow-md transition-all hover:-translate-y-1">
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                  <p className="text-muted-foreground">{project.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </motion.section>

      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 40 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        viewport={{ once: true, margin: "-80px" }}
      >
        <Card id="contact" className="border-2">
          <CardContent className="p-6 md:p-8">
            <motion.h2 className="text-2xl md:text-4xl font-semibold mb-4" variants={fadeUp} initial="hidden" whileInView="visible">
              Let&apos;s collaborate
            </motion.h2>
            <motion.p className="text-muted-foreground text-lg mb-6" variants={fadeUp} initial="hidden" whileInView="visible" custom={1}>
              Share a challenge, ask a question, or say hello. I&apos;m always eager to explore ideas that
              balance clarity, purpose, and a hint of magic.
            </motion.p>
            <motion.div variants={fadeUp} initial="hidden" whileInView="visible" custom={2}>
              <Button asChild size="lg" className="gap-2">
                <a href="mailto:hello@example.com">
                  Start a conversation
                </a>
              </Button>
            </motion.div>
          </CardContent>
        </Card>
      </motion.div>
      </main>
      <Footer />
    </>
  );
}
