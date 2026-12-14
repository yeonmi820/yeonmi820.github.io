import { motion, useReducedMotion } from "motion/react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Link } from "react-router";
import { useState } from "react";
import { localizedPath, useLanguage } from "../contexts/LanguageContext";
import type { ProjectAssets, ProjectCopy } from "../projects";
import { translations } from "../translations";

interface GameCardProps {
  game: ProjectAssets & ProjectCopy;
  index: number;
}

export function GameCard({ game, index }: GameCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const reduceMotion = useReducedMotion();
  const { language } = useLanguage();
  const workPath = localizedPath(`/work/${game.slug}`, language);
  const hoverImage = isHovered ? game.hoverImage : undefined;
  const image = hoverImage ?? game.coverImage ?? game.image;
  const showFullImage = !hoverImage && (Boolean(game.coverImage) || game.imageFit === "contain");

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Link to={workPath} className="block" aria-label={game.title}>
        <div className="mb-6 overflow-hidden rounded relative">
          <motion.div
            className="relative"
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.4 }}
          >
            {image ? (
              <ImageWithFallback
                src={image}
                alt={game.title}
                className={`w-full aspect-[4/3] transition-opacity duration-500 ${
                  showFullImage ? "object-contain bg-muted" : "object-cover"
                }`}
              />
            ) : (
              <div className="w-full aspect-[4/3] grid place-items-center bg-muted px-4 text-center text-muted-foreground text-sm">
                {translations[language].work.detailsComingSoon}
              </div>
            )}
            {isHovered && game.hoverVideo && !reduceMotion && (
              <video
                src={game.hoverVideo}
                autoPlay
                muted
                loop
                playsInline
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity"
                onPlaying={(event) => event.currentTarget.classList.remove("opacity-0")}
              />
            )}
          </motion.div>
        </div>
      </Link>

      <div className="space-y-3">
        <div className="flex items-baseline justify-between gap-4">
          <Link to={workPath}>
            <h3
              className="hover:text-foreground/70 transition-colors cursor-pointer"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.5rem',
                fontWeight: 500,
                color: 'var(--foreground)'
              }}
            >
              {game.title}
            </h3>
          </Link>
          {game.year && (
            <span className="text-muted-foreground shrink-0 text-sm">{game.year}</span>
          )}
        </div>

        <p
          className="text-muted-foreground"
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: '1rem',
            lineHeight: '1.6'
          }}
        >
          {game.description}
        </p>

        {game.role && (
          <p className="text-foreground/60 mb-1 pt-2 text-sm">
            {game.role}
          </p>
        )}

        <div className="flex flex-wrap gap-2 pt-1">
          {game.tags.map((tag, tagIndex) => (
            <span
              key={tagIndex}
              className="px-3 py-1 bg-muted text-foreground/70 rounded-full"
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.8125rem'
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
