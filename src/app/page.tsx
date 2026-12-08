import { ResourceCard } from "@/components/ResourceCard";
import { RippleDistortion } from "@/components/RippleDistortion";
import { VariableProximity } from "@/components/VariableProximity";
import { getFeaturedResources } from "@/lib/resources";

const HERO_PROXIMITY = {
  fromColor: "rgba(255,255,255,0.60)",
  toColor: "#ffffff",
  fromFontVariationSettings: "'wght' 400, 'opsz' 44",
  toFontVariationSettings: "'wght' 800, 'opsz' 60",
  radius: 220,
  scale: 1.08,
  lift: 0.05,
  smoothing: 0.18,
} as const;

export default function HomePage() {
  const featured = getFeaturedResources(6);

  return (
    <>
      {/* ============================================
          HERO — 可交互波纹背景 + 左对齐大标题
      ============================================ */}
      <section className="relative w-full overflow-hidden h-screen flex items-center pt-[120px] pb-32 md:pt-[168px] md:pb-40">
        {/* 可交互波纹背景层 — 覆盖到 body 顶部 */}
        <div className="absolute inset-x-0 top-0 bottom-0 -z-0">
          <RippleDistortion
            brushSize={120}
            strength={0.2}
            swirl={0.9}
            rings={4}
            spread={5}
            fade={3}
            spacing={20}
            clickStrength={2}
            dispersion={0}
            glint={0.7}
            tint="#000000"
            tintAmount={0.2}
            highlightColor="#ffffff"
            trigger="hover"
            quality="low"
            grayscale={false}
            enabled={true}
          />
        </div>

        {/* 内容层 */}
        <div className="container-az relative z-10 text-left">
          <div className="space-y-16" style={{ letterSpacing: "1px" }}>
            {/* 第一行 */}
            <p
              className="text-[44px] sm:text-[52px] md:text-[60px] leading-[1.33] text-white"
              style={{ fontFamily: "var(--font-misans), system-ui, sans-serif" }}
            >
              <VariableProximity label="你来了" {...HERO_PROXIMITY} />
            </p>

            {/* 第二组 */}
            <div className="space-y-1">
              <p
                className="text-[44px] sm:text-[52px] md:text-[60px] leading-[1.33] text-white"
                style={{ fontFamily: "var(--font-misans), system-ui, sans-serif" }}
              >
                <VariableProximity label="粼光便与你相拥" {...HERO_PROXIMITY} />
              </p>
              <p
                className="text-[44px] sm:text-[52px] md:text-[60px] leading-[1.33] text-white"
                style={{ fontFamily: "var(--font-misans), system-ui, sans-serif" }}
              >
                <VariableProximity label="澄澈而炽烈" {...HERO_PROXIMITY} />
              </p>
            </div>

            {/* 第三组 */}
            <div className="space-y-1">
              <p
                className="text-[44px] sm:text-[52px] md:text-[60px] leading-[1.33] text-white"
                style={{ fontFamily: "var(--font-misans), system-ui, sans-serif" }}
              >
                <VariableProximity label="自由黎明" {...HERO_PROXIMITY} />
              </p>
              <p
                className="text-[44px] sm:text-[52px] md:text-[60px] leading-[1.33] text-white"
                style={{ fontFamily: "var(--font-misans), system-ui, sans-serif" }}
              >
                <VariableProximity label="你来了" {...HERO_PROXIMITY} />
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================
          精选作品 — #F8F8F8 背景 + 两列圆角卡片（Figma 还原）
      ============================================ */}
      <section className="bg-[#F8F8F8] py-[100px]">
        <div className="container-az">
          {/* 标题区 — gap 44px */}
          <div className="space-y-11 mb-11">
            <div className="space-y-3">
              <h2
                className="text-[44px] font-bold leading-[1.33] text-[#000000]"
                style={{ fontFamily: "var(--font-misans), system-ui, sans-serif" }}
              >
                精选作品
              </h2>
              <p
                className="text-[24px] font-normal leading-[1.33] text-[#000000]"
                style={{ fontFamily: "var(--font-misans), system-ui, sans-serif", fontWeight: 380 }}
              >
                专注于 AI 产品、桌面端体验与可扩展设计系统的 UI/UX 设计师。
              </p>
            </div>

            {/* 两列卡片网格 — gap 20px */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {featured.slice(0, 2).map((resource, i) => (
                <ResourceCard
                  key={resource.id}
                  resource={resource}
                  index={i}
                  // 第一张卡（PPT Generator Skill）点击直接下载 zip
                  downloadUrl={i === 0 ? "/ppt-generator-skill.zip" : undefined}
                  downloadLabel={i === 0 ? "立即试用" : undefined}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================
          About — 白底 + 水平标题/描述 + 1大2小编卡组（Figma 还原）
          Frame 45: pad 100/80, Frame 43 HORIZONTAL gap=257, Frame 38 HORIZONTAL gap=20
      ============================================ */}
      <section className="bg-white py-[100px]">
        <div className="container-az flex flex-col gap-11">
          {/* 标题 + 描述 — 水平排布 */}
          <div className="flex flex-col md:flex-row md:gap-[257px]">
            <h2
              className="text-[44px] font-bold leading-[1.33] text-[#000000] shrink-0"
              style={{ fontFamily: "var(--font-misans), system-ui, sans-serif" }}
            >
              独立创作者
              <br />
              为 AI 时代打造工具
            </h2>
            <p
              className="mt-8 md:mt-0 text-[24px] leading-[1.33] text-[#000000]"
              style={{ fontFamily: "var(--font-pingfang), -apple-system, PingFang SC, system-ui, sans-serif", fontWeight: 380 }}
            >
              我是一位设计师兼开发者，探索创意思维与人工智能交汇时会发生什么。这里的每一份资源，
              都是一次小型实验、一件实用工具，或是迈向新事物的一步。
            </p>
          </div>

          {/* 卡片组 — 1大 + 2小, gap 20px
              三张卡图片区统一固定高度（Figma 里都是 325px）→ 文字起始位置自然对齐
          */}
          <div className="flex flex-col md:flex-row gap-5">
            {/* 大卡 */}
            <div className="bg-[#F8F8F8] rounded-[16px] p-6 md:flex-[0_0_calc(50%+60px)] flex flex-col gap-6">
              {/* 编号区 — 固定高度 md:h-[325px]，和 Figma 一致 */}
              <div className="rounded-[4px] h-[200px] md:h-[325px] w-full overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/about-card-01.jpg"
                  alt="01"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* 文字区 */}
              <div className="flex flex-col gap-1">
                <h3
                  className="text-[24px] font-normal leading-[1.33] text-[#000000]"
                  style={{ fontFamily: "-apple-system, PingFang SC, system-ui, sans-serif" }}
                >
                  把做设计的判断拆成能调用的 skill
                </h3>
                <p
                  className="text-[16px] font-normal leading-[1.38] text-[#A4A3AA]"
                  style={{ fontFamily: "-apple-system, PingFang SC, system-ui, sans-serif" }}
                >
                  一套关于排版、配色与信息层级的可执行规则。不是模板合集，而是把设计师脑子里的判断标准写清楚，让你做下一版时能直接调用，也能按自己的情况改掉。
                </p>
              </div>
            </div>

            {/* 小卡 1 */}
            <div className="bg-[#F8F8F8] rounded-[16px] p-6 flex-1 flex flex-col gap-6">
              {/* 编号区 — 固定高度，和大卡完全相同 */}
              <div className="rounded-[4px] h-[200px] md:h-[325px] w-full overflow-hidden">
                <span
                  className="text-[#CFCFD5] text-[88px] font-normal leading-none pt-1.5 pl-1.5 inline-block"
                  style={{ fontFamily: "-apple-system, PingFang SC, system-ui, sans-serif" }}
                >
                  02
                </span>
              </div>
              {/* 文字区 */}
              <div className="flex flex-col gap-1">
                <h3
                  className="text-[24px] font-normal leading-[1.33] text-[#000000]"
                  style={{ fontFamily: "-apple-system, PingFang SC, system-ui, sans-serif" }}
                >
                  素材共享
                </h3>
                <p
                  className="text-[16px] font-normal leading-[1.38] text-[#A4A3AA]"
                  style={{ fontFamily: "-apple-system, PingFang SC, system-ui, sans-serif" }}
                >
                  源文件随取随用
                </p>
              </div>
            </div>

            {/* 小卡 2 */}
            <div className="bg-[#F8F8F8] rounded-[16px] p-6 flex-1 flex flex-col gap-6">
              {/* 编号区 — 固定高度，和大卡完全相同 */}
              <div className="rounded-[4px] h-[200px] md:h-[325px] w-full overflow-hidden">
                <span
                  className="text-[#CFCFD5] text-[88px] font-normal leading-none pt-1.5 pl-1.5 inline-block"
                  style={{ fontFamily: "-apple-system, PingFang SC, system-ui, sans-serif" }}
                >
                  03
                </span>
              </div>
              {/* 文字区 */}
              <div className="flex flex-col gap-1">
                <h3
                  className="text-[24px] font-normal leading-[1.33] text-[#000000]"
                  style={{ fontFamily: "-apple-system, PingFang SC, system-ui, sans-serif" }}
                >
                  设计笔记
                </h3>
                <p
                  className="text-[16px] font-normal leading-[1.38] text-[#A4A3AA]"
                  style={{ fontFamily: "-apple-system, PingFang SC, system-ui, sans-serif" }}
                >
                  踩过的坑全部公开
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
