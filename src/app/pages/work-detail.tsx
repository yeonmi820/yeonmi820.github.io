import { motion } from "motion/react";
import { GameplayVideo } from "../components/gameplay-video";
import { Navigation } from "../components/navigation";
import { useParams, Link } from "react-router";
import { ArrowLeft } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { localizedPath, useLanguage } from "../contexts/LanguageContext";
import { projects, type ProjectAssets, type ProjectCopy } from "../projects";
import { translations } from "../translations";

// 将文本中的URL转换为可点击的链接
function renderTextWithLinks(text: string) {
  const urlRegex = /(https?:\/\/[^\s]+)/g;
  const parts = text.split(urlRegex);

  return parts.map((part, index) => {
    if (part.match(urlRegex)) {
      return (
        <a
          key={index}
          href={part}
          target="_blank"
          rel="noopener noreferrer"
          className="text-foreground underline hover:text-foreground/80 transition-colors"
          style={{ fontFamily: 'var(--font-body)' }}
        >
          {part}
        </a>
      );
    }
    return part.split('\n').map((line, i, arr) => (
      <span key={`${index}-${i}`}>
        {line}
        {i < arr.length - 1 && <br />}
      </span>
    ));
  });
}

export function WorkDetail() {
  const { slug } = useParams();
  const { language } = useLanguage();
  const t = translations[language];

  const project = projects.find((entry) => entry.slug === slug);

  if (!project) {
    return (
      <div className="relative min-h-screen overflow-x-hidden bg-background">
        <Navigation />
        <main className="pt-32 pb-24 px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem' }}>
              {language === 'en' ? 'Work not found' : '作品未找到'}
            </h1>
            <Link to={localizedPath("/", language)} className="text-muted-foreground hover:text-foreground mt-4 inline-block">
              {language === 'en' ? 'Back to Home' : '返回首页'}
            </Link>
          </div>
        </main>
      </div>
    );
  }

  const game: ProjectAssets & ProjectCopy = { ...project, ...t.work.games[project.slug] };

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-background">
      <Navigation />

      <main className="pt-32 pb-24 px-6">
        <div className="max-w-6xl mx-auto">
          {/* Back Link */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <Link
              to={`${localizedPath("/", language)}#work`}
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
              style={{ fontFamily: 'var(--font-body)', fontSize: '0.9375rem' }}
            >
              <ArrowLeft className="w-4 h-4" />
              {language === 'en' ? 'Back to Work' : '返回作品'}
            </Link>
          </motion.div>

          {/* Featured media */}
          {(game.gameplay || game.image) && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mb-12 rounded-lg overflow-hidden"
            >
              {game.gameplay ? (
                <GameplayVideo video={game.gameplay} className="aspect-[1280/638]" />
              ) : (
                <ImageWithFallback
                  src={game.image}
                  alt={game.title}
                  className={`w-full aspect-[21/9] ${
                    game.imageFit === "contain" ? "object-contain bg-muted" : "object-cover"
                  }`}
                />
              )}
            </motion.div>
          )}

          {/* Title & Meta */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-16"
          >
            <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-4 mb-6">
              <h1
                className="text-balance"
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(2.5rem, 6vw, 4rem)',
                  fontWeight: 500,
                  color: 'var(--foreground)'
                }}
              >
                {game.title}
              </h1>
              {game.year && (
                <span className="text-muted-foreground text-lg">{game.year}</span>
              )}
            </div>

            <div className="flex flex-wrap gap-3 mb-8">
              {game.tags.map((tag, index) => (
                <span
                  key={index}
                  className="px-4 py-2 bg-muted text-foreground/70 rounded-full"
                  style={{ fontFamily: 'var(--font-body)', fontSize: '0.875rem' }}
                >
                  {tag}
                </span>
              ))}
            </div>

            <p
              className="text-muted-foreground mb-4"
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '1.125rem',
                lineHeight: '1.7'
              }}
            >
              {game.description}
            </p>

            {game.role && (
              <p
                className="text-foreground/60"
                style={{ fontFamily: 'var(--font-body)', fontSize: '1rem' }}
              >
                <strong>{language === 'en' ? 'Role:' : '角色：'}</strong> {game.role}
              </p>
            )}
            {!game.overview && (
              <p className="text-muted-foreground">{t.work.detailsComingSoon}</p>
            )}
          </motion.div>

          {/* Project Details */}
          {game.overview && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="grid md:grid-cols-2 gap-12 mb-16"
            >
              <div className={game.challenges ? undefined : "md:col-span-2 max-w-3xl"}>
                <h2
                  className="mb-4"
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.5rem',
                    fontWeight: 500,
                    color: 'var(--foreground)'
                  }}
                >
                  {language === 'en' ? 'Overview' : '概述'}
                </h2>
                <div
                  className="text-muted-foreground"
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '1rem',
                    lineHeight: '1.7'
                  }}
                >
                  {renderTextWithLinks(game.overview)}
                </div>

                {/* Full Paper Button - Only for Case Study */}
                {game.slug === 'case-study' && (
                  <Link
                    to={localizedPath("/case-study/full-paper", language)}
                    className="inline-block mt-6 px-6 py-3 bg-foreground text-background rounded-lg hover:bg-foreground/90 transition-colors"
                    style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: '0.9375rem',
                      fontWeight: 500
                    }}
                  >
                    {language === 'en' ? 'Read Full Paper →' : '完整文章 →'}
                  </Link>
                )}
              </div>

              {game.challenges && (
                <div>
                  <h2
                    className="mb-4"
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '1.5rem',
                      fontWeight: 500,
                      color: 'var(--foreground)'
                    }}
                  >
                    {language === 'en' ? 'Challenges' : '挑战'}
                  </h2>
                  <p
                    className="text-muted-foreground"
                    style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: '1rem',
                      lineHeight: '1.7'
                    }}
                  >
                    {game.challenges}
                  </p>
                </div>
              )}

              {game.solution && (
                <div className="md:col-span-2">
                  <h2
                    className="mb-4"
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '1.5rem',
                      fontWeight: 500,
                      color: 'var(--foreground)'
                    }}
                  >
                    {language === 'en' ? 'Solution' : '解决方案'}
                  </h2>
                  <p
                    className="text-muted-foreground"
                    style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: '1rem',
                      lineHeight: '1.7'
                    }}
                  >
                    {game.solution}
                  </p>
                </div>
              )}
            </motion.div>
          )}

          {game.clips && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="grid gap-8 sm:grid-cols-2"
            >
              {game.clips.map((clip) => (
                <figure key={clip.src}>
                  <GameplayVideo video={clip} className="aspect-square" />
                  <figcaption className="mt-3 text-sm text-muted-foreground">
                    {clip.label[language]}
                  </figcaption>
                </figure>
              ))}
            </motion.div>
          )}

          {/* Gallery */}
          {!!game.gallery?.length && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <h2
                className="mb-8"
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.5rem',
                  fontWeight: 500,
                  color: 'var(--foreground)'
                }}
              >
                {language === 'en' ? 'Gallery' : '画廊'}
              </h2>
              <div className="grid md:grid-cols-2 gap-8">
                {game.gallery.map((img, index) => (
                  <div key={index} className="rounded-lg overflow-hidden">
                    <ImageWithFallback
                      src={img}
                      alt={`${game.title} screenshot ${index + 1}`}
                      className="w-full aspect-video object-cover"
                    />
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="relative border-t border-border mt-24">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <p
              className="text-muted-foreground"
              style={{ fontFamily: 'var(--font-body)', fontSize: '0.9375rem' }}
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
  );
}
