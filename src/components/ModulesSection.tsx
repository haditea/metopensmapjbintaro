import { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Circle,
  ClipboardCheck,
  ExternalLink,
  FileText,
  Presentation,
} from 'lucide-react';
import { MODULES, ModuleItem, SITE_INFO } from '../data/metopenData';

interface ModulesSectionProps {
  completedIds: string[];
  onToggleComplete: (id: string) => void;
}

const PHASES: Array<'Semua' | ModuleItem['phase']> = [
  'Semua',
  'Fondasi',
  'Perancangan',
  'Eksekusi',
  'Pelaporan',
];

export function ModulesSection({ completedIds, onToggleComplete }: ModulesSectionProps) {
  const [phaseFilter, setPhaseFilter] = useState<'Semua' | ModuleItem['phase']>('Semua');
  const [selectedId, setSelectedId] = useState<string>(MODULES[0].id);

  const filteredModules = useMemo(() => {
    if (phaseFilter === 'Semua') return MODULES;
    return MODULES.filter((m) => m.phase === phaseFilter);
  }, [phaseFilter]);

  const activeModule = useMemo(() => {
    return (
      filteredModules.find((m) => m.id === selectedId) ||
      filteredModules[0] ||
      MODULES[0]
    );
  }, [filteredModules, selectedId]);

  const progressPercent = Math.round((completedIds.length / MODULES.length) * 100);
  const isCompleted = completedIds.includes(activeModule.id);

  return (
    <section id="modul" className="border-y border-slate-200 bg-white">
      <div className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        {/* Header & Filter Controls */}
        <div className="flex flex-col gap-6 border-b border-slate-200 pb-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500">Kurikulum Terstruktur</p>
            <h2
              className="mt-1 font-display text-2xl font-bold text-slate-900 sm:text-3xl"
              style={{ textWrap: 'balance' }}
            >
              Sembilan Bab Modul Belajar Metopen
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-600">
              Pilih bab untuk membaca ringkasan materi, membuka slide presentasi Canva, mengunduh
              modul Google Docs, dan menandai progres belajarmu.
            </p>
          </div>

          {/* Progress Indicator */}
          <div className="w-full max-w-xs shrink-0">
            <div className="flex items-center justify-between text-xs font-medium text-slate-600">
              <span>Progres Penyelesaian</span>
              <span className="font-mono font-semibold text-slate-900 tabular-nums">
                {completedIds.length} / {MODULES.length} Bab ({progressPercent}%)
              </span>
            </div>
            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-blue-900 transition-transform duration-300 origin-left"
                style={{ transform: `scaleX(${progressPercent / 100})` }}
              />
            </div>
          </div>
        </div>

        {/* Phase Filter Tabs */}
        <div className="mt-6 flex flex-wrap items-center gap-1.5">
          {PHASES.map((phase) => (
            <button
              key={phase}
              type="button"
              onClick={() => {
                setPhaseFilter(phase);
                const firstMatch =
                  phase === 'Semua'
                    ? MODULES[0]
                    : MODULES.find((m) => m.phase === phase);
                if (firstMatch) setSelectedId(firstMatch.id);
              }}
              className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                phaseFilter === phase
                  ? 'bg-blue-900 text-white'
                  : 'border border-slate-200 bg-[#F8F9FB] text-slate-700 hover:bg-slate-100'
              }`}
            >
              {phase}
            </button>
          ))}
        </div>

        {/* Two-Zone Master Detail Layout */}
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left List: Module Index */}
          <div className="divide-y divide-slate-200 overflow-hidden rounded-xl border border-slate-200 bg-[#F8F9FB] lg:col-span-5">
            {filteredModules.map((mod) => {
              const selected = mod.id === activeModule.id;
              const done = completedIds.includes(mod.id);
              return (
                <div
                  key={mod.id}
                  className={`flex items-start gap-3 p-4 transition-colors ${
                    selected ? 'bg-white' : 'hover:bg-white/70'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => onToggleComplete(mod.id)}
                    aria-label={
                      done
                        ? `Batalkan selesai untuk Bab ${mod.number}`
                        : `Tandai selesai untuk Bab ${mod.number}`
                    }
                    className="mt-0.5 shrink-0 text-slate-400 hover:text-blue-900 cursor-pointer"
                  >
                    {done ? (
                      <CheckCircle2 className="h-5 w-5 text-emerald-700" />
                    ) : (
                      <Circle className="h-5 w-5" />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setSelectedId(mod.id)}
                    className="min-w-0 flex-1 text-left cursor-pointer"
                  >
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <span className="font-mono font-semibold text-blue-900 tabular-nums">
                        Bab {mod.number}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{mod.phase}</span>
                      {done && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-medium text-emerald-700">Selesai</span>
                        </>
                      )}
                    </div>
                    <p
                      className={`mt-1 text-sm leading-snug ${
                        selected ? 'font-semibold text-slate-900' : 'font-medium text-slate-700'
                      }`}
                    >
                      {mod.shortTitle}
                    </p>
                  </button>
                </div>
              );
            })}
          </div>

          {/* Right Detail Panel */}
          <div className="lg:col-span-7">
            <div className="rounded-xl border border-slate-200 bg-[#F8F9FB] p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-5">
                <div className="text-xs font-medium text-slate-500">
                  <span className="font-mono font-semibold text-blue-900 tabular-nums">
                    Bab {activeModule.number}
                  </span>
                  <span className="mx-2" aria-hidden="true">
                    ·
                  </span>
                  <span>Tahap {activeModule.phase}</span>
                </div>

                <button
                  type="button"
                  onClick={() => onToggleComplete(activeModule.id)}
                  className={`inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isCompleted
                      ? 'border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                      : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {isCompleted ? (
                    <>
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Sudah Dipelajari</span>
                    </>
                  ) : (
                    <>
                      <Circle className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Tandai Selesai</span>
                    </>
                  )}
                </button>
              </div>

              <h3 className="mt-5 font-display text-2xl font-bold leading-snug text-slate-900">
                {activeModule.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-slate-600">{activeModule.summary}</p>

              {/* Key Topics & Target Checklist */}
              <div className="mt-6 grid grid-cols-1 gap-6 border-t border-slate-200 pt-6 sm:grid-cols-2">
                <div>
                  <h4 className="text-xs font-semibold tracking-wide text-slate-900">
                    Materi Pokok
                  </h4>
                  <ul className="mt-3 space-y-2.5 text-sm text-slate-600">
                    {activeModule.keyTopics.map((topic, index) => (
                      <li key={index} className="flex items-start gap-2.5">
                        <span className="font-mono text-xs font-semibold text-slate-400 tabular-nums mt-0.5">
                          0{index + 1}
                        </span>
                        <span>{topic}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-xs font-semibold tracking-wide text-slate-900">
                    Target Bimbingan
                  </h4>
                  <ul className="mt-3 space-y-2.5 text-sm text-slate-600">
                    {activeModule.checklist.map((item, index) => (
                      <li key={index} className="flex items-start gap-2.5">
                        <span className="font-mono text-xs font-semibold text-blue-900 select-none" aria-hidden="true">
                          —
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Direct External Material Links */}
              <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-slate-200 pt-6">
                <a
                  href={activeModule.canvaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-blue-900 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-blue-800 whitespace-nowrap shrink-0"
                >
                  <Presentation className="h-4 w-4" aria-hidden="true" />
                  <span>Buka Slide Canva Bab {activeModule.number}</span>
                  <ExternalLink className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
                </a>

                {activeModule.docsUrl ? (
                  <a
                    href={activeModule.docsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
                  >
                    <FileText className="h-4 w-4 text-blue-900" aria-hidden="true" />
                    <span>Baca Modul Google Docs</span>
                    <ExternalLink className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                  </a>
                ) : (
                  <span className="text-xs text-slate-500">
                    Materi Bab 09 berfokus pada paparan presentasi Canva dan diskusi kelas.
                  </span>
                )}
              </div>
            </div>

            {/* Official Quiz & Panduan Strip */}
            <div className="mt-4 flex flex-col items-start justify-between gap-4 rounded-xl border border-slate-200 bg-white p-5 sm:flex-row sm:items-center">
              <div>
                <p className="text-xs font-medium text-slate-500">Evaluasi Pemahaman Kelas</p>
                <p className="mt-0.5 text-sm font-semibold text-slate-900">
                  Siap menguji pemahaman dari Bab 01 sampai Bab 09?
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <a
                  href="#alat-bantu"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50 whitespace-nowrap shrink-0"
                >
                  <span>Latihan Kuis Cepat</span>
                </a>
                <a
                  href={SITE_INFO.quizUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-slate-800 whitespace-nowrap shrink-0"
                >
                  <ClipboardCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Buka Kuis Resmi</span>
                  <ExternalLink className="h-3 w-3 opacity-80" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
