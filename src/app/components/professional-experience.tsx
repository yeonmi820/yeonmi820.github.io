import { motion } from "motion/react";
import { useLanguage } from "../contexts/LanguageContext";
import { translations } from "../translations";

export function ProfessionalExperience() {
  const { language } = useLanguage();
  const { title, samsung } = translations[language].experience;

  return (
    <section id="experience" className="relative scroll-mt-12 px-6 py-24" aria-labelledby="experience-title">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          id="experience-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
          style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2rem, 6vw, 3.5rem)" }}
        >
          {title}
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="max-w-4xl border-t border-border pt-6"
        >
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-2 sm:gap-6">
            <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.5rem" }}>
              {samsung.company}
            </h3>
            <p className="text-muted-foreground text-[0.9375rem]">{samsung.period}</p>
          </div>
          <p className="mt-2 text-muted-foreground">{samsung.role} · {samsung.location}</p>
          <p className="mt-6 text-foreground/80 text-[1.0625rem] leading-[1.7]">{samsung.summary}</p>
          <ul className="mt-4 ml-5 list-disc space-y-2 text-foreground/80 leading-relaxed">
            {samsung.responsibilities.map((responsibility) => <li key={responsibility}>{responsibility}</li>)}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
