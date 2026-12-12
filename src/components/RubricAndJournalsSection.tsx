import { useMemo, useState } from 'react';
import { ArrowUpRight, BookMarked, Mail, Phone, Presentation, Share2 } from 'lucide-react';
import { JOURNALS, PENILAIAN_RUBRIC, SITE_INFO } from '../data/metopenData';

interface RubricAndJournalsSectionProps {
  onOpenShare: () => void;
}

const SEMINAR_IMAGE = '/src/assets/images/presentation_seminar_discussion_1796947831868.jpg';

export function RubricAndJournalsSection({ onOpenShare }: RubricAndJournalsSectionProps) {
  const [imageFailed, setImageFailed] = useState(false);

  // Interactive Grade Simulator
  const [scoreProses, setScoreProses] = useState(88);
  const [scoreKarya, setScoreKarya] = useState(85);
  const [scorePresentasi, setScorePresentasi] = useState(90);

  const finalScore = useMemo(() => {
    return (scoreProses * 0.4 + scoreKarya * 0.4 + scorePresentasi * 0.2).toFixed(1);
  }, [scoreProses, scoreKarya, scorePresentasi]);

  return (
    <>
      {/* Direktori Jurnal Ilmiah */}
      <section id="jurnal" className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="border-b border-slate-200 pb-6">
          <p className="text-xs font-medium text-slate-500">Rujukan Pustaka Terpercaya</p>
          <h2
            className="mt-1 font-display text-2xl font-bold text-slate-900 sm:text-3xl"
            style={{ textWrap: 'balance' }}
          >
            Direktori Jurnal & Pengelola Sitasi
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-600">
            Gunakan portal jurnal terakreditasi nasional maupun internasional berikut untuk menyusun
            Kajian Pustaka (Bab II) dan merapikan sitasi APA Style.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {JOURNALS.map((journal) => (
            <a
              key={journal.name}
              href={journal.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 transition-colors duration-150 hover:border-blue-900/40 hover:bg-slate-50/70"
            >
              <div>
                <p className="text-xs text-slate-500">{journal.scope}</p>
                <div className="mt-1.5 flex items-center justify-between gap-2">
                  <h3 className="text-base font-semibold text-slate-900 group-hover:text-blue-900">
                    {journal.name}
                  </h3>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-slate-400 transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-blue-900"
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">{journal.description}</p>
              </div>
              <p className="mt-4 font-mono text-[11px] text-slate-400 truncate">
                {journal.url.replace(/^https?:\/\//, '')}
              </p>
            </a>
          ))}
        </div>
      </section>

      {/* Penilaian Transparan + Simulasi Nilai */}
      <section id="penilaian" className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left: Rubric Breakdown */}
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <p className="text-xs font-medium text-slate-500">Evaluasi Pembelajaran</p>
                <h2
                  className="mt-1 font-display text-2xl font-bold text-slate-900 sm:text-3xl"
                  style={{ textWrap: 'balance' }}
                >
                  Bobot Penilaian Karya Tulis & Proses
                </h2>
                <p className="mt-2 text-sm text-slate-600">
                  Penilaian tidak hanya berpusat pada naskah akhir, melainkan menghargai kedisiplinan
                  proses bimbingan dan kemampuan berdiskusi.
                </p>

                <div className="mt-6 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-[#F8F9FB]">
                  {PENILAIAN_RUBRIC.map((item) => (
                    <div key={item.title} className="p-5 sm:flex sm:items-start sm:justify-between sm:gap-6">
                      <div className="min-w-0">
                        <h3 className="text-base font-semibold text-slate-900">{item.title}</h3>
                        <p className="mt-0.5 text-xs text-slate-500">{item.summary}</p>
                        <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.details}</p>
                      </div>
                      <div className="mt-3 shrink-0 sm:mt-0 sm:text-right">
                        <span className="font-mono text-2xl font-bold text-blue-900 tabular-nums">
                          {item.weight}%
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Simulasi Nilai Akhir */}
              <div className="mt-6 rounded-xl border border-slate-200 bg-white p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="text-sm font-semibold text-slate-900">
                      Simulasi Hitung Nilai Akhir
                    </h3>
                    <p className="text-xs text-slate-500">
                      Geser komponen untuk melihat kontribusi tiap bobot (40% · 40% · 20%).
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="text-xs text-slate-500 block">Estimasi Nilai</span>
                    <span className="font-mono text-2xl font-bold text-blue-900 tabular-nums">
                      {finalScore}
                    </span>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div>
                    <div className="flex justify-between text-xs text-slate-700">
                      <label htmlFor="sim-proses">Proses (40%)</label>
                      <span className="font-mono font-semibold tabular-nums">{scoreProses}</span>
                    </div>
                    <input
                      id="sim-proses"
                      type="range"
                      min={0}
                      max={100}
                      value={scoreProses}
                      onChange={(e) => setScoreProses(Number(e.target.value))}
                      className="mt-1.5 w-full accent-blue-900 cursor-pointer"
                    />
                  </div>
                  <div>
                    <div className="flex justify-between text-xs text-slate-700">
                      <label htmlFor="sim-karya">Karya Tulis (40%)</label>
                      <span className="font-mono font-semibold tabular-nums">{scoreKarya}</span>
                    </div>
                    <input
                      id="sim-karya"
                      type="range"
                      min={0}
                      max={100}
                      value={scoreKarya}
                      onChange={(e) => setScoreKarya(Number(e.target.value))}
                      className="mt-1.5 w-full accent-blue-900 cursor-pointer"
                    />
                  </div>
                  <div>
                    <div className="flex justify-between text-xs text-slate-700">
                      <label htmlFor="sim-presentasi">Presentasi (20%)</label>
                      <span className="font-mono font-semibold tabular-nums">{scorePresentasi}</span>
                    </div>
                    <input
                      id="sim-presentasi"
                      type="range"
                      min={0}
                      max={100}
                      value={scorePresentasi}
                      onChange={(e) => setScorePresentasi(Number(e.target.value))}
                      className="mt-1.5 w-full accent-blue-900 cursor-pointer"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Seminar Presentation Photo + Share Callout */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-6">
              <div className="overflow-hidden rounded-xl border border-slate-200 bg-[#F8F9FB]">
                {!imageFailed ? (
                  <img
                    src={SEMINAR_IMAGE}
                    alt="Suasana presentasi dan diskusi hasil penelitian karya tulis ilmiah murid bersama guru pembimbing"
                    referrerPolicy="no-referrer"
                    onError={() => setImageFailed(true)}
                    className="aspect-[4/3] w-full object-cover"
                  />
                ) : (
                  <div className="flex aspect-[4/3] w-full flex-col items-center justify-center bg-slate-100 p-6 text-center">
                    <Presentation className="h-10 w-10 text-blue-900/60" aria-hidden="true" />
                    <p className="mt-2 text-sm font-medium text-slate-700">
                      Presentasi & Diskusi Karya Ilmiah
                    </p>
                  </div>
                )}
                <div className="p-6">
                  <p className="text-xs font-medium text-slate-500">Bab 09 · Forum Diskusi</p>
                  <h3 className="mt-1 font-display text-lg font-bold text-slate-900">
                    Bukan Sidang, Melainkan Ruang Berbagi Temuan
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    Presentasi menjadi momen melatih komunikasi ilmiah dan menerima saran perbaikan
                    konstruktif dari guru pembimbing maupun teman sekelas.
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-blue-950 p-6 text-white">
                <p className="text-xs font-medium text-blue-200">Bagikan ke Kelas & Kelompok</p>
                <h3 className="mt-1 font-display text-lg font-bold">
                  Ajak Teman Belajar Bersama
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-blue-100">
                  Bagikan portal ini lewat WhatsApp, salin tautan, atau pindai QR code agar seluruh
                  anggota kelompok risetmu memiliki akses materi yang sama.
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={onOpenShare}
                    className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2 text-xs font-semibold text-blue-950 hover:bg-blue-50 cursor-pointer"
                  >
                    <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Bagikan Sekarang</span>
                  </button>
                  <a
                    href={SITE_INFO.guidebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-blue-700 px-3.5 py-2 text-xs font-semibold text-white hover:bg-blue-900"
                  >
                    <BookMarked className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Panduan 2026</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Clean Institutional Footer */}
      <footer className="border-t border-slate-200 bg-[#F8F9FB]">
        <div className="mx-auto flex max-w-[1200px] flex-col justify-between gap-6 px-4 py-10 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div>
            <p className="font-display text-base font-bold text-slate-900">{SITE_INFO.school}</p>
            <p className="mt-1 text-xs text-slate-500">
              Portal Pembelajaran Metodologi Penelitian · Disusun dari materi resmi kelas Metopen SMA PJ.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-600">
            <a
              href={`mailto:${SITE_INFO.email}`}
              className="inline-flex items-center gap-1.5 hover:text-slate-900"
            >
              <Mail className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
              <span>{SITE_INFO.email}</span>
            </a>
            <a
              href={`tel:${SITE_INFO.phone.replace(/[^0-9+]/g, '')}`}
              className="inline-flex items-center gap-1.5 hover:text-slate-900 tabular-nums"
            >
              <Phone className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
              <span>{SITE_INFO.phone}</span>
            </a>
            <a
              href={SITE_INFO.originalSiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-slate-300 underline-offset-4 hover:text-slate-900"
            >
              Google Sites Resmi
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
