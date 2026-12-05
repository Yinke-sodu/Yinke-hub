import Link from "next/link";
import type { Resource } from "@/types/resource";

interface ResourceCardProps {
  resource: Resource;
  index?: number;
}

export function ResourceCard({ resource, index = 0 }: ResourceCardProps) {
  return (
    <Link
      href={`/explore/${resource.slug}`}
      className="group block bg-white border border-[#E8E8EE] rounded-[16px] overflow-hidden transition-all duration-300 hover:shadow-[0_8px_30px_rgb(0,0,0,0.06)] animate-fade-in-up"
      style={{ animationDelay: `${index * 60}ms` }}
    >
      {/* 封面 */}
      <div className="relative aspect-[16/10] bg-bg-secondary overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={resource.cover}
          alt={resource.name}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        {/* 类型标签 */}
        <div className="absolute top-3 left-3">
          <span className="inline-flex items-center px-2.5 py-1 text-[11px] font-medium bg-bg-primary/90 backdrop-blur-sm text-text-secondary rounded-md border border-border-light">
            {resource.typeLabel}
          </span>
        </div>
      </div>

      {/* 内容 */}
      <div className="p-5">
        <div className="flex items-start justify-between gap-3 mb-2">
          <h3 className="font-semibold text-text-primary text-[15px] leading-snug tracking-tight group-hover:text-accent transition-colors">
            {resource.name}
          </h3>
          <span className="text-[11px] font-mono text-text-quaternary shrink-0 pt-0.5">
            v{resource.version}
          </span>
        </div>

        <p className="text-sm text-text-secondary leading-relaxed line-clamp-2 mb-4">
          {resource.summary}
        </p>

        <div className="flex items-center justify-between text-[11px] text-text-quaternary">
          <span className="inline-flex items-center gap-1.5">
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
              <path d="M12 6v6l4 2" />
            </svg>
            {formatDate(resource.lastUpdated)}
          </span>
          <span className="inline-flex items-center gap-0.5 text-text-secondary group-hover:text-accent transition-colors font-medium">
            查看详情
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="transition-transform group-hover:translate-x-0.5">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </span>
        </div>
      </div>
    </Link>
  );
}

function formatDate(dateStr: string): string {
  const d = new Date(dateStr);
  return `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, "0")}.${String(d.getDate()).padStart(2, "0")}`;
}
