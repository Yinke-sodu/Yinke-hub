import resourcesData from "@/data/resources.json";
import type { Resource, ResourceType } from "@/types/resource";

const resources = resourcesData.resources as Resource[];

export function getAllResources(): Resource[] {
  return [...resources].sort(
    (a, b) => new Date(b.lastUpdated).getTime() - new Date(a.lastUpdated).getTime()
  );
}

export function getFeaturedResources(limit = 6): Resource[] {
  return resources.filter((r) => r.featured).slice(0, limit);
}

export function getResourceBySlug(slug: string): Resource | undefined {
  return resources.find((r) => r.slug === slug);
}

export function getResourcesByType(type: ResourceType): Resource[] {
  return resources.filter((r) => r.type === type);
}

export function getLatestResources(limit = 6): Resource[] {
  return [...resources]
    .sort(
      (a, b) => new Date(b.releaseDate).getTime() - new Date(a.releaseDate).getTime()
    )
    .slice(0, limit);
}

export function searchResources(query: string): Resource[] {
  const q = query.toLowerCase().trim();
  if (!q) return getAllResources();
  return resources.filter(
    (r) =>
      r.name.toLowerCase().includes(q) ||
      r.summary.toLowerCase().includes(q) ||
      r.tags.some((t) => t.toLowerCase().includes(q)) ||
      r.typeLabel.toLowerCase().includes(q)
  );
}

export function getResourceStats() {
  return {
    total: resources.length,
    byType: resources.reduce<Record<ResourceType, number>>(
      (acc, r) => {
        acc[r.type] = (acc[r.type] || 0) + 1;
        return acc;
      },
      {} as Record<ResourceType, number>
    ),
  };
}
