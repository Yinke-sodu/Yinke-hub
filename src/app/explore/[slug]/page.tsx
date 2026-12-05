import Link from "next/link";
import { notFound } from "next/navigation";
import { Button } from "@/components/Button";
import { getAllResources, getResourceBySlug } from "@/lib/resources";
import type { Metadata } from "next";

export async function generateStaticParams() {
  return getAllResources().map((r) => ({ slug: r.slug }));
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const resource = getResourceBySlug(slug);
  if (!resource) return { title: "资源未找到" };

  return {
    title: `${resource.name} — AZ STUDIO`,
    description: resource.summary,
  };
}

export default async function ResourceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const resource = getResourceBySlug(slug);

  if (!resource) {
    notFound();
  }

  return (
    <article>
      {/* 返回导航 */}
      <div className="container-az pt-8 pb-4">
        <Link
          href="/explore"
          className="inline-flex items-center gap-2 text-sm text-text-secondary hover:text-text-primary transition-colors group"
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="transition-transform group-hover:-translate-x-0.5"
          >
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
          返回资源中心
        </Link>
      </div>

      {/* ============================================
          HERO
      ============================================ */}
      <section className="container-az pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          {/* 信息 */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            {/* 类型标签 */}
            <div className="flex items-center gap-3 mb-6">
              <span className="inline-flex items-center h-7 px-3 text-[11px] font-medium uppercase tracking-wider bg-bg-secondary border border-border-light text-text-secondary rounded-full">
                {resource.typeLabel}
              </span>
              <span className="text-[11px] font-mono text-text-quaternary">
                v{resource.version}
              </span>
            </div>

            <h1 className="text-3xl md:text-5xl font-semibold tracking-tight text-text-primary leading-tight">
              {resource.name}
            </h1>

            <p className="mt-6 text-base md:text-lg text-text-secondary leading-relaxed">
              {resource.description}
            </p>

            {/* 元信息 */}
            <div className="mt-8 pt-6 border-t border-border-light space-y-3">
              <MetaRow label="发布日期" value={formatDate(resource.releaseDate)} />
              <MetaRow label="最后更新" value={formatDate(resource.lastUpdated)} />
              {resource.tags.length > 0 && (
                <MetaRow
                  label="标签"
                  value={
                    <div className="flex flex-wrap gap-1.5">
                      {resource.tags.map((tag) => (
                        <span
                          key={tag}
                          className="inline-flex items-center h-6 px-2 text-[11px] text-text-secondary bg-bg-secondary border border-border-light rounded"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  }
                />
              )}
            </div>

            {/* 操作按钮 */}
            <div className="mt-8 flex flex-wrap gap-3">
              {resource.githubUrl && (
                <Button
                  href={resource.githubUrl}
                  variant="secondary"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.009-.866-.013-1.7-2.782.604-3.369-1.341-3.369-1.341-.455-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0 1 12 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.161 22 16.416 22 12c0-5.523-4.477-10-10-10z" />
                  </svg>
                  查看 GitHub
                </Button>
              )}
              {resource.downloadUrl && (
                <Button href={resource.downloadUrl} target="_blank" rel="noopener noreferrer">
                  下载
                </Button>
              )}
              {resource.demoUrl && (
                <Button
                  href={resource.demoUrl}
                  variant="ghost"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  在线演示
                </Button>
              )}
            </div>
          </div>

          {/* 封面 */}
          <div className="lg:col-span-7 order-1 lg:order-2">
            <div className="relative aspect-[4/3] bg-bg-secondary border border-border-light rounded-[var(--radius-lg)] overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={resource.cover}
                alt={resource.name}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ============================================
          功能介绍
      ============================================ */}
      {resource.features.length > 0 && (
        <section className="bg-bg-secondary/50 py-20">
          <div className="container-az">
            <div className="max-w-2xl mb-12">
              <div className="flex items-center gap-3 mb-4">
                <span className="w-8 h-px bg-text-quaternary" />
                <span className="text-xs font-medium uppercase tracking-[0.2em] text-text-tertiary">
                  核心功能
                </span>
              </div>
              <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-text-primary">
                它能做什么
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {resource.features.map((feature, i) => (
                <div
                  key={i}
                  className="border-l-2 border-border-light pl-6 hover:border-accent transition-colors"
                >
                  <div className="text-xs font-mono text-text-quaternary mb-3">
                    0{i + 1}
                  </div>
                  <h3 className="font-semibold text-text-primary text-[15px] mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-text-secondary leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ============================================
          效果截图
      ============================================ */}
      {resource.screenshots.length > 0 && (
        <section className="py-20">
          <div className="container-az">
            <div className="max-w-2xl mb-12">
              <div className="flex items-center gap-3 mb-4">
                <span className="w-8 h-px bg-text-quaternary" />
                <span className="text-xs font-medium uppercase tracking-[0.2em] text-text-tertiary">
                  效果预览
                </span>
              </div>
              <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-text-primary">
                实际效果
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {resource.screenshots.map((src, i) => (
                <div
                  key={i}
                  className={`relative overflow-hidden border border-border-light rounded-[var(--radius-lg)] bg-bg-secondary ${
                    i === 0 && resource.screenshots.length % 2 !== 0 ? "md:col-span-2 aspect-[21/9]" : "aspect-[4/3]"
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={src}
                    alt={`${resource.name} 截图 ${i + 1}`}
                    loading="lazy"
                    className="w-full h-full object-cover hover:scale-[1.02] transition-transform duration-500"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ============================================
          使用教程
      ============================================ */}
      {(resource.installGuide || resource.usageGuide) && (
        <section className="bg-bg-secondary/50 py-20">
          <div className="container-az">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {resource.installGuide && (
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <span className="w-8 h-px bg-text-quaternary" />
                    <span className="text-xs font-medium uppercase tracking-[0.2em] text-text-tertiary">
                      安装方式
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold text-text-primary mb-4">
                    安装说明
                  </h3>
                  <p className="text-sm text-text-secondary leading-relaxed">
                    {resource.installGuide}
                  </p>
                </div>
              )}
              {resource.usageGuide && (
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <span className="w-8 h-px bg-text-quaternary" />
                    <span className="text-xs font-medium uppercase tracking-[0.2em] text-text-tertiary">
                      使用教程
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold text-text-primary mb-4">
                    如何使用
                  </h3>
                  <p className="text-sm text-text-secondary leading-relaxed">
                    {resource.usageGuide}
                  </p>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* ============================================
          更新日志
      ============================================ */}
      {resource.changelog.length > 0 && (
        <section className="py-20">
          <div className="container-az max-w-3xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-8 h-px bg-text-quaternary" />
              <span className="text-xs font-medium uppercase tracking-[0.2em] text-text-tertiary">
                版本历史
              </span>
            </div>
            <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-text-primary mb-12">
              更新日志
            </h2>

            <div className="relative">
              <div className="absolute left-[7px] top-2 bottom-2 w-px bg-border-light" />

              {resource.changelog.map((entry, i) => (
                <div key={i} className="relative pl-10 pb-10 last:pb-0">
                  <div className="absolute left-0 top-1 w-[15px] h-[15px] rounded-full bg-bg-primary border-2 border-border-strong" />

                  <div className="flex items-baseline gap-4 mb-3">
                    <span className="text-sm font-semibold text-text-primary">
                      v{entry.version}
                    </span>
                    <span className="text-xs text-text-tertiary font-mono">
                      {formatDate(entry.date)}
                    </span>
                  </div>
                  <ul className="space-y-1.5">
                    {entry.changes.map((change, j) => (
                      <li
                        key={j}
                        className="text-sm text-text-secondary flex gap-2"
                      >
                        <span className="text-text-quaternary shrink-0">
                          —
                        </span>
                        <span>{change}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </article>
  );
}

function MetaRow({
  label,
  value,
}: {
  label: string;
  value: React.ReactNode;
}) {
  return (
    <div className="flex items-start gap-4">
      <span className="text-[11px] font-medium uppercase tracking-wider text-text-tertiary w-16 shrink-0 pt-0.5">
        {label}
      </span>
      <div className="text-sm text-text-primary">{value}</div>
    </div>
  );
}

function formatDate(dateStr: string): string {
  const d = new Date(dateStr);
  return `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日`;
}
