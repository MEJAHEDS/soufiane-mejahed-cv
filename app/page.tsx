import { ArrowRight, ArrowUpRight, Bot, FileCheck2, GraduationCap, Mail } from "lucide-react";
import ParisTime from "@/components/ParisTime";

const EMAIL = "mailto:mejahedsoufiane@gmail.com";
const LINKEDIN = "https://linkedin.com/in/soufiane-mejahed";
const APP_STORE = "https://apps.apple.com/fr/app/plein-du-jour-prix-carburant/id6842129143";

/* ---------- petits éléments ---------- */

function B({ children }: { children: React.ReactNode }) {
  return <span className="text-strong font-medium">{children}</span>;
}

function Chips({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <div className={`flex flex-wrap gap-1.5 ${className}`}>
      {items.map((t) => (
        <span
          key={t}
          className="font-mono text-[12px] leading-none text-strong/90 bg-page/60 border border-line rounded-full px-2.5 py-1.5"
        >
          {t}
        </span>
      ))}
    </div>
  );
}

function SectionTitle({ n, children }: { n: string; children: React.ReactNode }) {
  return (
    <div className="flex items-baseline gap-4 mb-8">
      <span className="font-mono text-[13px] text-accent">{n}</span>
      <h2 className="text-strong font-semibold text-[28px] sm:text-[34px] tracking-tight">{children}</h2>
      <span className="flex-1 h-px bg-line self-center" aria-hidden="true" />
    </div>
  );
}

/* ---------- schéma du pipeline (hero) ---------- */

function Node({ x, y, w, label, sub, strong }: { x: number; y: number; w: number; label: string; sub?: string; strong?: boolean }) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={sub ? 52 : 40}
        rx={12}
        fill={strong ? "#1B2A4A" : "#131C30"}
        stroke={strong ? "#4A75C4" : "#26324C"}
        strokeWidth={1.5}
      />
      <text x={x + w / 2} y={y + (sub ? 22 : 25)} textAnchor="middle" fill="#F1F4FA" fontSize="14" fontWeight="600">
        {label}
      </text>
      {sub && (
        <text x={x + w / 2} y={y + 40} textAnchor="middle" fill="#8692AB" fontSize="11" fontFamily="JetBrains Mono, monospace">
          {sub}
        </text>
      )}
    </g>
  );
}

function PipelineDiagram() {
  const flows = [
    "M118 54 C 170 54, 170 130, 214 130",
    "M118 130 L 214 130",
    "M118 206 C 170 206, 170 130, 214 130",
    "M338 130 L 394 130",
    "M518 130 L 574 130",
  ];
  return (
    <figure className="w-full">
      <svg viewBox="0 0 700 260" className="w-full h-auto" role="img" aria-label="Pipeline : DV360, Meta et Pinterest vers Airflow, BigQuery puis Looker Studio">
        {flows.map((d) => (
          <g key={d}>
            <path d={d} fill="none" stroke="#26324C" strokeWidth={2} />
            <path d={d} fill="none" stroke="#7FA6FF" strokeWidth={2} strokeLinecap="round" className="flow" />
          </g>
        ))}
        <Node x={8} y={34} w={110} label="DV360" />
        <Node x={8} y={110} w={110} label="Meta" />
        <Node x={8} y={186} w={110} label="Pinterest" />
        <Node x={214} y={104} w={124} label="Airflow" sub="orchestration" strong />
        <Node x={394} y={104} w={124} label="BigQuery" sub="SQL · GCP" strong />
        <Node x={574} y={104} w={118} label="Looker" sub="dashboards" />
      </svg>
      <figcaption className="mt-3 font-mono text-[12px] text-muted">
        <span className="text-accent">●</span> chaque jour chez xpln.ai : les campagnes de 3 plateformes consolidées dans BigQuery
      </figcaption>
    </figure>
  );
}

/* ---------- visuels des projets ---------- */

function PriceBars() {
  const rows = [86, 72, 64, 58];
  return (
    <div className="space-y-2.5" aria-hidden="true">
      {rows.map((w, i) => (
        <div key={w} className="flex items-center gap-3">
          <span className={`w-2 h-2 rounded-full ${i === 0 ? "bg-[#4ADE80]" : "bg-line"}`} />
          <span className="h-2 rounded-full bg-[#26324C]" style={{ width: `${w}%` }} />
          <span className={`ml-auto h-2 w-10 rounded-full ${i === 0 ? "bg-[#4ADE80]" : "bg-[#26324C]"}`} />
        </div>
      ))}
    </div>
  );
}

function Gauge() {
  return (
    <svg viewBox="0 0 160 92" className="w-40 h-auto" aria-hidden="true">
      <path d="M12 84 A 68 68 0 0 1 148 84" fill="none" stroke="#26324C" strokeWidth={12} strokeLinecap="round" />
      <path d="M12 84 A 68 68 0 0 1 128 36" fill="none" stroke="#7FA6FF" strokeWidth={12} strokeLinecap="round" />
      <text x="80" y="80" textAnchor="middle" fill="#8692AB" fontSize="11" fontFamily="JetBrains Mono, monospace">
        score 0–100
      </text>
    </svg>
  );
}

function AgentGraph() {
  return (
    <svg viewBox="0 0 240 120" className="w-full max-w-[260px] h-auto" aria-hidden="true">
      <path d="M120 34 L40 86 M120 34 L120 86 M120 34 L200 86" stroke="#26324C" strokeWidth={2} />
      <path d="M120 34 L40 86 M120 34 L120 86 M120 34 L200 86" stroke="#7FA6FF" strokeWidth={2} className="flow" />
      <rect x="72" y="8" width="96" height="30" rx="10" fill="#1B2A4A" stroke="#4A75C4" />
      <text x="120" y="28" textAnchor="middle" fill="#F1F4FA" fontSize="11" fontWeight="600">superviseur</text>
      {[
        { x: 4, t: "chercheur" },
        { x: 84, t: "analyste" },
        { x: 164, t: "rédacteur" },
      ].map((n) => (
        <g key={n.t}>
          <rect x={n.x} y="84" width="72" height="28" rx="9" fill="#131C30" stroke="#26324C" />
          <text x={n.x + 36} y="102" textAnchor="middle" fill="#AAB4C8" fontSize="10.5">{n.t}</text>
        </g>
      ))}
    </svg>
  );
}

/* ---------- contenu ---------- */

const work = [
  {
    company: "xpln.ai",
    role: "Software Engineer",
    period: "2023 à aujourd'hui",
    text: "Pipelines Airflow sur GCP qui consolident chaque jour les campagnes DV360, Meta et Pinterest dans BigQuery. SQL avancé pour les tableaux de bord Looker Studio, APIs Python, Cloud Functions et CI/CD. Aussi une extension Chrome de debug et une app Android d'eye tracking.",
    chips: ["Airflow", "BigQuery", "GCP", "Python"],
  },
  {
    company: "ANAPIX Medical",
    role: "Ingénieur logiciel full stack",
    period: "2020 à 2022",
    text: "Applications web médicales, du backend à l'interface, avec l'intégration de systèmes tiers pour l'échange de données de santé dans un cadre réglementé.",
    chips: ["Java", "Spring Boot", "Angular"],
  },
];

const education = [
  { school: "Epitech", degree: "Master, Software Architecture AI / Data", year: "2023", text: "Architecture logicielle orientée IA et données, systèmes distribués, cloud." },
  { school: "Aix-Marseille Université", degree: "Licence pro, méthodes agiles", year: "2020", text: "De l'analyse des besoins au déploiement, en Scrum sur des projets réels." },
  { school: "EST Fès", degree: "DUT, statistique et informatique décisionnelle", year: "2018", text: "Statistique appliquée et premiers projets d'analyse de données." },
];

/* ---------- page ---------- */

export default function Home() {
  return (
    <main className="px-4 sm:px-6">
      <div className="pt-6 flex justify-center">
        <a
          href={APP_STORE}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-2.5 rounded-full bg-[#1B2A4A] border border-[#2B4A86] pl-1 pr-3 py-1 text-[13px] text-[#CFE0FF] hover:border-[#4A75C4] transition-colors max-w-full"
        >
          <span className="rounded-full bg-page px-2 py-0.5 text-[12px] font-medium text-white">Nouveau</span>
          <span className="truncate">Plein du Jour est disponible sur l'App Store</span>
          <ArrowRight className="w-3.5 h-3.5 shrink-0 transition-transform group-hover:translate-x-0.5" />
        </a>
      </div>

      <div className="mx-auto max-w-[1080px]">
        {/* ---------- hero ---------- */}
        <header className="pt-14 sm:pt-20 pb-16 grid gap-12 lg:grid-cols-[1.05fr_1fr] lg:items-center">
          <div>
            <div className="flex items-center gap-3">
              <img src="/avatar.jpg" alt="Soufiane Mejahed" className="w-12 h-12 rounded-full object-cover ring-2 ring-line" />
              <div className="leading-tight">
                <p className="text-strong font-medium text-[16px]">Soufiane Mejahed</p>
                <p className="font-mono text-muted text-[13px]">ingénieur logiciel · data · IA · Paris</p>
              </div>
            </div>
            <h1 className="mt-8 text-strong font-semibold tracking-tight text-[40px] leading-[1.08] sm:text-[56px]">
              Je construis des <span className="text-accent">pipelines de données</span>, des{" "}
              <span className="text-accent">agents IA</span> et des produits que les gens utilisent.
            </h1>
            <p className="mt-6 text-[17px] leading-[1.65] max-w-[540px]">
              Depuis <B>2023</B>, chez <B>xpln.ai</B>, je consolide chaque jour les campagnes publicitaires de{" "}
              <B>DV360</B>, <B>Meta</B> et <B>Pinterest</B> dans BigQuery. Avant ça, <B>2 ans</B> chez{" "}
              <B>ANAPIX Medical</B> en Java et Angular.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={EMAIL}
                className="inline-flex items-center gap-2 min-h-[48px] px-5 rounded-full bg-strong text-page font-medium hover:bg-white transition-colors"
              >
                <Mail className="w-4 h-4" />
                M'écrire
              </a>
              <a
                href={LINKEDIN}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 min-h-[48px] px-5 rounded-full border border-line text-strong font-medium hover:border-muted transition-colors"
              >
                LinkedIn
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
          <div className="rounded-[24px] border border-line bg-chip/70 p-5 sm:p-7">
            <PipelineDiagram />
          </div>
        </header>

        {/* ---------- projets ---------- */}
        <section id="projets" className="py-16">
          <SectionTitle n="01">Ce que j'ai construit</SectionTitle>
          <div className="grid gap-5 md:grid-cols-2">
            <article className="md:col-span-2 rounded-[24px] border border-line bg-chip p-6 sm:p-8 grid gap-8 md:grid-cols-[1.2fr_1fr] md:items-center">
              <div>
                <div className="flex items-center gap-3">
                  <img src="/icons/plein-du-jour.png" alt="" className="w-12 h-12 rounded-[12px]" />
                  <div>
                    <h3 className="text-strong font-semibold text-[22px]">Plein du Jour</h3>
                    <p className="font-mono text-[12px] text-muted">app iOS et web</p>
                  </div>
                </div>
                <p className="mt-5 text-[16px] leading-relaxed">
                  La station la moins chère autour de soi, à partir du flux officiel des prix des carburants. Gratuite, sans
                  publicité et sans compte, avec une page de prix pour <B>462 villes</B> de France.
                </p>
                <Chips className="mt-5" items={["Flutter", "Open data", "Vercel Functions"]} />
                <div className="mt-6 flex flex-wrap gap-4 text-[14px]">
                  <a href={APP_STORE} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-strong font-medium hover:text-accent transition-colors">
                    App Store <ArrowUpRight className="w-4 h-4" />
                  </a>
                  <a href="https://pleindujour.fr" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-strong font-medium hover:text-accent transition-colors">
                    pleindujour.fr <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
              <div className="rounded-[18px] border border-line bg-page p-5">
                <p className="font-mono text-[11px] text-muted mb-4">stations autour de vous · triées par prix</p>
                <PriceBars />
              </div>
            </article>

            <article className="rounded-[24px] border border-line bg-chip p-6 sm:p-8 flex flex-col gap-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-strong font-semibold text-[20px] inline-flex items-center gap-2">
                    <FileCheck2 className="w-5 h-5 text-accent" strokeWidth={1.75} /> JuriScan
                  </h3>
                  <p className="font-mono text-[12px] text-muted mt-1">extension Chrome · agent IA</p>
                </div>
                <Gauge />
              </div>
              <p className="text-[15px] leading-relaxed">
                Un agent Claude avec tool use qui contrôle les mentions obligatoires d'une facture, lui attribue un score de
                conformité de 0 à 100 et relance par e-mail quand il manque quelque chose.
              </p>
              <Chips items={["TypeScript", "Claude API", "Supabase", "LangSmith"]} />
            </article>

            <article className="rounded-[24px] border border-line bg-chip p-6 sm:p-8 flex flex-col gap-5">
              <div>
                <h3 className="text-strong font-semibold text-[20px] inline-flex items-center gap-2">
                  <Bot className="w-5 h-5 text-accent" strokeWidth={1.75} /> ProspectAI
                </h3>
                <p className="font-mono text-[12px] text-muted mt-1">système multi-agents</p>
              </div>
              <AgentGraph />
              <p className="text-[15px] leading-relaxed">
                Prospection B2B autonome : un superviseur répartit le travail entre un chercheur, un analyste et un rédacteur,
                avec les réponses en streaming et chaque étape tracée.
              </p>
              <Chips items={["Multi-agents", "SSE", "LangSmith"]} />
            </article>
          </div>
        </section>

        {/* ---------- expérience ---------- */}
        <section id="experience" className="py-16">
          <SectionTitle n="02">Expérience</SectionTitle>
          <ol className="relative border-s border-line ms-2 space-y-12">
            {work.map((w) => (
              <li key={w.company} className="ps-8 relative">
                <span className="absolute -start-[7px] top-1.5 w-3 h-3 rounded-full bg-accent ring-4 ring-page" aria-hidden="true" />
                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                  <h3 className="text-strong font-semibold text-[20px]">
                    {w.company} <span className="text-muted font-normal text-[16px]">· {w.role}</span>
                  </h3>
                  <span className="font-mono text-[13px] text-muted">{w.period}</span>
                </div>
                <p className="mt-3 text-[15.5px] leading-relaxed max-w-[760px]">{w.text}</p>
                <Chips className="mt-4" items={w.chips} />
              </li>
            ))}
          </ol>
        </section>

        {/* ---------- formation ---------- */}
        <section id="formation" className="py-16">
          <SectionTitle n="03">Formation</SectionTitle>
          <div className="grid gap-5 md:grid-cols-3">
            {education.map((e) => (
              <article key={e.school} className="rounded-[20px] border border-line p-6 flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <GraduationCap className="w-5 h-5 text-accent" strokeWidth={1.75} />
                  <span className="font-mono text-[13px] text-muted">{e.year}</span>
                </div>
                <h3 className="mt-2 text-strong font-semibold text-[18px]">{e.school}</h3>
                <p className="text-[14px] text-muted">{e.degree}</p>
                <p className="text-[14.5px] leading-relaxed">{e.text}</p>
              </article>
            ))}
          </div>
        </section>

        {/* ---------- freelance ---------- */}
        <section id="freelance" className="py-16">
          <SectionTitle n="04">À côté : des sites pour les commerces</SectionTitle>
          <p className="text-[16px] leading-relaxed max-w-[640px] -mt-2 mb-8">
            Je conçois aussi des sites vitrines et des boutiques en ligne pour les cafés, restaurants et boutiques, avec une
            page dédiée par pays.
          </p>
          <div className="grid gap-5 sm:grid-cols-2">
            <a href="/eg" className="group rounded-[24px] border-2 border-[#141414] bg-[#F3EADB] text-[#141414] p-6 sm:p-8 flex flex-col gap-3 hover:-translate-y-0.5 transition-transform" style={{ boxShadow: "6px 6px 0 #FFC83D" }}>
              <span className="font-mono text-[12px]">/eg · arabe · anglais</span>
              <span className="text-[26px] font-semibold tracking-tight">Égypte</span>
              <span className="text-[15px] inline-flex items-center gap-1">Voir la page <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" /></span>
            </a>
            <a href="/ma" className="group rounded-t-[140px] rounded-b-[24px] border-2 border-[#1A1A2E] bg-[#2D4BC9] text-white p-6 sm:p-8 pt-16 flex flex-col gap-3 hover:-translate-y-0.5 transition-transform">
              <span className="font-mono text-[12px] text-white/80">/ma · français · arabe</span>
              <span className="text-[26px] font-semibold tracking-tight">Maroc</span>
              <span className="text-[15px] inline-flex items-center gap-1">Voir la page <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" /></span>
            </a>
          </div>
        </section>

        {/* ---------- contact ---------- */}
        <section id="contact" className="py-20">
          <div className="rounded-[28px] border border-[#2B4A86] bg-[#1B2A4A] px-6 py-14 sm:px-12 text-center flex flex-col items-center gap-5">
            <h2 className="text-strong font-semibold tracking-tight text-[34px] sm:text-[48px] leading-tight max-w-[700px]">
              Un projet data, IA ou produit ? Parlons-en.
            </h2>
            <p className="text-[16px] text-[#CFE0FF] max-w-[520px]">Le plus simple est de m'écrire par e-mail ou sur LinkedIn.</p>
            <div className="flex flex-wrap justify-center gap-3 mt-2">
              <a href={EMAIL} className="inline-flex items-center gap-2 min-h-[48px] px-6 rounded-full bg-strong text-page font-medium hover:bg-white transition-colors">
                <Mail className="w-4 h-4" /> mejahedsoufiane@gmail.com
              </a>
              <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 min-h-[48px] px-6 rounded-full border border-[#4A75C4] text-strong font-medium hover:border-strong transition-colors">
                LinkedIn <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </section>

        <footer className="pb-10 flex flex-wrap items-center justify-between gap-4 text-[14px] text-muted">
          <ParisTime />
          <span className="font-mono text-[12px]">© 2026 Soufiane Mejahed</span>
        </footer>
      </div>
    </main>
  );
}
