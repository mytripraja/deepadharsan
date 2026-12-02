import { useState } from "react";

const ArrowUpRight = ({ size = 18 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M5 19 19 5M8 5h11v11" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const ArrowRight = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M5 12h14m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const capabilities = [
  {
    number: "01",
    title: "Account Management",
    text: "Building high-trust client partnerships through clear communication, proactive service, and a deep understanding of business goals.",
    skills: ["Portfolio strategy", "Client retention", "B2B relations"],
  },
  {
    number: "02",
    title: "Data & Reporting",
    text: "Turning fragmented performance data into focused reporting and insights that make the next business decision easier.",
    skills: ["KPI tracking", "Performance analysis", "Financial modelling"],
  },
  {
    number: "03",
    title: "Growth Strategy",
    text: "Connecting marketing activity, commercial priorities, and customer needs to create practical plans that move the business forward.",
    skills: ["Campaign strategy", "Budget optimization", "Revenue growth"],
  },
];

const outcomes = [
  { value: "95%", label: "Client management" },
  { value: "90%", label: "Strategic planning" },
  { value: "85%", label: "Data analytics" },
  { value: "80%", label: "Budget optimization" },
];

const experience = [
  {
    role: "Account Manager",
    focus: "Client growth & partnerships",
    text: "Managing client portfolios, strengthening relationships, and identifying commercial opportunities through strategic consulting and consistent delivery.",
  },
  {
    role: "Operations Analyst",
    focus: "Performance & efficiency",
    text: "Improving workflows through KPI tracking, reporting systems, and data-led recommendations that support more efficient operations.",
  },
  {
    role: "Marketing Coordinator",
    focus: "Campaigns & brand",
    text: "Coordinating multi-channel campaigns, aligning stakeholders, and translating strategy into clear, measurable execution.",
  },
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="min-h-screen overflow-hidden bg-[#f2f0e9] text-[#171915]">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-black/10 bg-[#f2f0e9]/90 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 md:h-[76px] md:px-10 lg:px-16">
          <a href="#top" className="group flex items-center gap-3" onClick={closeMenu}>
            <span className="flex size-9 items-center justify-center rounded-full bg-[#171915] text-xs font-semibold text-white transition-transform group-hover:rotate-12">
              DR
            </span>
            <span className="hidden text-sm font-semibold tracking-[-0.02em] sm:block">Deepadharshan Rajavel</span>
          </a>

          <nav className="hidden items-center gap-8 md:flex" aria-label="Primary navigation">
            {["About", "Expertise", "Experience"].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="nav-link text-sm text-black/65">
                {item}
              </a>
            ))}
          </nav>

          <a href="#contact" className="hidden items-center gap-2 rounded-full bg-[#171915] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#344c3d] md:flex">
            Let&apos;s talk <ArrowUpRight size={16} />
          </a>

          <button
            className="relative z-10 flex size-10 items-center justify-center rounded-full border border-black/15 md:hidden"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            <span className="sr-only">Menu</span>
            <span className={`absolute h-px w-4 bg-current transition ${menuOpen ? "rotate-45" : "-translate-y-1"}`} />
            <span className={`absolute h-px w-4 bg-current transition ${menuOpen ? "-rotate-45" : "translate-y-1"}`} />
          </button>
        </div>

        {menuOpen && (
          <nav className="absolute inset-x-0 top-16 flex flex-col gap-5 border-b border-black/10 bg-[#f2f0e9] px-5 py-8 shadow-xl md:hidden">
            {["About", "Expertise", "Experience", "Contact"].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu} className="text-3xl font-medium tracking-[-0.04em]">
                {item}
              </a>
            ))}
          </nav>
        )}
      </header>

      <main id="top">
        <section className="relative mx-auto flex min-h-[100svh] max-w-[1440px] flex-col justify-center px-5 pb-8 pt-24 sm:min-h-[820px] sm:justify-end sm:pb-12 md:min-h-screen md:px-10 md:pb-16 md:pt-36 lg:px-16">
          <div className="pointer-events-none absolute right-[-45%] top-20 size-[420px] rounded-full bg-[#d3ff43]/55 blur-[100px] sm:right-[-15%] sm:size-[520px] md:right-[-5%] md:size-[700px] md:blur-[120px]" />
          <div className="relative w-full">
            <div className="mb-8 flex flex-col gap-5 sm:mb-12 md:mb-16 md:flex-row md:items-end md:justify-between">
              <p className="order-2 max-w-sm text-[0.95rem] leading-relaxed text-black/60 sm:order-1 sm:text-base">
                Strategic account manager turning client relationships, analytics, and marketing insight into measurable business growth.
              </p>
              <div className="order-1 flex items-center gap-3 text-[0.65rem] font-semibold uppercase tracking-[0.16em] sm:order-2 sm:text-xs">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#587b62] opacity-60" />
                  <span className="relative inline-flex size-2 rounded-full bg-[#587b62]" />
                </span>
                Available for opportunities
              </div>
            </div>

            <h1 className="hero-title text-[15.25vw] font-medium uppercase leading-[0.82] tracking-[-0.06em] sm:text-[15vw] sm:leading-[0.78] sm:tracking-[-0.075em] md:text-[12.5vw] md:tracking-[-0.085em] lg:text-[10.8rem]">
              <span className="block">Clarity</span>
              <span className="block text-[#587b62] sm:ml-[8vw] md:ml-[14vw]">creates</span>
              <span className="block">momentum.</span>
            </h1>

            <div className="mt-8 flex flex-col gap-5 border-t border-black/15 pt-5 sm:mt-12 sm:flex-row sm:items-center sm:justify-between md:mt-16 md:pt-6">
              <p className="font-display text-base tracking-[-0.03em] sm:text-xl">Account Management · Analytics · Strategy</p>
              <a href="#about" className="inline-flex items-center gap-3 text-sm font-semibold">
                Explore my work
                <span className="flex size-10 items-center justify-center rounded-full border border-black/20 transition hover:bg-black hover:text-white">
                  <ArrowRight />
                </span>
              </a>
            </div>
          </div>
        </section>

        <section id="about" className="bg-[#171915] text-white">
          <div className="mx-auto grid max-w-[1440px] gap-10 px-5 py-20 sm:py-24 md:px-10 md:py-32 lg:grid-cols-[0.8fr_2fr] lg:px-16 lg:py-40">
            <div>
              <p className="section-label text-white/45">About / 01</p>
              <div className="mt-10 hidden h-32 w-px bg-white/20 lg:block" />
            </div>
            <div>
              <h2 className="max-w-5xl text-[2.35rem] font-medium leading-[1.08] tracking-[-0.05em] sm:text-6xl lg:text-[5.2rem]">
                I bridge the gap between <span className="text-[#d3ff43]">complex data</span> and confident business decisions.
              </h2>
              <div className="mt-10 grid gap-6 border-t border-white/15 pt-7 sm:mt-14 sm:gap-8 sm:pt-8 md:grid-cols-2 md:gap-16">
                <p className="text-base leading-relaxed text-white/65 sm:text-lg">
                  I&apos;m an analytical, results-driven Account Manager focused on building lasting client relationships and creating systems that keep teams aligned.
                </p>
                <p className="text-base leading-relaxed text-white/65 sm:text-lg">
                  My approach combines commercial thinking with detail-oriented execution—from interpreting performance trends to shaping integrated marketing solutions.
                </p>
              </div>
              <div className="mt-10 flex flex-wrap gap-2.5 sm:mt-14 sm:gap-3">
                {["Strategy", "Analytics", "Leadership", "Client success"].map((item) => (
                  <span key={item} className="rounded-full border border-white/20 px-5 py-2.5 text-sm text-white/75">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="expertise" className="mx-auto max-w-[1440px] px-5 py-20 sm:py-24 md:px-10 md:py-32 lg:px-16 lg:py-40">
          <div className="mb-12 flex flex-col gap-6 sm:mb-16 sm:gap-8 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="section-label">Expertise / 02</p>
              <h2 className="mt-5 text-[2.75rem] font-medium leading-none tracking-[-0.055em] sm:mt-6 sm:text-7xl">Where I add value.</h2>
            </div>
            <p className="max-w-sm text-base leading-relaxed text-black/55">
              A multidisciplinary toolkit for creating stronger partnerships and more effective business operations.
            </p>
          </div>

          <div className="border-t border-black/20">
            {capabilities.map((item) => (
              <article key={item.number} className="capability-row group grid gap-4 border-b border-black/20 py-8 sm:gap-5 sm:py-9 md:grid-cols-[80px_0.8fr_1fr] md:gap-10 md:py-12">
                <span className="text-xs font-medium text-black/40 sm:text-sm">{item.number}</span>
                <h3 className="text-3xl font-medium tracking-[-0.04em] transition-transform group-hover:translate-x-2 md:text-4xl">{item.title}</h3>
                <div>
                  <p className="max-w-xl leading-relaxed text-black/60">{item.text}</p>
                  <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
                    {item.skills.map((skill) => (
                      <span key={skill} className="text-xs font-semibold uppercase tracking-[0.12em] text-[#587b62]">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="bg-[#d3ff43]">
          <div className="mx-auto max-w-[1440px] px-5 py-16 sm:py-20 md:px-10 md:py-24 lg:px-16">
            <p className="section-label">Core strengths</p>
            <div className="mt-8 grid grid-cols-1 gap-px bg-black/20 min-[420px]:grid-cols-2 sm:mt-10 md:grid-cols-4">
              {outcomes.map((item) => (
                <div key={item.label} className="bg-[#d3ff43] py-6 pr-4 min-[420px]:py-8 md:py-10">
                  <div className="text-4xl font-medium tracking-[-0.06em] min-[420px]:text-5xl md:text-7xl">{item.value}</div>
                  <div className="mt-3 text-sm font-semibold text-black/55">{item.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="experience" className="mx-auto max-w-[1440px] px-5 py-20 sm:py-24 md:px-10 md:py-32 lg:px-16 lg:py-40">
          <div className="grid gap-10 sm:gap-14 lg:grid-cols-[0.8fr_2fr]">
            <div>
              <p className="section-label">Experience / 03</p>
              <h2 className="mt-5 text-[2.75rem] font-medium leading-none tracking-[-0.055em] sm:mt-6 sm:text-6xl">A rounded perspective.</h2>
            </div>
            <div className="border-t border-black/20">
              {experience.map((item, index) => (
                <article key={item.role} className="grid gap-5 border-b border-black/20 py-8 sm:py-9 md:grid-cols-[1fr_1.4fr] md:gap-12 md:py-12">
                  <div>
                    <span className="text-xs font-semibold text-[#587b62]">0{index + 1}</span>
                    <h3 className="mt-3 text-3xl font-medium tracking-[-0.04em]">{item.role}</h3>
                    <p className="mt-2 text-sm text-black/45">{item.focus}</p>
                  </div>
                  <p className="self-end text-base leading-relaxed text-black/60 sm:text-lg">{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="bg-[#344c3d] text-white">
          <div className="mx-auto max-w-[1440px] px-5 pb-7 pt-20 sm:pb-8 sm:pt-24 md:px-10 md:pt-32 lg:px-16 lg:pt-40">
            <p className="section-label text-white/50">Contact / 04</p>
            <div className="mt-7 flex flex-col gap-10 border-b border-white/20 pb-16 sm:mt-8 sm:gap-12 sm:pb-20 md:pb-28">
              <h2 className="max-w-5xl text-[3.15rem] font-medium leading-[0.94] tracking-[-0.065em] sm:text-8xl lg:text-[8.5rem]">
                Let&apos;s build what&apos;s next.
              </h2>
              <a
                href="mailto:contactdeepadharsan@gmail.com"
                className="group flex max-w-full items-center gap-2 border-b border-[#d3ff43] pb-2 text-sm text-[#d3ff43] sm:w-fit sm:gap-3 sm:text-2xl"
              >
                contactdeepadharsan@gmail.com
                <span className="shrink-0 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"><ArrowUpRight size={20} /></span>
              </a>
            </div>

            <footer className="flex flex-col gap-6 py-7 text-sm text-white/55 sm:flex-row sm:items-center sm:justify-between sm:gap-8 sm:py-8">
              <p>© 2026 Deepadharshan Rajavel</p>
              <div className="flex flex-wrap gap-x-5 gap-y-3 sm:gap-6">
                <a className="footer-link" href="https://www.linkedin.com/in/deepadharsan-rajavel-145929292/" target="_blank" rel="noreferrer">LinkedIn</a>
                <a className="footer-link" href="https://x.com/deepadharsanr" target="_blank" rel="noreferrer">X / Twitter</a>
                <a className="footer-link" href="#top">Back to top ↑</a>
              </div>
            </footer>
          </div>
        </section>
      </main>
    </div>
  );
}
