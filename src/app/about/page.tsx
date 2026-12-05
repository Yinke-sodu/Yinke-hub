import type { Metadata } from "next";
import { Button } from "@/components/Button";

export const metadata: Metadata = {
  title: "关于 — AZ STUDIO",
  description:
    "独立创作者，探索 AI、设计与技术的交汇点，打造工具与创意体验。",
};

export default function AboutPage() {
  return (
    <>
      {/* ============================================
          HERO
      ============================================ */}
      <section className="container-az pt-20 pb-16 md:pt-28 md:pb-20">
        <div className="max-w-4xl">
          <div className="flex items-center gap-3 mb-6">
            <span className="w-8 h-px bg-text-quaternary" />
            <span className="text-xs font-medium uppercase tracking-[0.2em] text-text-tertiary">
              关于
            </span>
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-semibold tracking-tight text-text-primary leading-[1.05]">
            设计师 &amp; 开发者.
            <br />
            <span className="font-normal" style={{ fontFamily: "var(--font-misans), system-ui, sans-serif" }}>好奇的建造者.</span>
          </h1>
          <p className="mt-8 text-lg md:text-xl text-text-secondary leading-relaxed max-w-2xl">
            我帮助团队和个人更好地使用 AI 创作——不是追逐热度，
            而是理解技艺、语境，以及那些区分好与伟大的细致之处。
          </p>
        </div>
      </section>

      {/* ============================================
          个人介绍
      ============================================ */}
      <section className="bg-bg-secondary/50 py-20">
        <div className="container-az">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* 左 — 长文介绍 */}
            <div className="lg:col-span-8 space-y-6 text-[15px] md:text-base leading-[1.85] text-text-secondary">
              <p>
                过去十年，我一直在设计与工程的交汇处工作——在初创公司打造产品、
                在规模化团队带领设计系统、也为那些希望不丢失灵魂而使用新兴工具的团队提供建议。
              </p>
              <p>
                AZ STUDIO 始于一个副业项目：一个存放我为自己的实践打造的工具、提示词、
                工作流和实验的地方。它逐渐成长为我愿意分享的作品——
                一份诚实而小型的目录，全部开源、欢迎二次创作。
              </p>
              <p>
                不写代码或不推像素的时候，你能在街头摄影、收集老字体样张，
                或阅读那些我可能永远也读不太懂的哲学随笔时找到我。
              </p>
            </div>

            {/* 右 — 快速事实 */}
            <aside className="lg:col-span-4">
              <div className="bg-bg-primary border border-border-light rounded-[var(--radius-lg)] p-6">
                <div className="text-xs font-medium uppercase tracking-[0.2em] text-text-tertiary mb-6">
                  快速信息
                </div>
                <div className="space-y-4">
                  <FactRow label="所在地" value="中国 · 上海" />
                  <FactRow label="聚焦领域" value="设计 · 工程 · AI" />
                  <FactRow label="技术栈" value="TypeScript · Next.js · Figma · Blender" />
                  <FactRow label="状态" value="开放合作邀约" />
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* ============================================
          设计理念
      ============================================ */}
      <section className="py-20">
        <div className="container-az">
          <div className="max-w-2xl mb-14">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-8 h-px bg-text-quaternary" />
              <span className="text-xs font-medium uppercase tracking-[0.2em] text-text-tertiary">
                理念
              </span>
            </div>
            <h2 className="text-2xl md:text-4xl font-semibold tracking-tight text-text-primary leading-tight">
              关于建造，我相信三件事。
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <PhilosophyCard
              num="01"
              title="工具应当消失."
              body="最好的界面是隐形的。它们学会你的节奏，减少摩擦，让作品自己发声——而不是让工具说话。"
            />
            <PhilosophyCard
              num="02"
              title="技艺会积累."
              body="对小细节的关注会不断叠加。一个考究的像素、一次精心调校的动画、一个精准的措辞——这些才是人们真正感受到的东西。"
            />
            <PhilosophyCard
              num="03"
              title="AI 是一种材料."
              body="把它当作墨水、颜料或代码来对待——在正确的人手中有用，单独使用毫无意义。技艺在于你如何用心编排它。"
            />
          </div>
        </div>
      </section>

      {/* ============================================
          能力
      ============================================ */}
      <section className="bg-bg-secondary/50 py-20">
        <div className="container-az">
          <div className="max-w-2xl mb-14">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-8 h-px bg-text-quaternary" />
              <span className="text-xs font-medium uppercase tracking-[0.2em] text-text-tertiary">
                能力范围
              </span>
            </div>
            <h2 className="text-2xl md:text-4xl font-semibold tracking-tight text-text-primary leading-tight">
              我能帮助做什么。
            </h2>
          </div>

          <div className="divide-y divide-border-light border-y border-border-light">
            {CAPABILITIES.map((cap, i) => (
              <div
                key={i}
                className="grid grid-cols-12 gap-4 py-6 group hover:bg-bg-primary/60 transition-colors -mx-4 px-4 rounded-md"
              >
                <div className="col-span-2 md:col-span-1 text-xs font-mono text-text-quaternary pt-1">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <div className="col-span-10 md:col-span-4 font-semibold text-text-primary">
                  {cap.title}
                </div>
                <div className="col-span-12 md:col-span-7 text-sm text-text-secondary leading-relaxed">
                  {cap.description}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================
          联系
      ============================================ */}
      <section className="py-20">
        <div className="container-az">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-8 h-px bg-text-quaternary" />
              <span className="text-xs font-medium uppercase tracking-[0.2em] text-text-tertiary">
                联系方式
              </span>
            </div>
            <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-text-primary leading-tight mb-8">
              一起做些好事吧。
            </h2>
            <p className="text-base md:text-lg text-text-secondary leading-relaxed mb-10">
              我一直乐于听取有意思的项目、想法或合作。
              最快的联系方式是邮件——我每封都会看，并在一两天内回复。
            </p>

            <div className="flex flex-wrap gap-3">
              <Button href="mailto:hello@azstudio.design" size="lg">
                hello@azstudio.design
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M7 17L17 7M7 7h10v10" />
                </svg>
              </Button>
              <Button
                href="https://github.com/az-studio"
                variant="secondary"
                size="lg"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </Button>
              <Button
                href="https://twitter.com/az_studio"
                variant="secondary"
                size="lg"
                target="_blank"
                rel="noopener noreferrer"
              >
                Twitter / X
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

const CAPABILITIES = [
  {
    title: "产品设计",
    description:
      "端到端的产品设计——从研究和线框图到像素级完美的界面，以及可扩展的设计系统。",
  },
  {
    title: "AI 集成",
    description:
      "设计并实现深思熟虑的 AI 功能，让它自然、有用，并尊重用户的真实意图。",
  },
  {
    title: "工程开发",
    description:
      "使用 Next.js、TypeScript 和现代工具链构建——可访问、高性能、能上线。",
  },
  {
    title: "品牌系统",
    description:
      "打造有凝聚力的视觉识别、字体系统和品牌规范，在任何语境下都站得住脚。",
  },
  {
    title: "创意指导",
    description:
      "塑造项目的视觉语言和调性——包括排版、动态、摄影以及更远的方向。",
  },
];

function FactRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-start gap-4">
      <span className="text-[11px] font-medium uppercase tracking-wider text-text-tertiary w-24 shrink-0 pt-0.5">
        {label}
      </span>
      <span className="text-sm text-text-primary">{value}</span>
    </div>
  );
}

function PhilosophyCard({
  num,
  title,
  body,
}: {
  num: string;
  title: string;
  body: string;
}) {
  return (
    <div className="group border-t border-border-light pt-6">
      <div className="text-xs font-mono text-text-quaternary mb-4">{num}</div>
      <h3 className="text-lg font-semibold text-text-primary mb-3 group-hover:text-accent transition-colors">
        {title}
      </h3>
      <p className="text-sm text-text-secondary leading-relaxed">{body}</p>
    </div>
  );
}
