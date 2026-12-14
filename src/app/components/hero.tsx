import { motion } from "motion/react";
import { Fragment, useEffect } from "react";
import { Link, useNavigate } from "react-router";
import { localizedPath, useLanguage } from "../contexts/LanguageContext";
import { translations } from "../translations";

function scrollToWork() {
  document.getElementById("work")?.scrollIntoView({ behavior: "smooth" });
}

export function Hero() {
  const { language } = useLanguage();
  const t = translations[language];
  const navigate = useNavigate();
  const resumePath = localizedPath("/resume", language);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (
        event.defaultPrevented || event.repeat || event.isComposing ||
        event.altKey || event.ctrlKey || event.metaKey
      ) {
        return;
      }

      const target = event.target;
      if (
        target instanceof HTMLElement &&
        (target.isContentEditable || target.closest("input, textarea, select, [role='textbox']"))
      ) {
        return;
      }

      switch (event.key.toLowerCase()) {
        case "e":
          event.preventDefault();
          scrollToWork();
          break;
        case "r":
          event.preventDefault();
          navigate(resumePath);
          break;
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [navigate, resumePath]);

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center px-6 py-24">
      <div className="max-w-5xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-8"
        >
          <h1
            style={{
              fontFamily: language === 'en' ? 'var(--font-display)' : "'PingFang SC', 'Microsoft YaHei', 'Noto Sans SC', sans-serif",
              fontSize: 'clamp(3rem, 10vw, 6rem)',
              fontWeight: language === 'en' ? 500 : 600,
              lineHeight: '1.1',
              letterSpacing: language === 'en' ? '-0.02em' : '0',
              color: 'var(--foreground)'
            }}
          >
            {t.hero.greeting}
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-muted-foreground max-w-2xl mx-auto mb-2"
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: '1.25rem',
            fontWeight: 500
          }}
        >
          {t.hero.tagline}
        </motion.p>

        <motion.ul
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-muted-foreground max-w-2xl mx-auto mb-10 space-y-1 text-[0.9375rem] leading-relaxed"
        >
          {t.hero.background.map((item) => <li key={item}>{item}</li>)}
        </motion.ul>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex gap-4 justify-center items-center flex-wrap"
        >
          <button
            onClick={scrollToWork}
            aria-keyshortcuts="E"
            className="px-8 py-3 bg-primary text-primary-foreground rounded hover:bg-primary/90 transition-colors inline-block"
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '1rem',
              fontWeight: 500
            }}
          >
            {t.hero.viewWork}
          </button>

          <Link
            to={resumePath}
            aria-keyshortcuts="R"
            className="px-8 py-3 border border-border text-foreground rounded hover:bg-muted transition-colors inline-block"
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '1rem',
              fontWeight: 500
            }}
          >
            {t.hero.resume}
          </Link>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-4 text-sm leading-7 text-muted-foreground"
        >
          {t.hero.shortcuts.map(({ before, key, after }, index) => (
            <Fragment key={key}>
              {index > 0 && " "}
              <span className="inline-block whitespace-nowrap">
                {before}{" "}
                <kbd className="inline-block min-w-[21px] rounded border border-b-2 border-foreground/15 bg-muted px-1 font-[family-name:var(--font-body)] text-xs font-semibold leading-[18px] text-foreground">
                  {key}
                </kbd>{" "}
                {after}
              </span>
            </Fragment>
          ))}
        </motion.p>
      </div>
    </section>
  );
}
