export type ResourceType =
  | "skill"
  | "plugin"
  | "workflow"
  | "tool"
  | "project"
  | "experiment";

export interface ResourceFeature {
  title: string;
  description: string;
}

export interface ChangelogEntry {
  version: string;
  date: string;
  changes: string[];
}

export interface Resource {
  id: string;
  slug: string;
  name: string;
  type: ResourceType;
  typeLabel: string;
  version: string;
  summary: string;
  description: string;
  cover: string;
  tags: string[];
  featured: boolean;
  releaseDate: string;
  lastUpdated: string;
  githubUrl?: string;
  downloadUrl?: string;
  demoUrl?: string;
  features: ResourceFeature[];
  screenshots: string[];
  installGuide?: string;
  usageGuide?: string;
  changelog: ChangelogEntry[];
}

export const RESOURCE_TYPE_LABELS: Record<ResourceType, string> = {
  skill: "AI 技能",
  plugin: "AI 插件",
  workflow: "工作流",
  tool: "设计工具",
  project: "AI 项目",
  experiment: "实验",
};

export const RESOURCE_TYPES: ResourceType[] = [
  "skill",
  "plugin",
  "workflow",
  "tool",
  "project",
  "experiment",
];
