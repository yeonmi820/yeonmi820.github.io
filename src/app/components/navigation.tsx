import { motion } from "motion/react";
import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { localizedPath, useLanguage } from "../contexts/LanguageContext";
import { translations } from "../translations";
import { Languages } from "lucide-react";

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const isHomePage = ["/", "/cn", "/cn/"].includes(location.pathname);
  const { language, toggleLanguage } = useLanguage();
  const t = translations[language];
  const homePath = localizedPath("/", language);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-background/80 backdrop-blur-sm border-b border-border'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 sm:py-6">
        <div className="flex flex-wrap justify-between items-center gap-x-4 gap-y-2">
          <Link
            to={homePath}
            className="shrink-0"
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '1.25rem',
              fontWeight: 500,
              color: 'var(--foreground)'
            }}
          >
            {t.nav.portfolio}
          </Link>

          <div className="flex flex-wrap gap-x-2 gap-y-2 items-center text-sm sm:gap-x-6 sm:text-base lg:gap-x-8">
            {isHomePage ? (
              <>
                {[
                  { name: t.nav.work, id: 'work' },
                  { name: t.nav.about, id: 'about' },
                  { name: t.nav.experience, id: 'experience' }
                ].map((item) => (
                  <button
                    key={item.name}
                    onClick={() => scrollToSection(item.id)}
                    className="text-sm sm:text-base text-muted-foreground hover:text-foreground transition-colors"
                    style={{
                      fontFamily: 'var(--font-body)',
                      fontWeight: 400
                    }}
                  >
                    {item.name}
                  </button>
                ))}
                <Link
                  to={localizedPath("/resume", language)}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontWeight: 400
                  }}
                >
                  {t.nav.resume}
                </Link>
              </>
            ) : (
              <Link
                to={homePath}
                className="text-muted-foreground hover:text-foreground transition-colors"
                style={{
                  fontFamily: 'var(--font-body)',
                  fontWeight: 400
                }}
              >
                {t.nav.home}
              </Link>
            )}

            <button
              onClick={() => {
                const nextLanguage = language === "en" ? "zh" : "en";
                toggleLanguage();
                navigate(localizedPath(location.pathname, nextLanguage));
              }}
              className="text-sm sm:text-base text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1 sm:gap-2 sm:ml-2"
              style={{
                fontFamily: 'var(--font-body)',
                fontWeight: 400
              }}
            >
              <Languages className="w-4 h-4" />
              {language === 'en' ? 'CN' : 'EN'}
            </button>
          </div>
        </div>
      </div>
    </motion.nav>
  );
}
