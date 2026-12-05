"use client";

import { useState, useMemo } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { ResourceCard } from "@/components/ResourceCard";
import { Button } from "@/components/Button";
import { getAllResources, searchResources } from "@/lib/resources";
import { RESOURCE_TYPES, RESOURCE_TYPE_LABELS } from "@/types/resource";
import type { Resource, ResourceType } from "@/types/resource";

type SortOption = "latest" | "name" | "recent-update";

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: "recent-update", label: "最近更新" },
  { value: "latest", label: "最新发布" },
  { value: "name", label: "名称 A–Z" },
];

export default function ExploreClient() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const initialType = (searchParams.get("type") as ResourceType) || null;

  const [query, setQuery] = useState("");
  const [activeType, setActiveType] = useState<ResourceType | null>(initialType);
  const [sort, setSort] = useState<SortOption>("recent-update");

  const allResources = useMemo(() => getAllResources(), []);

  const filtered = useMemo(() => {
    let list: Resource[] = allResources;

    if (query.trim()) {
      list = searchResources(query);
    }

    if (activeType) {
      list = list.filter((r) => r.type === activeType);
    }

    switch (sort) {
      case "name":
        list = [...list].sort((a, b) => a.name.localeCompare(b.name, "zh-CN"));
        break;
      case "latest":
        list = [...list].sort(
          (a, b) => new Date(b.releaseDate).getTime() - new Date(a.releaseDate).getTime()
        );
        break;
      case "recent-update":
      default:
        list = [...list].sort(
          (a, b) => new Date(b.lastUpdated).getTime() - new Date(a.lastUpdated).getTime()
        );
    }

    return list;
  }, [allResources, query, activeType, sort]);

  const handleTypeChange = (type: ResourceType | null) => {
    setActiveType(type);
    if (type) {
      router.push(`/explore?type=${type}`, { scroll: false });
    } else {
      router.push("/explore", { scroll: false });
    }
  };

  const clearFilters = () => {
    setQuery("");
    setActiveType(null);
    router.push("/explore", { scroll: false });
  };

  return (
    <div className="container-az pt-12 pb-24">
      {/* 页头 */}
      <div className="mb-12">
        <div className="flex items-center gap-3 mb-4">
          <span className="w-8 h-px bg-text-quaternary" />
          <span className="text-xs font-medium uppercase tracking-[0.2em] text-text-tertiary">
            探索
          </span>
        </div>
        <h1 className="text-3xl md:text-5xl font-semibold tracking-tight text-text-primary">
          全部资源
        </h1>
        <p className="mt-3 text-base text-text-secondary max-w-lg">
          浏览完整的 AI 技能、插件、工作流和实验合集。
        </p>
      </div>

      {/* 搜索 + 排序 */}
      <div className="flex flex-col md:flex-row gap-4 md:items-center md:justify-between mb-8 pb-6 border-b border-border-light">
        {/* 搜索框 */}
        <div className="relative flex-1 max-w-md">
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="absolute left-4 top-1/2 -translate-y-1/2 text-text-quaternary pointer-events-none"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.35-4.35" />
          </svg>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="搜索资源、标签、类型…"
            className="w-full h-11 pl-11 pr-4 text-sm bg-bg-secondary border border-border-light rounded-[var(--radius-md)] placeholder:text-text-quaternary focus:outline-none focus:border-border-strong focus:bg-bg-primary transition-colors"
          />
        </div>

        {/* 排序 */}
        <div className="flex items-center gap-2">
          <span className="text-xs text-text-tertiary uppercase tracking-wider">
            排序
          </span>
          <div className="flex items-center gap-1 p-1 bg-bg-secondary rounded-[var(--radius-md)] border border-border-light">
            {SORT_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                onClick={() => setSort(opt.value)}
                className={`h-8 px-3 text-xs rounded-md transition-colors ${
                  sort === opt.value
                    ? "bg-bg-primary text-text-primary shadow-sm"
                    : "text-text-secondary hover:text-text-primary"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 类型筛选 chips */}
      <div className="flex flex-wrap gap-2 mb-10">
        <button
          onClick={() => handleTypeChange(null)}
          className={`h-8 px-4 text-xs font-medium rounded-full border transition-all ${
            activeType === null
              ? "bg-text-primary text-bg-primary border-text-primary"
              : "bg-bg-primary text-text-secondary border-border-light hover:border-border-strong hover:text-text-primary"
          }`}
        >
          全部 · {allResources.length}
        </button>
        {RESOURCE_TYPES.map((type) => {
          const count = allResources.filter((r) => r.type === type).length;
          return (
            <button
              key={type}
              onClick={() => handleTypeChange(type)}
              className={`h-8 px-4 text-xs font-medium rounded-full border transition-all ${
                activeType === type
                  ? "bg-text-primary text-bg-primary border-text-primary"
                  : "bg-bg-primary text-text-secondary border-border-light hover:border-border-strong hover:text-text-primary"
              }`}
            >
              {RESOURCE_TYPE_LABELS[type]} · {count}
            </button>
          );
        })}
      </div>

      {/* 结果数 */}
      <div className="flex items-center justify-between mb-6">
        <p className="text-xs text-text-tertiary">
          共找到 <span className="text-text-secondary font-medium">{filtered.length}</span> 个资源
          {activeType && (
            <span>
              {" "}
              中的 <span className="text-text-secondary">{RESOURCE_TYPE_LABELS[activeType]}</span>
            </span>
          )}
          {query && (
            <span>
              {" "}
              匹配 <span className="text-text-secondary">&ldquo;{query}&rdquo;</span>
            </span>
          )}
        </p>
      </div>

      {/* 卡片网格 */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((resource, i) => (
            <ResourceCard key={resource.id} resource={resource} index={i} />
          ))}
        </div>
      ) : (
        /* 空状态 */
        <div className="text-center py-24 border border-dashed border-border-light rounded-[var(--radius-lg)]">
          <div className="inline-flex w-14 h-14 items-center justify-center rounded-full bg-bg-secondary mb-5">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              className="text-text-quaternary"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
          </div>
          <h3 className="text-lg font-medium text-text-primary mb-2">
            没有找到相关资源
          </h3>
          <p className="text-sm text-text-secondary mb-6 max-w-sm mx-auto">
            抱歉，我们没能找到符合条件的内容。试着调整筛选条件或换个关键词试试。
          </p>
          <Button onClick={clearFilters} variant="secondary">
            清除全部筛选
          </Button>
        </div>
      )}
    </div>
  );
}
