import { useEffect, useRef, useState } from "react";

// ─── Utility ────────────────────────────────────────────────────────────────
function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, visible };
}

// ─── Terminal Typewriter ─────────────────────────────────────────────────────
function TerminalHero() {
  const lines = [
    { prompt: true, text: "cat whoami.json" },
    { prompt: false, text: "{" },
    { prompt: false, text: '  "name":  "Sofyan Ahmed Saber Mahmoud",' },
    { prompt: false, text: '  "alias": "BotrosDev",' },
    { prompt: false, text: '  "age":   20,' },
    { prompt: false, text: '  "os":    "Arch Linux + Hyprland",' },
    { prompt: false, text: '  "loves": ["QML", "C++", "JavaScript"],' },
    { prompt: false, text: '  "wip":   "MumbleOS",' },
    { prompt: false, text: '  "eta":   "2030 or beyond"' },
    { prompt: false, text: "}" },
    { prompt: true, text: "" },
  ];

  const [shown, setShown] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (shown >= lines.length) { setDone(true); return; }
    const line = lines[shown];
    const speed = line.prompt ? 45 : 8;
    if (charIdx < line.text.length) {
      const t = setTimeout(() => setCharIdx((c) => c + 1), speed);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => { setShown((s) => s + 1); setCharIdx(0); }, line.prompt ? 300 : 40);
    return () => clearTimeout(t);
  });

  const rendered = lines.slice(0, shown + 1).map((l, i) => {
    const text = i < shown ? l.text : l.text.slice(0, charIdx);
    const isLast = i === shown;
    return (
      <div key={i} className="flex items-start gap-0 leading-6">
        {l.prompt && (
          <span className="mr-2 select-none">
            <span className="text-green-400">sofyan</span>
            <span className="text-slate-500">@</span>
            <span className="text-cyan-400">botros</span>
            <span className="text-slate-500">:</span>
            <span className="text-purple-400">~</span>
            <span className="text-slate-400">$</span>
            <span className="text-slate-300"> </span>
          </span>
        )}
        <span className={l.prompt ? "text-white" : getLineColor(i, lines)}>
          {text}
          {isLast && !done && (
            <span className="ml-0.5 inline-block w-2 h-4 bg-green-400 animate-pulse align-middle" />
          )}
        </span>
      </div>
    );
  });

  return <div className="font-mono text-sm space-y-0.5">{rendered}</div>;
}

function getLineColor(i: number, lines: { prompt: boolean; text: string }[]) {
  const text = lines[i]?.text ?? "";
  if (text === "{" || text === "}") return "text-yellow-300";
  if (text.startsWith('  "name"') || text.startsWith('  "alias"')) return "text-slate-200";
  if (text.includes('"wip"') || text.includes('"eta"')) return "text-orange-300";
  if (text.includes('"loves"')) return "text-pink-300";
  return "text-slate-300";
}

// ─── Nav ─────────────────────────────────────────────────────────────────────
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const links = ["about", "projects", "academy", "games", "contact"];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#0a0e1a]/90 backdrop-blur-xl border-b border-white/5 shadow-2xl shadow-black/40"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#hero" className="font-mono font-bold text-lg group flex items-center gap-2">
          <span className="text-green-400 group-hover:text-green-300 transition-colors">❯</span>
          <span className="text-white">BotrosDev</span>
          <span className="text-slate-500 text-sm font-normal hidden sm:inline">_</span>
        </a>
        {/* Desktop */}
        <div className="hidden md:flex items-center gap-1">
          {links.map((l) => (
            <a
              key={l}
              href={`#${l}`}
              className="px-3 py-1.5 text-sm font-mono text-slate-400 hover:text-green-400 transition-colors duration-200 rounded hover:bg-white/5"
            >
              ~/{l}
            </a>
          ))}
          <a
            href="#contact"
            className="ml-4 px-4 py-1.5 text-sm font-mono bg-green-500/10 border border-green-500/30 text-green-400 rounded hover:bg-green-500/20 hover:border-green-400/50 transition-all duration-200"
          >
            hire me
          </a>
        </div>
        {/* Mobile burger */}
        <button
          className="md:hidden text-slate-400 hover:text-white p-2"
          onClick={() => setOpen(!open)}
        >
          <div className="space-y-1.5">
            <span className={`block w-6 h-0.5 bg-current transition-all duration-300 ${open ? "rotate-45 translate-y-2" : ""}`} />
            <span className={`block w-6 h-0.5 bg-current transition-all duration-300 ${open ? "opacity-0" : ""}`} />
            <span className={`block w-6 h-0.5 bg-current transition-all duration-300 ${open ? "-rotate-45 -translate-y-2" : ""}`} />
          </div>
        </button>
      </div>
      {open && (
        <div className="md:hidden bg-[#0a0e1a]/95 backdrop-blur-xl border-t border-white/5 px-6 py-4 space-y-2">
          {links.map((l) => (
            <a
              key={l}
              href={`#${l}`}
              onClick={() => setOpen(false)}
              className="block px-3 py-2 font-mono text-sm text-slate-400 hover:text-green-400 transition-colors"
            >
              ~/{l}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}

// ─── Section Header ───────────────────────────────────────────────────────────
function SectionHeader({ prompt, title }: { prompt: string; title: string }) {
  const { ref, visible } = useInView();
  return (
    <div
      ref={ref}
      className={`mb-12 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
    >
      <p className="font-mono text-sm text-green-400 mb-1">{prompt}</p>
      <h2 className="font-mono text-3xl md:text-4xl font-bold text-white">
        {title}
        <span className="text-green-400 animate-pulse">_</span>
      </h2>
      <div className="mt-4 h-px bg-gradient-to-r from-green-500/50 via-cyan-500/20 to-transparent" />
    </div>
  );
}

// ─── Skill Badge ──────────────────────────────────────────────────────────────
const SKILL_COLORS: Record<string, string> = {
  QML: "border-cyan-500/40 text-cyan-300 bg-cyan-500/10",
  "C++": "border-blue-500/40 text-blue-300 bg-blue-500/10",
  JavaScript: "border-yellow-500/40 text-yellow-300 bg-yellow-500/10",
  Python: "border-green-500/40 text-green-300 bg-green-500/10",
  "HTML / CSS": "border-orange-500/40 text-orange-300 bg-orange-500/10",
  "C#": "border-purple-500/40 text-purple-300 bg-purple-500/10",
  Quickshell: "border-pink-500/40 text-pink-300 bg-pink-500/10",
  Hyprland: "border-indigo-500/40 text-indigo-300 bg-indigo-500/10",
  "Arch Linux": "border-slate-500/40 text-slate-300 bg-slate-500/10",
};

function SkillBadge({ name }: { name: string }) {
  const cls = SKILL_COLORS[name] ?? "border-white/20 text-white/70 bg-white/5";
  return (
    <span className={`font-mono text-xs px-3 py-1.5 rounded-full border ${cls} transition-all duration-200 hover:scale-105 cursor-default`}>
      {name}
    </span>
  );
}

// ─── About ───────────────────────────────────────────────────────────────────
function About() {
  const { ref, visible } = useInView();
  const cards = [
    {
      label: "// background",
      text: "I'm a 20-year-old developer from Egypt with a deep obsession for Linux desktop environments, QML, and building things that look and behave differently. I run Arch Linux with Hyprland and I'm working solo on MumbleOS — a full Linux distribution I'm building from scratch.",
    },
    {
      label: "// what drives me",
      text: "QML is where I live. Putting QML, C++, and JavaScript together to craft expressive, fast desktop interfaces is what gets me going. I built Mumbl3-Shell — a Frieren-themed Quickshell config for Hyprland that's getting real attention in the community. Not a fork. Pure QML from scratch.",
    },
    {
      label: "// mumbleos",
      text: "A Linux distro built solo, from the ground up. Carries the full Mumble aesthetic — clean, customizable, opinionated. Not a respin of anything. A real distribution. Progress is slow because it's just me, but it's moving. Expected sometime around 2030 or later.",
    },
  ];

  const skills = ["QML", "C++", "JavaScript", "Python", "HTML / CSS", "C#", "Quickshell", "Hyprland", "Arch Linux"];

  return (
    <section id="about" className="py-24 max-w-6xl mx-auto px-6">
      <SectionHeader prompt="~/about $" title="about.md" />
      <div
        ref={ref}
        className={`grid md:grid-cols-3 gap-5 transition-all duration-700 delay-150 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
      >
        {cards.map((c, i) => (
          <div
            key={i}
            className="group relative bg-white/[0.03] border border-white/8 rounded-2xl p-6 hover:bg-white/[0.06] hover:border-green-500/20 transition-all duration-300"
            style={{ transitionDelay: `${i * 80}ms` }}
          >
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-green-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <p className="font-mono text-xs text-green-400 mb-3">{c.label}</p>
            <p className="text-slate-300 text-sm leading-7">{c.text}</p>
          </div>
        ))}
        <div className="md:col-span-3 bg-white/[0.03] border border-white/8 rounded-2xl p-6 hover:border-white/15 transition-all duration-300">
          <p className="font-mono text-xs text-green-400 mb-4">// stack</p>
          <div className="flex flex-wrap gap-2">
            {skills.map((s) => <SkillBadge key={s} name={s} />)}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Projects ─────────────────────────────────────────────────────────────────
function Projects() {
  const { ref, visible } = useInView();
  const projects = [
    {
      name: "MumbleOS",
      status: "in progress",
      statusColor: "text-orange-400 bg-orange-500/10 border-orange-500/30",
      dot: "bg-orange-400",
      desc: "A full Linux distribution built solo from the ground up. Carrying the Mumble aesthetic — clean, customizable, and opinionated. Not a respin. A real distro.",
      tags: ["Linux", "C++", "QML", "Systems"],
      icon: "🐧",
      link: null,
    },
    {
      name: "Mumbl3-Shell",
      status: "shipped",
      statusColor: "text-green-400 bg-green-500/10 border-green-500/30",
      dot: "bg-green-400",
      desc: "A Frieren-themed Quickshell configuration for Hyprland. Pure QML from scratch — not a fork. Getting real attention in the community.",
      tags: ["QML", "Quickshell", "Hyprland", "Desktop"],
      icon: "◈",
      link: null,
    },
    {
      name: "Mumble Academy",
      status: "active",
      statusColor: "text-cyan-400 bg-cyan-500/10 border-cyan-500/30",
      dot: "bg-cyan-400",
      desc: "An online coding academy teaching C++, QML, Python, JavaScript, HTML/CSS, and C#/Unity. Enrollments via WhatsApp and Facebook.",
      tags: ["Education", "C++", "QML", "Python"],
      icon: "🎓",
      link: "#academy",
    },
    {
      name: "Blub's Paper World",
      status: "shipped",
      statusColor: "text-green-400 bg-green-500/10 border-green-500/30",
      dot: "bg-green-400",
      desc: "Flagship game title under the Mumble label. Most downloaded release with 2,219+ downloads and counting.",
      tags: ["C#", "Unity", "Game Dev"],
      icon: "🎮",
      link: "#games",
    },
  ];

  return (
    <section id="projects" className="py-24 max-w-6xl mx-auto px-6">
      <SectionHeader prompt="~/projects $" title="ls -la" />
      <div
        ref={ref}
        className={`grid md:grid-cols-2 gap-5 transition-all duration-700 delay-100 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
      >
        {projects.map((p, i) => (
          <div
            key={i}
            className="group relative bg-white/[0.03] border border-white/8 rounded-2xl p-6 hover:bg-white/[0.06] hover:border-white/15 transition-all duration-300 overflow-hidden"
            style={{ transitionDelay: `${i * 60}ms` }}
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-green-500/5 to-transparent rounded-2xl" />
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <span className="text-2xl">{p.icon}</span>
                <h3 className="font-mono font-semibold text-white text-lg">{p.name}</h3>
              </div>
              <span className={`flex items-center gap-1.5 text-xs font-mono px-2.5 py-1 rounded-full border ${p.statusColor}`}>
                <span className={`w-1.5 h-1.5 rounded-full ${p.dot} animate-pulse`} />
                {p.status}
              </span>
            </div>
            <p className="text-slate-400 text-sm leading-6 mb-4">{p.desc}</p>
            <div className="flex flex-wrap gap-2">
              {p.tags.map((t) => (
                <span key={t} className="text-xs font-mono text-slate-500 bg-white/5 px-2.5 py-1 rounded-md border border-white/8">
                  {t}
                </span>
              ))}
            </div>
            {p.link && (
              <a
                href={p.link}
                className="mt-4 inline-flex items-center gap-1 text-xs font-mono text-green-400 hover:text-green-300 transition-colors"
              >
                view more →
              </a>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

// ─── Academy ─────────────────────────────────────────────────────────────────
function Academy() {
  const { ref, visible } = useInView();
  const courses = [
    { icon: "⚙", name: "C++", sub: "systems · performance", color: "from-blue-500/20 to-blue-600/5 border-blue-500/20 hover:border-blue-400/40 text-blue-300" },
    { icon: "◈", name: "QML", sub: "Qt · desktop UI", color: "from-cyan-500/20 to-cyan-600/5 border-cyan-500/20 hover:border-cyan-400/40 text-cyan-300" },
    { icon: "🐍", name: "Python", sub: "scripting · automation", color: "from-green-500/20 to-green-600/5 border-green-500/20 hover:border-green-400/40 text-green-300" },
    { icon: "⟨/⟩", name: "HTML & CSS", sub: "web fundamentals", color: "from-orange-500/20 to-orange-600/5 border-orange-500/20 hover:border-orange-400/40 text-orange-300" },
    { icon: "{ }", name: "JavaScript", sub: "web · scripting", color: "from-yellow-500/20 to-yellow-600/5 border-yellow-500/20 hover:border-yellow-400/40 text-yellow-300" },
    { icon: "◻", name: "C# / Unity", sub: "game dev", color: "from-purple-500/20 to-purple-600/5 border-purple-500/20 hover:border-purple-400/40 text-purple-300" },
  ];

  return (
    <section id="academy" className="py-24 max-w-6xl mx-auto px-6">
      <SectionHeader prompt="~/academy $" title="mumble_academy" />
      <div
        ref={ref}
        className={`transition-all duration-700 delay-100 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
      >
        <p className="text-slate-400 text-sm leading-7 mb-10 max-w-2xl">
          Mumble Academy offers hands-on, online-only programming courses taught by a practicing developer.
          Each course is built around real projects and practical skills — not just theory.
        </p>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-10">
          {courses.map((c, i) => (
            <div
              key={i}
              className={`group relative bg-gradient-to-br ${c.color} border rounded-xl p-5 transition-all duration-300 cursor-default hover:-translate-y-0.5 hover:shadow-lg`}
              style={{ transitionDelay: `${i * 50}ms` }}
            >
              <div className="text-2xl mb-3 font-mono">{c.icon}</div>
              <p className={`font-mono font-semibold text-base mb-1`}>{c.name}</p>
              <p className="text-xs text-slate-500">{c.sub}</p>
            </div>
          ))}
        </div>
        <div className="bg-gradient-to-r from-green-500/10 via-cyan-500/5 to-transparent border border-green-500/20 rounded-xl p-5 flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <div className="text-green-400 text-2xl">📡</div>
          <div className="flex-1">
            <p className="text-white text-sm font-medium mb-0.5">All courses are online only</p>
            <p className="text-slate-400 text-xs">Reach out via WhatsApp or the Facebook page to enroll or ask about current availability.</p>
          </div>
          <a
            href="#contact"
            className="shrink-0 px-4 py-2 text-xs font-mono bg-green-500/20 border border-green-500/40 text-green-400 rounded-lg hover:bg-green-500/30 transition-all duration-200"
          >
            reach out →
          </a>
        </div>
      </div>
    </section>
  );
}

// ─── Games ───────────────────────────────────────────────────────────────────
function Games() {
  const { ref, visible } = useInView();
  const stats = [
    { label: "Blub's Paper World", sub: "flagship title — most downloaded release", value: "2,219", unit: "downloads", icon: "🎮", color: "text-pink-400" },
    { label: "3 additional titles", sub: "shipped under the Mumble label", value: "1,000+", unit: "total downloads", icon: "📦", color: "text-blue-400" },
    { label: "total output", sub: "4 games shipped across all labels", value: "3,200+", unit: "estimated", icon: "🏆", color: "text-yellow-400" },
  ];

  return (
    <section id="games" className="py-24 max-w-6xl mx-auto px-6">
      <SectionHeader prompt="~/games $" title="shipped_titles" />
      <div
        ref={ref}
        className={`grid md:grid-cols-3 gap-5 transition-all duration-700 delay-100 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
      >
        {stats.map((s, i) => (
          <div
            key={i}
            className="group bg-white/[0.03] border border-white/8 rounded-2xl p-6 hover:bg-white/[0.06] hover:border-white/15 transition-all duration-300 text-center"
            style={{ transitionDelay: `${i * 80}ms` }}
          >
            <div className="text-4xl mb-4">{s.icon}</div>
            <div className={`font-mono font-bold text-4xl ${s.color} mb-1`}>{s.value}</div>
            <div className="text-slate-500 text-xs font-mono mb-3">{s.unit}</div>
            <div className="h-px bg-white/8 mb-3" />
            <p className="text-white text-sm font-medium mb-1">{s.label}</p>
            <p className="text-slate-500 text-xs">{s.sub}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

// ─── Contact ─────────────────────────────────────────────────────────────────
function Contact() {
  const { ref, visible } = useInView();
  const links = [
    {
      label: "GitHub",
      handle: "@BotrosDev",
      desc: "Source code & open source projects",
      href: "https://github.com/BotrosDev",
      icon: (
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
        </svg>
      ),
      color: "hover:border-white/30 hover:bg-white/5",
      iconBg: "bg-white/10 text-white",
    },
    {
      label: "Facebook",
      handle: "Mumble Academy",
      desc: "Academy updates & enrollment",
      href: "https://facebook.com",
      icon: (
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" xmlns="http://www.w3.org/2000/svg">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
        </svg>
      ),
      color: "hover:border-blue-500/30 hover:bg-blue-500/5",
      iconBg: "bg-blue-500/20 text-blue-400",
    },
    {
      label: "WhatsApp",
      handle: "Direct enrollment",
      desc: "Enroll in courses or ask questions",
      href: "https://wa.me/",
      icon: (
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" xmlns="http://www.w3.org/2000/svg">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
      ),
      color: "hover:border-green-500/30 hover:bg-green-500/5",
      iconBg: "bg-green-500/20 text-green-400",
    },
  ];

  return (
    <section id="contact" className="py-24 max-w-6xl mx-auto px-6">
      <SectionHeader prompt="~/contact $" title="reach_out" />
      <div
        ref={ref}
        className={`transition-all duration-700 delay-100 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
      >
        <p className="text-slate-400 text-sm leading-7 mb-10 max-w-xl">
          Whether you want to enroll in a course, collaborate on a project, or just say hi —
          feel free to reach out through any of the channels below.
        </p>
        <div className="grid sm:grid-cols-3 gap-4 mb-12">
          {links.map((l, i) => (
            <a
              key={i}
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`group flex flex-col gap-3 bg-white/[0.03] border border-white/8 rounded-2xl p-5 transition-all duration-300 ${l.color}`}
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${l.iconBg} group-hover:scale-110 transition-transform duration-200`}>
                {l.icon}
              </div>
              <div>
                <p className="text-white font-mono text-sm font-medium">{l.label}</p>
                <p className="text-slate-400 text-xs mt-0.5">{l.handle}</p>
              </div>
              <p className="text-slate-500 text-xs">{l.desc}</p>
            </a>
          ))}
        </div>

        {/* Terminal prompt at the bottom */}
        <div className="font-mono text-sm text-slate-600 flex items-center gap-2">
          <span className="text-green-400">sofyan@botros</span>
          <span>:</span>
          <span className="text-purple-400">~</span>
          <span>$</span>
          <span className="text-slate-400">echo "thanks for visiting"</span>
        </div>
        <div className="font-mono text-sm text-slate-400 mt-1 ml-0">
          thanks for visiting
        </div>
        <div className="font-mono text-sm flex items-center gap-2 mt-1">
          <span className="text-green-400">sofyan@botros</span>
          <span className="text-slate-600">:</span>
          <span className="text-purple-400">~</span>
          <span className="text-slate-600">$</span>
          <span className="inline-block w-2 h-4 bg-green-400 animate-pulse align-middle" />
        </div>
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer className="border-t border-white/5 py-8 px-6">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="font-mono text-xs text-slate-600">
          © 2025 BotrosDev · Sofyan Botros · Egypt
        </p>
        <p className="font-mono text-xs text-slate-600">
          built with <span className="text-green-400">QML</span> in my heart,{" "}
          <span className="text-cyan-400">React</span> in production
        </p>
      </div>
    </footer>
  );
}

// ─── Floating particles ───────────────────────────────────────────────────────
function Particles() {
  const particles = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 2 + 0.5,
    duration: Math.random() * 15 + 10,
    delay: Math.random() * 10,
  }));

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute rounded-full bg-green-400/20"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            animation: `float ${p.duration}s ${p.delay}s infinite ease-in-out alternate`,
          }}
        />
      ))}
    </div>
  );
}

// ─── Grid overlay ─────────────────────────────────────────────────────────────
function GridOverlay() {
  return (
    <div
      className="fixed inset-0 pointer-events-none z-0 opacity-[0.03]"
      style={{
        backgroundImage: `
          linear-gradient(rgba(100,255,150,0.5) 1px, transparent 1px),
          linear-gradient(90deg, rgba(100,255,150,0.5) 1px, transparent 1px)
        `,
        backgroundSize: "60px 60px",
      }}
    />
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <div className="min-h-screen bg-[#070b14] text-white overflow-x-hidden">
      <GridOverlay />
      <Particles />

      <style>{`
        @keyframes float {
          from { transform: translateY(0px) translateX(0px); opacity: 0.3; }
          to   { transform: translateY(-30px) translateX(15px); opacity: 0.8; }
        }
        @keyframes gradient-x {
          0%, 100% { background-position: 0% 50%; }
          50%       { background-position: 100% 50%; }
        }
        .animate-gradient {
          background-size: 200% 200%;
          animation: gradient-x 4s ease infinite;
        }
        html { scroll-behavior: smooth; }
      `}</style>

      <Nav />

      {/* ── HERO ── */}
      <section
        id="hero"
        className="relative min-h-screen flex flex-col items-center justify-center px-6 pt-16"
      >
        {/* Glow orbs */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-green-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/3 left-1/3 w-[400px] h-[400px] bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-4xl w-full">
          {/* Terminal window */}
          <div className="mb-10 bg-[#0d1117]/90 border border-white/10 rounded-2xl shadow-2xl shadow-black/60 overflow-hidden backdrop-blur-sm">
            {/* Title bar */}
            <div className="flex items-center gap-2 px-4 py-3 bg-white/[0.03] border-b border-white/8">
              <span className="w-3 h-3 rounded-full bg-red-500/80" />
              <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <span className="w-3 h-3 rounded-full bg-green-500/80" />
              <span className="ml-3 font-mono text-xs text-slate-500">whoami.json — zsh</span>
            </div>
            <div className="p-6">
              <TerminalHero />
            </div>
          </div>

          {/* Name & title */}
          <div className="text-center">
            <h1 className="text-5xl md:text-7xl font-black tracking-tight mb-4">
              <span className="text-white">Sofyan</span>{" "}
              <span
                className="animate-gradient bg-gradient-to-r from-green-400 via-cyan-400 to-green-400 bg-clip-text text-transparent"
              >
                Botros
              </span>
            </h1>
            <p className="text-slate-400 text-lg md:text-xl font-light tracking-wide max-w-2xl mx-auto">
              <span className="text-slate-300">QML Developer</span>
              <span className="mx-3 text-slate-600">·</span>
              <span className="text-slate-300">Linux Nerd</span>
              <span className="mx-3 text-slate-600">·</span>
              <span className="text-slate-300">Founder of Mumble Academy</span>
              <span className="mx-3 text-slate-600">·</span>
              <span className="text-slate-300">Building MumbleOS</span>
            </p>

            <div className="flex items-center justify-center gap-4 mt-8">
              <a
                href="#about"
                className="px-6 py-3 font-mono text-sm bg-green-500/15 border border-green-500/40 text-green-400 rounded-xl hover:bg-green-500/25 hover:border-green-400/60 transition-all duration-200 hover:-translate-y-0.5"
              >
                explore →
              </a>
              <a
                href="#contact"
                className="px-6 py-3 font-mono text-sm text-slate-400 border border-white/10 rounded-xl hover:border-white/25 hover:text-white transition-all duration-200 hover:-translate-y-0.5"
              >
                contact
              </a>
            </div>

            {/* Scroll hint */}
            <div className="mt-16 flex flex-col items-center gap-2 text-slate-600">
              <span className="font-mono text-xs">scroll</span>
              <div className="w-px h-12 bg-gradient-to-b from-slate-600 to-transparent animate-pulse" />
            </div>
          </div>
        </div>
      </section>

      <div className="relative z-10">
        <About />
        <div className="max-w-6xl mx-auto px-6">
          <div className="h-px bg-gradient-to-r from-transparent via-white/8 to-transparent" />
        </div>
        <Projects />
        <div className="max-w-6xl mx-auto px-6">
          <div className="h-px bg-gradient-to-r from-transparent via-white/8 to-transparent" />
        </div>
        <Academy />
        <div className="max-w-6xl mx-auto px-6">
          <div className="h-px bg-gradient-to-r from-transparent via-white/8 to-transparent" />
        </div>
        <Games />
        <div className="max-w-6xl mx-auto px-6">
          <div className="h-px bg-gradient-to-r from-transparent via-white/8 to-transparent" />
        </div>
        <Contact />
      </div>

      <Footer />
    </div>
  );
}
