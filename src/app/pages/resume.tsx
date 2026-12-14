import { motion } from "motion/react";
import { Navigation } from "../components/navigation";
import {
  Download,
  ArrowLeft,
  MapPin,
  Mail,
  ExternalLink,
  Gamepad2,
  MessageCircle,
} from "lucide-react";
import { Link } from "react-router";
import { localizedPath, useLanguage } from "../contexts/LanguageContext";
import { translations } from "../translations";

export function Resume() {
  const { language } = useLanguage();
  const t = translations[language];
  const { samsung } = t.experience;
  const competencies = [
    { title: t.resume.languagesSkill, content: t.resume.skillsContent.languages },
    { title: t.resume.enginesTools, content: t.resume.skillsContent.engines },
    { title: t.resume.designWorkflows, content: t.resume.skillsContent.design },
    { title: t.resume.productionSkills, content: t.resume.skillsContent.production },
  ];
  const contact = {
    email: "gusyancu@student.gu.se",
    website: "https://yeonmi820.github.io",
    wechat: "Thispage404",
    itch: "https://yeonmi820.itch.io/",
  };

  return (
    <>
      <style>{`
        @page {
          size: A4;
          margin: 12mm;
        }

        @media print {
          html, body, #root {
            height: auto !important;
          }

          body, .resume-print-root {
            background: white !important;
          }

          .resume-print-root {
            min-height: 0;
            overflow: visible;
          }

          .resume-print-root :is(nav, footer, button, .print-hide) {
            display: none !important;
          }

          .resume-print-root main {
            padding: 0;
          }

          .resume-print-root :is(.resume-header, .resume-left-col, .resume-right-col) {
            opacity: 1 !important;
            transform: none !important;
          }

          .resume-header {
            margin-bottom: 4mm;
          }

          .resume-header .border-b {
            margin-bottom: 2mm;
            padding-bottom: 2mm;
          }

          .resume-header .flex-wrap {
            gap: 1mm 4mm;
            margin-bottom: 2mm;
          }

          .resume-main-grid {
            grid-template-columns: minmax(0, 1fr) minmax(0, 2fr);
            gap: 5mm;
            align-items: start;
          }

          .resume-main-grid :is(.resume-left-col, .resume-right-col) {
            display: flex;
            flex-direction: column;
            gap: 4mm;
            grid-column: auto;
          }

          .resume-main-grid section {
            margin: 0;
          }

          .resume-main-grid section > div {
            break-inside: avoid;
          }

          .resume-main-grid :is(.mb-8, .mb-6) {
            margin-bottom: 2.5mm;
          }

          .resume-print-root .text-muted-foreground {
            color: #3c3c3c;
          }

          .resume-print-root :is(p, li, span, .resume-header .flex-wrap > div) {
            font-size: 9.5pt !important;
            line-height: 1.33 !important;
          }

          .resume-print-root h1 {
            font-size: 26pt !important;
            line-height: 1.1;
          }

          .resume-print-root h2 {
            font-size: 11pt !important;
            margin-top: 1mm;
          }

          .resume-print-root h3 {
            font-size: 10pt !important;
            margin-bottom: 2mm;
            padding-bottom: 1mm;
            break-after: avoid;
          }

          .resume-print-root h4 {
            font-size: 10pt !important;
            line-height: 1.3;
          }

          .resume-main-grid .italic {
            margin-bottom: 1mm;
          }

          .resume-main-grid .space-y-2 > :not(:last-child) {
            margin-block-end: 0.6mm;
          }

          .resume-main-grid .space-y-4 > :not(:last-child) {
            margin-block-end: 2mm;
          }
        }
      `}</style>
      <div className="relative min-h-screen overflow-x-hidden bg-background resume-print-root">
        <Navigation />

      <main className="pt-32 pb-24 px-6">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-12 resume-header"
          >
            <Link
              to={localizedPath("/", language)}
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-8 print-hide"
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "0.9375rem",
              }}
            >
              <ArrowLeft className="w-4 h-4" />
              {t.resume.backToPortfolio}
            </Link>

            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-6 pb-6 border-b border-border">
              <div>
                <h1
                  style={{
                    fontFamily:
                      language === "en"
                        ? "var(--font-display)"
                        : "'PingFang SC', 'Microsoft YaHei', 'Noto Sans SC', sans-serif",
                    fontSize: "clamp(2.5rem, 8vw, 4rem)",
                    fontWeight: language === "en" ? 500 : 600,
                    color: "var(--foreground)",
                  }}
                >
                  {language === "en" ? "Yanmei Cui" : "崔妍美"}
                </h1>
                <h2
                  className="text-muted-foreground mt-2"
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "1.125rem",
                    fontWeight: 500,
                  }}
                >
                  {t.resume.subtitle}
                </h2>
              </div>

              <button
                onClick={() => window.print()}
                className="px-6 py-3 border border-border text-foreground rounded hover:bg-muted transition-colors inline-flex items-center gap-2 cursor-pointer"
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "0.9375rem",
                  fontWeight: 500,
                }}
              >
                <Download className="w-4 h-4" />
                {t.resume.downloadPDF}
              </button>
            </div>

            {/* Contact Info */}
            <div className="flex flex-wrap gap-4 text-muted-foreground mb-8">
              <div
                className="flex items-center gap-2"
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "0.875rem",
                }}
              >
                <MapPin className="w-4 h-4" />
                {t.resume.location}
              </div>
              <div
                className="flex items-center gap-2"
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "0.875rem",
                }}
              >
                <Mail className="w-4 h-4" />
                {contact.email}
              </div>
              <div
                className="flex items-center gap-2"
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "0.875rem",
                }}
              >
                {language === "zh" ? (
                  <>
                    <MessageCircle className="w-4 h-4" />
                    {contact.wechat}
                  </>
                ) : (
                  <>
                    <ExternalLink className="w-4 h-4" />
                    {contact.website}
                  </>
                )}
              </div>
              <div
                className="flex items-center gap-2"
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "0.875rem",
                }}
              >
                <Gamepad2 className="w-4 h-4" />
                {contact.itch}
              </div>
            </div>

            {/* Professional Summary */}
            <p
              className="text-muted-foreground"
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "0.9375rem",
                lineHeight: "1.7",
              }}
            >
              {t.resume.summary}
            </p>
          </motion.div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 resume-main-grid">
            {/* Left Column: Education & Skills */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="md:col-span-1 space-y-10 resume-left-col"
            >
              {/* Education */}
              <section>
                <h3
                  className="mb-4 pb-3 border-b border-border uppercase tracking-wider"
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "0.75rem",
                    fontWeight: 600,
                    color: "var(--foreground)",
                    letterSpacing: "0.1em",
                  }}
                >
                  {t.resume.education}
                </h3>

                {t.resume.educationContent.map((entry) => (
                  <div key={entry.school} className="mb-6 last:mb-0">
                    <h4 className="text-sm font-semibold">{entry.degree}</h4>
                    <p className="text-muted-foreground mt-1 text-xs">{entry.school}</p>
                    <p className="text-muted-foreground mt-0.5 text-xs">
                      {entry.location && `${entry.location} | `}{entry.period}
                    </p>
                    {entry.note && (
                      <p className="text-muted-foreground mt-0.5 text-xs">{entry.note}</p>
                    )}
                  </div>
                ))}
              </section>

              {/* Skills */}
              <section>
                <h3
                  className="mb-4 pb-3 border-b border-border uppercase tracking-wider"
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "0.75rem",
                    fontWeight: 600,
                    color: "var(--foreground)",
                    letterSpacing: "0.1em",
                  }}
                >
                  {t.resume.competencies}
                </h3>

                <div className="space-y-4">
                  {competencies.map(({ title, content }) => (
                    <div key={title}>
                      <h4 className="mb-1 text-xs font-semibold">{title}</h4>
                      <p className="text-muted-foreground text-sm whitespace-pre-line">{content}</p>
                    </div>
                  ))}

                  {language === "zh" && (
                    <div>
                      <h4 className="mb-1 text-xs font-semibold">游戏时长</h4>
                      <p className="text-muted-foreground text-sm whitespace-pre-line">
                        Valorant: 510h+{"\n"}Apex Legends: 245h+{"\n"}Splatoon 3: 145h+
                      </p>
                    </div>
                  )}
                </div>
              </section>

              {/* Awards */}
              <section>
                <h3
                  className="mb-4 pb-3 border-b border-border uppercase tracking-wider"
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "0.75rem",
                    fontWeight: 600,
                    color: "var(--foreground)",
                    letterSpacing: "0.1em",
                  }}
                >
                  {t.resume.awards}
                </h3>

                <div>
                  <h4
                    style={{
                      fontFamily: "var(--font-body)",
                      fontSize: "0.875rem",
                      fontWeight: 600,
                      color: "var(--foreground)",
                    }}
                  >
                    PHOBOS
                  </h4>
                  <p
                    className="text-muted-foreground mt-1"
                    style={{
                      fontFamily: "var(--font-body)",
                      fontSize: "0.75rem",
                    }}
                  >
                    {language === "en"
                      ? "Best Theme — Spooky Jam 2025"
                      : "最佳主题 — Spooky Jam 2025"}
                  </p>
                </div>
              </section>
            </motion.div>

            {/* Right Column: Experience & Projects */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="md:col-span-2 space-y-10 resume-right-col"
            >
              {/* Experience */}
              <section>
                <h3
                  className="mb-6 pb-3 border-b border-border uppercase tracking-wider"
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "0.75rem",
                    fontWeight: 600,
                    color: "var(--foreground)",
                    letterSpacing: "0.1em",
                  }}
                >
                  {t.resume.experience}
                </h3>

                {language === "zh" && (
                  <div className="mb-8">
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-2 mb-2">
                      <h4 style={{ fontFamily: "var(--font-display)", fontSize: "1rem", fontWeight: 600, color: "var(--foreground)" }}>
                        社交媒体内容创作（实习）
                      </h4>
                      <span className="text-muted-foreground" style={{ fontFamily: "var(--font-body)", fontSize: "0.75rem", fontWeight: 500 }}>
                        2025.05 – 2025.08
                      </span>
                    </div>
                    <p className="text-muted-foreground italic mb-3" style={{ fontFamily: "var(--font-body)", fontSize: "0.75rem" }}>
                      Sparkler Global Discoveries | 中国 远程
                    </p>
                    <ul className="list-disc list-outside ml-5 space-y-2">
                      <li className="text-muted-foreground" style={{ fontFamily: "var(--font-body)", fontSize: "0.875rem", lineHeight: "1.6" }}>
                        围绕北欧文化与中国少数民族文化主题，策划并撰写公众号文章，剪辑制作短视频内容，同时完成小红书平台相关平面设计工作，有效融合多元文化元素，提升内容传播力与视觉表现力。
                      </li>
                    </ul>
                  </div>
                )}

                <div>
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-2 mb-2">
                    <h4 className="font-semibold" style={{ fontFamily: "var(--font-display)" }}>
                      {samsung.role}
                    </h4>
                    <span className="text-muted-foreground text-xs font-medium">{samsung.period}</span>
                  </div>
                  <p className="text-muted-foreground italic mb-3 text-xs">
                    {samsung.company} | {samsung.location}
                  </p>
                  <ul className="list-disc list-outside ml-5 space-y-2">
                    {samsung.responsibilities.map((responsibility) => (
                      <li key={responsibility} className="text-muted-foreground text-sm leading-relaxed">
                        {responsibility}
                      </li>
                    ))}
                  </ul>
                </div>
              </section>

              {/* Projects */}
              <section>
                <h3
                  className="mb-6 pb-3 border-b border-border uppercase tracking-wider"
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "0.75rem",
                    fontWeight: 600,
                    color: "var(--foreground)",
                    letterSpacing: "0.1em",
                  }}
                >
                  {t.resume.selectedProjects}
                </h3>

                {/* AVEngine */}
                <div className="mb-8">
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-2 mb-2">
                    <h4
                      style={{
                        fontFamily: "var(--font-display)",
                        fontSize: "1rem",
                        fontWeight: 600,
                        color: "var(--foreground)",
                      }}
                    >
                      {language === "en"
                        ? "Custom 3D Game Engine (AVEngine)"
                        : "自定义3D游戏引擎（AVEngine）"}
                    </h4>
                    <span
                      className="text-muted-foreground"
                      style={{
                        fontFamily: "var(--font-body)",
                        fontSize: "0.75rem",
                        fontWeight: 500,
                      }}
                    >
                      C++, Vulkan, SDL3
                    </span>
                  </div>
                  <p
                    className="text-muted-foreground italic mb-3"
                    style={{
                      fontFamily: "var(--font-body)",
                      fontSize: "0.75rem",
                    }}
                  >
                    {language === "en"
                      ? "Core Engine Programmer (Architecture & Subsystems) | Team Project"
                      : "核心引擎程序员（架构与子系统）| 团队项目"}
                  </p>
                  <ul className="list-disc list-outside ml-5 space-y-2">
                    <li
                      className="text-muted-foreground"
                      style={{
                        fontFamily: "var(--font-body)",
                        fontSize: "0.875rem",
                        lineHeight: "1.6",
                      }}
                    >
                      {language === "en"
                        ? "Co-designed the modular engine architecture with a cross-functional team."
                        : "与小组成员共同设计模块化架构，负责实现输入与相机系统，并基于完整引擎 API 开发交付可玩的 3D Demo。"}
                    </li>
                    <li
                      className={`text-muted-foreground ${language === "zh" ? "hidden" : ""}`}
                      style={{
                        fontFamily: "var(--font-body)",
                        fontSize: "0.875rem",
                        lineHeight: "1.6",
                      }}
                    >
                      {language === "en"
                        ? "Built the input and camera systems and integrated them with the scene graph and rendering pipeline."
                        : "设计了输入和相机系统，执行与场景图和渲染管线的复杂跨模块集成，确保精确的视口控制和响应式交互。"}
                    </li>
                    <li
                      className={`text-muted-foreground ${language === "zh" ? "hidden" : ""}`}
                      style={{
                        fontFamily: "var(--font-body)",
                        fontSize: "0.875rem",
                        lineHeight: "1.6",
                      }}
                    >
                      {language === "en"
                        ? "Built a playable 3D demo with the engine API to validate the integrated engine."
                        : "在来自不同国家的小组成员密切合作，开发了一个使用完整引擎API的可玩3D游戏演示。"}
                    </li>
                  </ul>
                </div>

                {/* MPC */}
                <div className="mb-8">
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-2 mb-2">
                    <h4
                      style={{
                        fontFamily: "var(--font-display)",
                        fontSize: "1rem",
                        fontWeight: 600,
                        color: "var(--foreground)",
                      }}
                    >
                      MPC
                    </h4>
                    <span
                      className="text-muted-foreground"
                      style={{
                        fontFamily: "var(--font-body)",
                        fontSize: "0.75rem",
                        fontWeight: 500,
                      }}
                    >
                      Unity / C#
                    </span>
                  </div>
                  <p
                    className="text-muted-foreground italic mb-3"
                    style={{
                      fontFamily: "var(--font-body)",
                      fontSize: "0.75rem",
                    }}
                  >
                    {language === "en"
                      ? "A Turn-based Puzzle Game｜Game Designer"
                      : "回合制解谜游戏｜游戏设计"}
                  </p>
                  <ul className="list-disc list-outside ml-5 space-y-2">
                    <li
                      className="text-muted-foreground"
                      style={{
                        fontFamily: "var(--font-body)",
                        fontSize: "0.875rem",
                        lineHeight: "1.6",
                      }}
                    >
                      {language === "en"
                        ? "Designed the core mechanics and turned a paper prototype into a deterministic, turn-based digital game."
                        : "设计了确定性解谜游戏的核心机制，将最初的纸面原型成功转化为聚焦于“预计划与执行”的数字步进式模拟系统。"}
                    </li>
                    <li
                      className="text-muted-foreground"
                      style={{
                        fontFamily: "var(--font-body)",
                        fontSize: "0.875rem",
                        lineHeight: "1.6",
                      }}
                    >
                      {language === "en"
                        ? "Designed levels that teach players to alter NPC behavior through modular mask abilities."
                        : "开发了基于模块化“面具”的间接控制系统，通过渐进式的关卡设计，引导玩家利用涌现式系统交互来解决谜题。"}
                    </li>
                    <li
                      className="text-muted-foreground"
                      style={{
                        fontFamily: "var(--font-body)",
                        fontSize: "0.875rem",
                        lineHeight: "1.6",
                      }}
                    >
                      {language === "en"
                        ? "Used playtest feedback to tune the difficulty curve and integrated assets with a cross-functional Scrum team."
                        : "在跨职能Scrum团队中进行高频敏捷迭代，利用玩家试玩反馈来平滑难度曲线，并无缝集成游戏美术与资产。"}
                    </li>
                  </ul>
                </div>

                {/* Realm of Seasons */}
                <div className="mb-8">
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-2 mb-2">
                    <h4
                      style={{
                        fontFamily: "var(--font-display)",
                        fontSize: "1rem",
                        fontWeight: 600,
                        color: "var(--foreground)",
                      }}
                    >
                      Realm of Seasons
                    </h4>
                    <span
                      className="text-muted-foreground"
                      style={{
                        fontFamily: "var(--font-body)",
                        fontSize: "0.75rem",
                        fontWeight: 500,
                      }}
                    >
                      {language === "en" ? "Tabletop Game" : "桌面游戏"}
                    </span>
                  </div>
                  <p
                    className="text-muted-foreground italic mb-3"
                    style={{
                      fontFamily: "var(--font-body)",
                      fontSize: "0.75rem",
                    }}
                  >
                    {language === "en"
                      ? "Board Game｜Designer"
                      : "卡牌区域控制桌游 | 设计师"}
                  </p>
                  <ul className="list-disc list-outside ml-5 space-y-2">
                    <li
                      className="text-muted-foreground"
                      style={{
                        fontFamily: "var(--font-body)",
                        fontSize: "0.875rem",
                        lineHeight: "1.6",
                      }}
                    >
                      {language === "en"
                        ? "Designed a card-based area-control game with four asymmetric seasonal factions and resource systems."
                        : "设计包含四个不对称季节阵营和资源系统的卡牌区域控制桌游。"}
                    </li>
                    <li
                      className="text-muted-foreground"
                      style={{
                        fontFamily: "var(--font-body)",
                        fontSize: "0.875rem",
                        lineHeight: "1.6",
                      }}
                    >
                      {language === "en"
                        ? "Balanced card abilities and counterplay through more than 10 playtests."
                        : "通过 10 次以上试玩，平衡相互克制的卡牌效果。"}
                    </li>
                  </ul>
                </div>
                {/* No Comment */}
                {language === "zh" && (
                  <div className="mb-8">
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-2 mb-2">
                      <h4 style={{ fontFamily: "var(--font-display)", fontSize: "1rem", fontWeight: 600, color: "var(--foreground)" }}>
                        No Comment
                      </h4>
                      <span className="text-muted-foreground" style={{ fontFamily: "var(--font-body)", fontSize: "0.75rem", fontWeight: 500 }}>
                        Global Game Jam 2026 | 48小时 | 5人团队
                      </span>
                    </div>
                    <p className="text-muted-foreground italic mb-3" style={{ fontFamily: "var(--font-body)", fontSize: "0.75rem" }}>
                      讽刺题材解谜游戏（主题：Mask）| 游戏设计师，机制负责人
                    </p>
                    <ul className="list-disc list-outside ml-5 space-y-2">
                      <li className="text-muted-foreground" style={{ fontFamily: "var(--font-body)", fontSize: "0.875rem", lineHeight: "1.6" }}>
                        主导核心机制：玩家拖动不同形状的黑框覆盖文件，多个黑框重叠的区域会被消除，把“涂黑审查”变成解谜玩法。
                      </li>
                      <li className="text-muted-foreground" style={{ fontFamily: "var(--font-body)", fontSize: "0.875rem", lineHeight: "1.6" }}>
                        将主菜单设计成隐形教程：玩家必须利用重叠规则拼出 START 按钮才能开始游戏。
                      </li>
                    </ul>
                  </div>
                )}

                {/* PHOBOS */}
                {language === "zh" && (
                  <div className="mb-8">
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-2 mb-2">
                      <h4 style={{ fontFamily: "var(--font-display)", fontSize: "1rem", fontWeight: 600, color: "var(--foreground)" }}>
                        PHOBOS
                      </h4>
                      <span className="text-muted-foreground" style={{ fontFamily: "var(--font-body)", fontSize: "0.75rem", fontWeight: 500 }}>
                        48小时 Game Jam | 5人团队
                      </span>
                    </div>
                    <p className="text-muted-foreground italic mb-3" style={{ fontFamily: "var(--font-body)", fontSize: "0.75rem" }}>
                      卡牌叙事太空恐怖游戏 | 游戏设计师 | Spooky Jam 2025 最佳主题奖
                    </p>
                    <ul className="list-disc list-outside ml-5 space-y-2">
                      <li className="text-muted-foreground" style={{ fontFamily: "var(--font-body)", fontSize: "0.875rem", lineHeight: "1.6" }}>
                        提出核心概念：在星球上搜刮物资修复飞船，同时 San 值（理智）不断下降。
                      </li>
                      <li className="text-muted-foreground" style={{ fontFamily: "var(--font-body)", fontSize: "0.875rem", lineHeight: "1.6" }}>
                        设计数值系统，调校加权卡牌概率，平衡资源获取、San 值损失与恢复。
                      </li>
                      <li className="text-muted-foreground" style={{ fontFamily: "var(--font-body)", fontSize: "0.875rem", lineHeight: "1.6" }}>
                        设计分支剧情树和卡牌触发的恐怖事件（事件文本借助 AI 辅助撰写）。
                      </li>
                    </ul>
                  </div>
                )}
              </section>

            </motion.div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative border-t border-border mt-24">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <p
              className="text-muted-foreground"
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "0.9375rem",
              }}
            >
              {t.footer.copyright}
            </p>
            <div className="flex gap-6">
              <a
                href="https://yeonmi820.itch.io"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground transition-colors"
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "0.9375rem",
                }}
              >
                Itch.io
              </a>
              <a
                href="https://github.com/yeonmi820"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground transition-colors"
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "0.9375rem",
                }}
              >
                GitHub
              </a>
              <a
                href="https://linkedin.com/in/yeonmi-lkin"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground transition-colors"
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "0.9375rem",
                }}
              >
                LinkedIn
              </a>
              <a
                href="https://discord.com/users/cym1148"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground transition-colors"
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "0.9375rem",
                }}
              >
                Discord
              </a>
            </div>
          </div>
        </div>
      </footer>
      </div>
    </>
  );
}
