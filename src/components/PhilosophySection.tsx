import { useState } from 'react';
import { BookText } from 'lucide-react';
import { KATA_PENGANTAR, PENDEKATAN_BELAJAR, PENGANTAR_GURU } from '../data/metopenData';

type TabKey = 'pendekatan' | 'pengantar' | 'kata-pengantar';

const DESK_IMAGE = '/src/assets/images/module_research_desk_1796947830540.jpg';

export function PhilosophySection() {
  const [activeTab, setActiveTab] = useState<TabKey>('pendekatan');
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left Image & Editorial Quote */}
        <div className="flex flex-col justify-between lg:col-span-5">
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
            {!imageFailed ? (
              <img
                src={DESK_IMAGE}
                alt="Meja kerja penelitian berisi buku catatan, bagan alur variabel, jurnal ilmiah, dan perangkat digital"
                referrerPolicy="no-referrer"
                onError={() => setImageFailed(true)}
                className="aspect-[4/3] w-full object-cover"
              />
            ) : (
              <div className="flex aspect-[4/3] w-full flex-col items-center justify-center bg-slate-100 p-6 text-center">
                <BookText className="h-10 w-10 text-blue-900/60" aria-hidden="true" />
                <p className="mt-2 text-sm font-medium text-slate-700">
                  Pendekatan Belajar Metodologi Penelitian
                </p>
              </div>
            )}
            <div className="p-6">
              <p className="text-xs font-medium text-slate-500">Filosofi Pembelajaran</p>
              <blockquote className="mt-2 font-display text-lg font-semibold leading-snug text-slate-900">
                “Jangan takut salah, jangan takut tulisanmu dicoret-coret. Setiap perbaikan adalah
                bukti bahwa kamu sedang belajar.”
              </blockquote>
              <p className="mt-3 text-xs text-slate-500">Tim Guru Metodologi Penelitian · SMA PJ</p>
            </div>
          </div>
        </div>

        {/* Right Switchable Editorial Reader */}
        <div className="flex flex-col justify-between lg:col-span-7">
          <div>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between border-b border-slate-200 pb-5">
              <div>
                <p className="text-xs font-medium text-slate-500">Landasan Kelas</p>
                <h2
                  className="mt-1 font-display text-2xl font-bold text-slate-900 sm:text-3xl"
                  style={{ textWrap: 'balance' }}
                >
                  Mengenal Pendekatan & Pengantar
                </h2>
              </div>

              {/* Segmented Filter Control */}
              <div
                role="tablist"
                aria-label="Pilih bagian pengantar"
                className="inline-flex items-center gap-1 rounded-lg bg-slate-200/70 p-1 self-start sm:self-auto"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'pendekatan'}
                  onClick={() => setActiveTab('pendekatan')}
                  className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    activeTab === 'pendekatan'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Pendekatan
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'pengantar'}
                  onClick={() => setActiveTab('pengantar')}
                  className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    activeTab === 'pengantar'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Pengantar Guru
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'kata-pengantar'}
                  onClick={() => setActiveTab('kata-pengantar')}
                  className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    activeTab === 'kata-pengantar'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Kata Pengantar
                </button>
              </div>
            </div>

            {activeTab === 'pendekatan' && (
              <div className="mt-6 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
                {PENDEKATAN_BELAJAR.map((item) => (
                  <div key={item.number} className="p-6 sm:flex sm:items-start sm:gap-6">
                    <span className="font-mono text-sm font-semibold text-blue-900 tabular-nums shrink-0">
                      {item.number}.
                    </span>
                    <div className="mt-1 sm:mt-0">
                      <h3 className="text-base font-semibold text-slate-900">{item.title}</h3>
                      <p className="mt-0.5 text-xs text-slate-500">{item.subtitle}</p>
                      <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'pengantar' && (
              <article className="mt-6 rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
                <h3 className="font-display text-xl font-bold text-slate-900">
                  {PENGANTAR_GURU.title}
                </h3>
                <p className="mt-1 text-xs text-slate-500">{PENGANTAR_GURU.author}</p>
                <div className="mt-5 space-y-4 text-sm leading-relaxed text-slate-700">
                  {PENGANTAR_GURU.paragraphs.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>
                <p className="mt-6 text-sm font-semibold text-slate-900">
                  Selamat meneliti, Tim Guru Metodologi Penelitian
                </p>
              </article>
            )}

            {activeTab === 'kata-pengantar' && (
              <article className="mt-6 rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
                <h3 className="font-display text-xl font-bold text-slate-900">
                  {KATA_PENGANTAR.title}
                </h3>
                <p className="mt-1 text-xs text-slate-500">{KATA_PENGANTAR.author}</p>
                <div className="mt-5 space-y-4 text-sm leading-relaxed text-slate-700">
                  {KATA_PENGANTAR.paragraphs.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>
                <p className="mt-6 text-sm font-semibold text-slate-900">
                  Bintaro · Tim Penyusun SMA Plus Pembangunan Jaya
                </p>
              </article>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
