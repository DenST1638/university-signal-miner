"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  Brain,
  Building2,
  CheckCircle2,
  CircleDot,
  Command,
  Compass,
  Loader2,
  LockKeyhole,
  Radar,
  Send,
  ShieldCheck,
  Sparkles,
  Target,
  Users
} from "lucide-react";
import clsx from "clsx";
import {
  createGenericBriefing,
  normalizeUniversityName,
  universityBriefings,
  type MomentumStatus,
  type UniversityBriefing
} from "@/lib/universityData";

const examples = [
  "University of Michigan",
  "Arizona State University",
  "Stanford University",
  "Georgia Tech"
];

const loadingSteps = [
  "Scanning institutional signals...",
  "Analyzing AI momentum...",
  "Synthesizing strategic insights...",
  "Identifying strategic stakeholders...",
  "Generating outreach strategy..."
];

const statusStyles: Record<MomentumStatus, string> = {
  Emerging: "from-sky-300 to-cyan-300 text-sky-100",
  Exploring: "from-teal-300 to-emerald-300 text-teal-100",
  Scaling: "from-amber-200 to-rose-300 text-amber-100",
  Institutionalizing: "from-fuchsia-200 to-sky-300 text-fuchsia-100"
};

function getBriefing(name: string): UniversityBriefing {
  const normalized = normalizeUniversityName(name);
  return universityBriefings[normalized] ?? createGenericBriefing(name);
}

export default function Home() {
  const [query, setQuery] = useState("University of Michigan");
  const [briefing, setBriefing] = useState<UniversityBriefing | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [stepIndex, setStepIndex] = useState(0);
  const [hookVisible, setHookVisible] = useState(false);

  useEffect(() => {
    if (!isLoading) return;
    const interval = window.setInterval(() => {
      setStepIndex((current) => (current + 1) % loadingSteps.length);
    }, 780);
    return () => window.clearInterval(interval);
  }, [isLoading]);

  const progressWidth = useMemo(() => `${((stepIndex + 1) / loadingSteps.length) * 100}%`, [stepIndex]);

  function analyzeInstitution(value = query) {
    const nextQuery = value.trim();
    if (!nextQuery || isLoading) return;
    setQuery(nextQuery);
    setBriefing(null);
    setHookVisible(false);
    setIsLoading(true);
    setStepIndex(0);

    window.setTimeout(() => {
      setBriefing(getBriefing(nextQuery));
      setIsLoading(false);
    }, 3900);
  }

  return (
    <main className="signal-grid relative min-h-screen overflow-hidden bg-[#05070b] text-slate-50">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_8%,rgba(14,165,233,0.2),transparent_34%),radial-gradient(circle_at_82%_0%,rgba(217,70,239,0.13),transparent_30%),linear-gradient(180deg,rgba(5,7,11,0.2),#05070b_72%)]" />
      <div className="pointer-events-none absolute left-1/2 top-0 h-px w-[86vw] -translate-x-1/2 bg-gradient-to-r from-transparent via-sky-200/40 to-transparent" />

      <section className="relative mx-auto flex w-full max-w-7xl flex-col px-5 pb-16 pt-8 sm:px-8 lg:px-10">
        <header className="mb-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-sky-200/20 bg-slate-950/70 shadow-glow">
              <Radar className="h-5 w-5 text-sky-200" aria-hidden="true" />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-200">University Signal Miner</p>
              <p className="text-xs text-slate-500">Enterprise Higher Ed Intelligence</p>
            </div>
          </div>
          <div className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-2 text-xs text-slate-400 sm:flex">
            <CircleDot className="h-3.5 w-3.5 text-emerald-300" aria-hidden="true" />
            Static demo · offline ready
          </div>
        </header>

        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-sky-200/15 bg-sky-200/[0.06] px-3 py-2 text-sm text-sky-100">
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            AI-native account intelligence for 2026 enterprise teams
          </div>
          <h1 className="text-balance text-5xl font-semibold tracking-normal text-white sm:text-6xl lg:text-7xl">
            University Signal Miner
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg leading-8 text-slate-300">
            AI-powered institutional momentum detection for Higher Education enterprise sales.
          </p>
        </div>

        <div className="mx-auto mt-10 w-full max-w-3xl">
          <div className="glass rounded-2xl p-3">
            <div className="flex flex-col gap-3 sm:flex-row">
              <label className="sr-only" htmlFor="university-search">
                Enter a university name
              </label>
              <input
                id="university-search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter") analyzeInstitution();
                }}
                placeholder="Enter a university name..."
                className="min-h-14 flex-1 rounded-xl border border-white/10 bg-slate-950/80 px-5 text-base text-white outline-none transition placeholder:text-slate-500 focus:border-sky-200/40 focus:ring-4 focus:ring-sky-300/10"
              />
              <button
                type="button"
                onClick={() => analyzeInstitution()}
                disabled={isLoading || !query.trim()}
                className="inline-flex min-h-14 items-center justify-center gap-2 rounded-xl bg-white px-5 text-sm font-semibold text-slate-950 transition hover:bg-sky-100 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isLoading ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : <Sparkles className="h-4 w-4" aria-hidden="true" />}
                Analyze Institution
              </button>
            </div>
          </div>
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            {examples.map((example) => (
              <button
                key={example}
                type="button"
                onClick={() => analyzeInstitution(example)}
                disabled={isLoading}
                className="rounded-full border border-white/10 bg-white/[0.035] px-4 py-2 text-sm text-slate-300 transition hover:border-sky-200/30 hover:bg-sky-200/[0.08] hover:text-white disabled:opacity-50"
              >
                {example}
              </button>
            ))}
          </div>
        </div>

        {isLoading ? <LoadingPanel progressWidth={progressWidth} stepIndex={stepIndex} /> : null}

        {briefing ? (
          <Dashboard briefing={briefing} hookVisible={hookVisible} onHook={() => setHookVisible(true)} />
        ) : null}

        {!briefing && !isLoading ? <DemoPreview /> : null}
      </section>
    </main>
  );
}

function LoadingPanel({ progressWidth, stepIndex }: { progressWidth: string; stepIndex: number }) {
  return (
    <section className="mx-auto mt-12 w-full max-w-4xl rounded-2xl border border-sky-200/15 bg-slate-950/70 p-6 shadow-panel backdrop-blur">
      <div className="relative overflow-hidden rounded-xl border border-white/10 bg-[#070b13] p-6">
        <div className="scanner-line absolute left-0 top-6 h-px w-full bg-gradient-to-r from-transparent via-sky-200 to-transparent" />
        <div className="flex flex-col items-center gap-5 text-center">
          <div className="relative flex h-20 w-20 items-center justify-center">
            <div className="pulse-ring absolute inset-0 rounded-full border border-sky-300/40" />
            <div className="flex h-16 w-16 items-center justify-center rounded-full border border-sky-200/20 bg-sky-200/[0.08]">
              <Brain className="h-7 w-7 text-sky-100" aria-hidden="true" />
            </div>
          </div>
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Strategic intelligence engine</p>
            <h2 className="mt-3 text-2xl font-semibold text-white">{loadingSteps[stepIndex]}</h2>
          </div>
          <div className="h-2 w-full max-w-xl overflow-hidden rounded-full bg-white/8">
            <div className="h-full rounded-full bg-gradient-to-r from-cyan-200 via-sky-300 to-fuchsia-300 transition-all duration-700" style={{ width: progressWidth }} />
          </div>
        </div>
      </div>
    </section>
  );
}

function DemoPreview() {
  return (
    <section className="mx-auto mt-14 grid w-full max-w-5xl gap-4 md:grid-cols-3">
      {[
        ["Momentum detection", "Scores institutional readiness from qualitative adoption signals."],
        ["Executive narrative", "Turns campus activity into a crisp account strategy."],
        ["Outreach precision", "Generates a tailored hook for senior Higher Ed buyers."]
      ].map(([title, text]) => (
        <div key={title} className="rounded-2xl border border-white/10 bg-white/[0.035] p-5 backdrop-blur">
          <p className="text-sm font-semibold text-white">{title}</p>
          <p className="mt-2 text-sm leading-6 text-slate-400">{text}</p>
        </div>
      ))}
    </section>
  );
}

function Dashboard({
  briefing,
  hookVisible,
  onHook
}: {
  briefing: UniversityBriefing;
  hookVisible: boolean;
  onHook: () => void;
}) {
  return (
    <section className="mt-14 space-y-6">
      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <MomentumPanel briefing={briefing} />
        <WhyNowPanel briefing={briefing} />
      </div>

      <SectionShell icon={Radar} eyebrow="Detected Signals" title="Key Signals Detected">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {briefing.signals.map((signal) => (
            <article key={signal.title} className="rounded-2xl border border-white/10 bg-slate-950/54 p-5 transition hover:border-sky-200/28 hover:bg-slate-900/64">
              <div className="mb-4 flex h-9 w-9 items-center justify-center rounded-lg bg-sky-200/[0.08] text-sky-200">
                <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="text-base font-semibold text-white">{signal.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-400">{signal.evidence}</p>
              <p className="mt-4 border-t border-white/10 pt-4 text-sm leading-6 text-slate-300">{signal.implication}</p>
            </article>
          ))}
        </div>
      </SectionShell>

      <div className="grid gap-6 xl:grid-cols-[1fr_0.9fr]">
        <OutreachPanel briefing={briefing} hookVisible={hookVisible} onHook={onHook} />
        <RisksPanel briefing={briefing} />
      </div>

      <SectionShell icon={Users} eyebrow="Buying Committee" title="Likely Stakeholders">
        <div className="grid gap-4 lg:grid-cols-5">
          {briefing.stakeholders.map((stakeholder) => (
            <article key={stakeholder.role} className="rounded-2xl border border-white/10 bg-white/[0.035] p-4">
              <p className="text-sm font-semibold text-white">{stakeholder.role}</p>
              <InfoLine label="Priorities" value={stakeholder.priorities} />
              <InfoLine label="Concerns" value={stakeholder.concerns} />
              <InfoLine label="Approach" value={stakeholder.approach} />
            </article>
          ))}
        </div>
      </SectionShell>

      <SectionShell icon={Target} eyebrow="Account Motion" title="Suggested Next Best Actions">
        <div className="grid gap-3 md:grid-cols-2">
          {briefing.actions.map((action, index) => (
            <div key={action} className="flex gap-4 rounded-2xl border border-white/10 bg-slate-950/54 p-4">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-sm font-bold text-slate-950">{index + 1}</div>
              <p className="self-center text-sm leading-6 text-slate-200">{action}</p>
            </div>
          ))}
        </div>
      </SectionShell>
    </section>
  );
}

function MomentumPanel({ briefing }: { briefing: UniversityBriefing }) {
  return (
    <section className="glass rounded-2xl p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.22em] text-slate-500">Institutional AI Momentum</p>
          <h2 className="mt-3 text-3xl font-semibold text-white">{briefing.name}</h2>
        </div>
        <Building2 className="h-6 w-6 text-slate-400" aria-hidden="true" />
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-white/10 bg-white/[0.035] p-5">
          <p className="text-sm text-slate-500">Momentum Status</p>
          <p className={clsx("mt-3 bg-gradient-to-r bg-clip-text text-2xl font-semibold text-transparent", statusStyles[briefing.status])}>
            {briefing.status}
          </p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/[0.035] p-5">
          <p className="text-sm text-slate-500">Momentum Score</p>
          <div className="mt-3 flex items-end gap-2">
            <span className="text-4xl font-semibold text-white">{briefing.score}</span>
            <span className="pb-1 text-sm text-slate-500">/ 100</span>
          </div>
        </div>
      </div>

      <div className="mt-6">
        <div className="h-3 overflow-hidden rounded-full bg-white/8">
          <div className="h-full rounded-full bg-gradient-to-r from-cyan-200 via-sky-300 to-fuchsia-300" style={{ width: `${briefing.score}%` }} />
        </div>
        <p className="mt-5 text-base leading-7 text-slate-300">{briefing.summary}</p>
      </div>
    </section>
  );
}

function WhyNowPanel({ briefing }: { briefing: UniversityBriefing }) {
  return (
    <section className="relative overflow-hidden rounded-2xl border border-sky-200/20 bg-sky-200/[0.06] p-6 shadow-glow">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky-200/70 to-transparent" />
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white text-slate-950">
          <Compass className="h-5 w-5" aria-hidden="true" />
        </div>
        <div>
          <p className="text-sm uppercase tracking-[0.22em] text-sky-100/70">Priority Narrative</p>
          <h2 className="text-2xl font-semibold text-white">Why Now</h2>
        </div>
      </div>
      <p className="mt-6 text-lg leading-8 text-slate-100">{briefing.whyNow}</p>
    </section>
  );
}

function OutreachPanel({
  briefing,
  hookVisible,
  onHook
}: {
  briefing: UniversityBriefing;
  hookVisible: boolean;
  onHook: () => void;
}) {
  return (
    <SectionShell icon={Send} eyebrow="Executive Motion" title="Recommended Outreach Strategy">
      <div className="grid gap-4 md:grid-cols-2">
        <StrategyCard title="Strongest positioning angle" text={briefing.outreach.angle} icon={Command} />
        <StrategyCard title="Best executive conversation opener" text={briefing.outreach.opener} icon={Sparkles} />
        <StrategyCard title="Likely compelling business value" text={briefing.outreach.value} icon={Target} />
        <StrategyCard title="Suggested meeting approach" text={briefing.outreach.meeting} icon={ArrowRight} />
      </div>
      <div className="mt-5 rounded-2xl border border-fuchsia-200/18 bg-fuchsia-200/[0.055] p-5">
        <button
          type="button"
          onClick={onHook}
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-100 to-fuchsia-100 px-4 py-3 text-sm font-semibold text-slate-950 transition hover:brightness-110"
        >
          <Sparkles className="h-4 w-4" aria-hidden="true" />
          Generate Executive Outreach Hook
        </button>
        <div
          className={clsx(
            "grid transition-all duration-500",
            hookVisible ? "mt-5 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
          )}
        >
          <div className="overflow-hidden">
            <p className="rounded-xl border border-white/10 bg-slate-950/70 p-5 text-base leading-7 text-slate-100">
              {briefing.hook}
            </p>
          </div>
        </div>
      </div>
    </SectionShell>
  );
}

function RisksPanel({ briefing }: { briefing: UniversityBriefing }) {
  return (
    <SectionShell icon={ShieldCheck} eyebrow="Deal Discipline" title="Procurement / Adoption Risks">
      <div className="space-y-3">
        {briefing.risks.map((risk) => (
          <div key={risk} className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.035] p-4">
            <LockKeyhole className="mt-0.5 h-4 w-4 shrink-0 text-amber-200" aria-hidden="true" />
            <p className="text-sm leading-6 text-slate-300">{risk}</p>
          </div>
        ))}
      </div>
    </SectionShell>
  );
}

function SectionShell({
  icon: Icon,
  eyebrow,
  title,
  children
}: {
  icon: typeof Radar;
  eyebrow: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="glass rounded-2xl p-5 sm:p-6">
      <div className="mb-5 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.045]">
          <Icon className="h-5 w-5 text-sky-200" aria-hidden="true" />
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-slate-500">{eyebrow}</p>
          <h2 className="text-xl font-semibold text-white sm:text-2xl">{title}</h2>
        </div>
      </div>
      {children}
    </section>
  );
}

function StrategyCard({ title, text, icon: Icon }: { title: string; text: string; icon: typeof Radar }) {
  return (
    <article className="rounded-2xl border border-white/10 bg-slate-950/54 p-5">
      <div className="mb-4 flex h-9 w-9 items-center justify-center rounded-lg bg-white/[0.06]">
        <Icon className="h-4 w-4 text-sky-200" aria-hidden="true" />
      </div>
      <p className="text-sm font-semibold text-white">{title}</p>
      <p className="mt-3 text-sm leading-6 text-slate-300">{text}</p>
    </article>
  );
}

function InfoLine({ label, value }: { label: string; value: string }) {
  return (
    <div className="mt-4">
      <p className="text-[11px] uppercase tracking-[0.18em] text-slate-500">{label}</p>
      <p className="mt-1 text-sm leading-6 text-slate-300">{value}</p>
    </div>
  );
}
