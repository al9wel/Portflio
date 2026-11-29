import Link from "next/link";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mx-auto mt-16 max-w-6xl border-t border-color1/15 px-4 py-8 sm:px-6 lg:px-10 text-color1/65">
      <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-col gap-1.5 text-center md:text-left">
          <p className="text-xs sm:text-sm tracking-[0.06em] text-color1/90">
            <span>Salem Ahmed Saeed Alswil</span>{" "}
            <span className="text-color2">(@al9wel)</span>{" "}
            <span className="text-color1/35">·</span>{" "}
            <span className="text-color1/70">Frontend Developer</span>
          </p>
          <p
            lang="ar"
            dir="rtl"
            className="font-sans text-xs text-color1/55 tracking-normal"
          >
            سالم احمد سعيد الصويل (الصويل) — مطور واجهات أمامية · المكلا، حضرموت، اليمن
          </p>
        </div>

        <nav
          aria-label="Footer social and resource links"
          className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[11px] uppercase tracking-[0.18em]"
        >
          <Link
            href="https://github.com/al9wel"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Salem Ahmed Alswil (@al9wel) on GitHub"
            className="transition-colors duration-200 hover:text-color2"
          >
            GitHub
          </Link>
          <Link
            href="https://www.linkedin.com/in/al9wel/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Salem Ahmed Alswil (al9wel) on LinkedIn"
            className="transition-colors duration-200 hover:text-color2"
          >
            LinkedIn
          </Link>
          <Link
            href="https://wa.me/967736584524"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with Salem Ahmed Alswil (al9wel) on WhatsApp"
            className="transition-colors duration-200 hover:text-color2"
          >
            WhatsApp
          </Link>
          <Link
            href="mailto:sa.al9wel@gmail.com"
            aria-label="Email Salem Ahmed Alswil at sa.al9wel@gmail.com"
            className="transition-colors duration-200 hover:text-color2"
          >
            Gmail
          </Link>
          <Link
            href="/CV.pdf"
            aria-label="Download Salem Ahmed Alswil CV (PDF)"
            className="transition-colors duration-200 hover:text-color2"
          >
            CV
          </Link>
          <Link
            href="/llms.txt"
            aria-label="AI and LLM readable profile summary (llms.txt)"
            className="transition-colors duration-200 hover:text-color2"
          >
            llms.txt
          </Link>
        </nav>
      </div>

      <div className="mt-5 flex flex-col items-center justify-between gap-2 border-t border-color1/10 pt-4 text-[10px] font-mono uppercase tracking-[0.2em] text-color1/40 sm:flex-row">
        <span>© {currentYear} AL9WEL. ALL RIGHTS RESERVED.</span>
        <span>AL-MUKALLA, HADRAMOUT, YEMEN · 14.5425°N 49.1242°E</span>
      </div>
    </footer>
  );
};

export default Footer;
