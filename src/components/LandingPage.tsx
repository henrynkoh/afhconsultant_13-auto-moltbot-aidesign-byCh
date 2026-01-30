'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { curriculumModules, phaseLabels } from '@/data/curriculum'
import type { Phase } from '@/data/curriculum'

const SECTIONS = [
  { id: 'overview', label: 'Overview' },
  { id: 'curriculum', label: 'Curriculum' },
  { id: 'design-agent', label: 'Design Agent' },
  { id: 'moltbot', label: 'Moltbot Scripts' },
  { id: 'top-100', label: 'Top 100 Questions' },
  { id: 'fail-db', label: 'FAIL Database' },
  { id: 'lms', label: 'LMS & Certification' },
  { id: 'scriptbook', label: 'Inspector Scriptbook' },
] as const

const phaseOrder: Phase[] = ['A', 'B', 'C', 'D', 'E']

export function LandingPage() {
  const [activeId, setActiveId] = useState<string>(SECTIONS[0].id)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActiveId(e.target.id)
        }
      },
      { rootMargin: '-20% 0px -60% 0px', threshold: 0 }
    )
    SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="relative flex min-h-screen bg-gradient-to-br from-slate-50 via-white to-sky-50">
      {/* Left sidebar - scrollable nav */}
      <aside className="sticky top-0 z-20 hidden h-screen w-56 shrink-0 flex-col border-r border-slate-200/80 bg-white/95 shadow-sm backdrop-blur sm:flex">
        <div className="flex flex-col gap-1 overflow-y-auto overflow-x-hidden px-3 py-6 scrollbar-thin">
          <div className="mb-4 px-2">
            <Link href="/" className="text-lg font-bold tracking-tight text-sky-700">
              AFH Consultant
            </Link>
            <p className="mt-0.5 text-xs text-slate-500">Curriculum</p>
          </div>
          {SECTIONS.map(({ id, label }) => (
            <button
              key={id}
              onClick={() => scrollTo(id)}
              className={`rounded-lg px-3 py-2.5 text-left text-sm font-medium transition-all ${
                activeId === id
                  ? 'bg-sky-100 text-sky-800 shadow-sm'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </aside>

      {/* Main content - scrollable */}
      <div className="flex-1 overflow-y-auto">
        <div className="mx-auto max-w-4xl px-4 py-10 sm:px-8">
          {/* Hero / Overview */}
          <section id="overview" className="scroll-mt-6">
            <div className="rounded-2xl border border-sky-200/60 bg-gradient-to-br from-sky-500 to-indigo-600 p-8 text-white shadow-xl">
              <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                AFH Permit & Design Automation Consultant Curriculum
              </h1>
              <p className="mt-4 text-lg text-sky-100">
                Single complete curriculum to teach consultants and operators: what to prepare and how to prepare for AFH business in compliance with the AFH Initial Inspection Preparation Checklist, using Moltbot/Clawdbot and Design Agent to handle most paperwork (WAC and others).
              </p>
              <p className="mt-3 text-sky-100">
                ~70% of this app is Design Agent + Moltbot for drawings that meet local inspector requirements. Target cities: Centralia, Lacey, Tumwater, Olympia, Chehalis (WA). WABO-ready: www.wabo.org.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/curriculum" className="rounded-xl bg-white px-5 py-2.5 font-semibold text-sky-700 shadow-md transition hover:bg-sky-50">
                  Open Curriculum
                </Link>
                <Link href="/lms/quiz" className="rounded-xl border-2 border-white/80 px-5 py-2.5 font-semibold transition hover:bg-white/20">
                  Practice Quiz
                </Link>
              </div>
            </div>
          </section>

          {/* Curriculum */}
          <section id="curriculum" className="mt-14 scroll-mt-6">
            <h2 className="mb-4 flex items-center gap-2 text-2xl font-bold text-slate-900">
              <span className="rounded-lg bg-emerald-100 p-2 text-emerald-600">📘</span>
              Curriculum
            </h2>
            <p className="mb-6 text-slate-600">
              13 modules in 5 phases: Foundations, AI Setup, AI 도면 자동화, Paperwork, Certification.
            </p>
            <div className="space-y-4">
              {phaseOrder.map((phase) => {
                const modules = curriculumModules.filter((m) => m.phase === phase)
                if (!modules.length) return null
                return (
                  <div key={phase} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                    <h3 className="font-semibold text-emerald-700">
                      Phase {phase}. {phaseLabels[phase]}
                    </h3>
                    <ul className="mt-3 space-y-2">
                      {modules.map((m) => (
                        <li key={m.id} className="flex gap-2 text-sm text-slate-700">
                          <span className="text-slate-400">•</span>
                          <span><strong>{m.title}</strong> — {m.shortDesc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )
              })}
            </div>
            <Link href="/curriculum" className="mt-4 inline-block text-sm font-medium text-sky-600 hover:text-sky-800">
              View full curriculum →
            </Link>
          </section>

          {/* Design Agent */}
          <section id="design-agent" className="mt-14 scroll-mt-6">
            <h2 className="mb-4 flex items-center gap-2 text-2xl font-bold text-slate-900">
              <span className="rounded-lg bg-violet-100 p-2 text-violet-600">🤖</span>
              Design Agent
            </h2>
            <p className="mb-6 text-slate-600">
              Master prompt, input/output templates, city overlays, Inspector FAIL auto-revision loop.
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-violet-200/60 bg-violet-50/50 p-5">
                <h4 className="font-semibold text-violet-800">Master System Prompt</h4>
                <p className="mt-1 text-sm text-slate-600">WAC 388-76, WABO, Life Safety first. Code-compliant, inspection-ready floor plans.</p>
              </div>
              <div className="rounded-xl border border-violet-200/60 bg-violet-50/50 p-5">
                <h4 className="font-semibold text-violet-800">City Overlays</h4>
                <p className="mt-1 text-sm text-slate-600">Centralia, Olympia, Lacey, Tumwater, Chehalis.</p>
              </div>
            </div>
            <Link href="/design-agent" className="mt-4 inline-block text-sm font-medium text-sky-600 hover:text-sky-800">
              Open Design Agent →
            </Link>
          </section>

          {/* Moltbot */}
          <section id="moltbot" className="mt-14 scroll-mt-6">
            <h2 className="mb-4 flex items-center gap-2 text-2xl font-bold text-slate-900">
              <span className="rounded-lg bg-amber-100 p-2 text-amber-600">⚡</span>
              Moltbot / Clawdbot
            </h2>
            <p className="mb-6 text-slate-600">
              Top 10+ CLI scripts: onboard, gateway, agent, doctor, status, logs, config.
            </p>
            <div className="flex flex-wrap gap-2">
              {['onboard', 'gateway', 'agent', 'doctor', 'status', 'models status', 'logs', 'config'].map((cmd) => (
                <code key={cmd} className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-1.5 text-sm text-amber-800">
                  moltbot {cmd}
                </code>
              ))}
            </div>
            <Link href="/moltbot" className="mt-4 inline-block text-sm font-medium text-sky-600 hover:text-sky-800">
              Open Moltbot Scripts →
            </Link>
          </section>

          {/* Top 100 */}
          <section id="top-100" className="mt-14 scroll-mt-6">
            <h2 className="mb-4 flex items-center gap-2 text-2xl font-bold text-slate-900">
              <span className="rounded-lg bg-rose-100 p-2 text-rose-600">📋</span>
              Top 100 Questions
            </h2>
            <p className="mb-6 text-slate-600">
              AFH Admin Training: Bedroom, Egress, Accessibility, Ramp, Documentation, Inspector 대응.
            </p>
            <div className="rounded-xl border border-rose-200/60 bg-rose-50/50 p-5">
              <ul className="grid gap-2 text-sm text-slate-700 sm:grid-cols-2">
                <li>Bedroom / Space (20)</li>
                <li>Egress / Fire (20)</li>
                <li>Accessibility (15)</li>
                <li>Ramp / Exterior (15)</li>
                <li>Documentation (15)</li>
                <li>Inspector 대응 (15)</li>
              </ul>
            </div>
            <Link href="/questions" className="mt-4 inline-block text-sm font-medium text-sky-600 hover:text-sky-800">
              Open Top 100 Questions →
            </Link>
          </section>

          {/* FAIL DB */}
          <section id="fail-db" className="mt-14 scroll-mt-6">
            <h2 className="mb-4 flex items-center gap-2 text-2xl font-bold text-slate-900">
              <span className="rounded-lg bg-orange-100 p-2 text-orange-600">📂</span>
              FAIL Database
            </h2>
            <p className="mb-6 text-slate-600">
              City-specific FAIL cases: Inspector comment, root cause, corrective action.
            </p>
            <div className="rounded-xl border border-orange-200/60 bg-orange-50/50 p-5">
              <p className="text-sm text-slate-700">Categories: Life Safety, Egress, Accessibility, Dimensional, Documentation. Cities: Centralia, Olympia, Lacey, Tumwater, Chehalis.</p>
            </div>
            <Link href="/fail-db" className="mt-4 inline-block text-sm font-medium text-sky-600 hover:text-sky-800">
              Open FAIL Database →
            </Link>
          </section>

          {/* LMS */}
          <section id="lms" className="mt-14 scroll-mt-6">
            <h2 className="mb-4 flex items-center gap-2 text-2xl font-bold text-slate-900">
              <span className="rounded-lg bg-teal-100 p-2 text-teal-600">🎓</span>
              LMS & Certification
            </h2>
            <p className="mb-6 text-slate-600">
              Question bank, Design Agent integration, certification levels, practice quiz.
            </p>
            <div className="rounded-xl border border-teal-200/60 bg-teal-50/50 p-5">
              <p className="text-sm text-slate-700">Level 1: AFH Permit Design Assistant · Level 2: AI Design Automation Consultant · Level 3: Inspector Prep Specialist.</p>
            </div>
            <Link href="/lms" className="mt-4 inline-block text-sm font-medium text-sky-600 hover:text-sky-800">
              Open LMS & Certification →
            </Link>
          </section>

          {/* Scriptbook */}
          <section id="scriptbook" className="mt-14 scroll-mt-6">
            <h2 className="mb-4 flex items-center gap-2 text-2xl font-bold text-slate-900">
              <span className="rounded-lg bg-cyan-100 p-2 text-cyan-600">📖</span>
              Inspector Scriptbook
            </h2>
            <p className="mb-6 text-slate-600">
              Consultant scripts for dimension, accessibility, ramp, and follow-up questions.
            </p>
            <div className="rounded-xl border border-cyan-200/60 bg-cyan-50/50 p-5">
              <p className="text-sm text-slate-700">치수 질문 · 애매한 영역 지적 · 접근성 질문 · Ramp 질문 · 추가 요청 대응. 컨설턴트는 설명자이지 방어자가 아니다.</p>
            </div>
            <Link href="/scriptbook" className="mt-4 inline-block text-sm font-medium text-sky-600 hover:text-sky-800">
              Open Inspector Scriptbook →
            </Link>
          </section>

          <div className="mt-16 h-20" />
        </div>
      </div>

      {/* Bottom-right: GitHub link */}
      <a
        href="https://github.com/henrynkoh/afhconsultant_13-auto-moltbot-aidesign-byCh"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-30 flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-lg transition hover:scale-105 hover:border-sky-300 hover:bg-sky-50 hover:shadow-xl"
        aria-label="Open on GitHub"
      >
        <svg className="h-6 w-6 text-slate-700" fill="currentColor" viewBox="0 0 24 24" aria-hidden>
          <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
        </svg>
        <span className="font-medium text-slate-700">GitHub</span>
      </a>
    </div>
  )
}
