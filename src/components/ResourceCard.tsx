import Link from "next/link";
import type { Resource } from "@/types/resource";

interface ResourceCardProps {
  resource: Resource;
  index?: number;
  /** 如果提供，卡片点击直接下载该文件（替代跳转详情页） */
  downloadUrl?: string;
  /** 下载按钮文字，默认"下载" */
  downloadLabel?: string;
}

export function ResourceCard({
  resource,
  index = 0,
  downloadUrl,
  downloadLabel = "下载",
}: ResourceCardProps) {
  const wrapperClass =
    "group block bg-white border border-[#E6E6E6] rounded-[16px] overflow-hidden transition-all duration-300 hover:shadow-[0_8px_30px_rgb(0,0,0,0.06)] animate-fade-in-up p-[10px]";
  const style = { animationDelay: `${index * 60}ms` };

  const labelEl = (
    <>
      {downloadUrl ? downloadLabel : "查看详情"}
      <svg
        width="12"
        height="12"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        className="transition-transform group-hover:translate-x-0.5"
      >
        {downloadUrl ? (
          <path d="M12 3v14m0 0l-5-5m5 5l5-5M5 21h14" />
        ) : (
          <path d="M5 12h14M12 5l7 7-7 7" />
        )}
      </svg>
    </>
  );

  if (downloadUrl) {
    return (
      <a
        href={downloadUrl}
        download
        className={wrapperClass}
        style={style}
      >
        <CardInner resource={resource} label={labelEl} />
      </a>
    );
  }

  return (
    <Link
      href={`/explore/${resource.slug}`}
      className={wrapperClass}
      style={style}
    >
      <CardInner resource={resource} label={labelEl} />
    </Link>
  );
}

function CardInner({
  resource,
  label,
}: {
  resource: Resource;
  label: React.ReactNode;
}) {
  return (
    <>
      {/* 封面 — 圆角 12px */}
      <div className="relative aspect-[16/9] bg-[#D9D9D9] overflow-hidden rounded-[12px]">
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

      {/* 内容区 */}
      <div className="p-4 flex flex-col gap-2">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-semibold text-text-primary text-[15px] leading-snug tracking-tight group-hover:text-accent transition-colors">
            {resource.name}
          </h3>
        </div>

        <p className="text-sm text-text-secondary leading-relaxed line-clamp-2">
          {resource.summary}
        </p>
      </div>
    </>
  );
}

function formatDate(dateStr: string): string {
  const d = new Date(dateStr);
  return `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, "0")}.${String(d.getDate()).padStart(2, "0")}`;
}
