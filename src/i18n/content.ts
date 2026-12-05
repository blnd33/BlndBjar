import { about, agency, profile, projects, skills, timeline, type Project } from "@/data/site";
import { aboutAr, agencyAr, profileAr, projectsAr, skillGroupsAr, timelineAr } from "@/data/site.ar";
import type { Lang } from "./config";

/** English content with the Arabic text laid over it. Links, images and stacks stay shared. */
const ar = {
  profile: { ...profile, ...profileAr },
  about: {
    ...about,
    paragraphs: aboutAr.paragraphs,
    stats: about.stats.map((s, i) => ({ ...s, label: aboutAr.statLabels[i] ?? s.label })),
    education: aboutAr.education,
  },
  agency: {
    ...agency,
    name: agencyAr.name,
    role: agencyAr.role,
    description: agencyAr.description,
    services: agency.services.map((s, i) => ({ ...s, ...agencyAr.services[i] })),
  },
  skills: { ...skills, groups: skills.groups.map((g, i) => ({ ...g, title: skillGroupsAr[i] ?? g.title })) },
  timeline: timeline.map((t, i) => ({ ...t, ...timelineAr[i] })),
  projects: projects.map((p): Project => ({ ...p, ...projectsAr[p.slug] })),
};

const en = { profile, about, agency, skills, timeline, projects };

export type Content = typeof en;

const contents: Record<Lang, Content> = { en, ar };

export const getContent = (lang: Lang) => contents[lang];

export function getLocalizedProject(lang: Lang, slug: string) {
  return contents[lang].projects.find((p) => p.slug === slug);
}
