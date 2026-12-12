import { useState } from 'react';
import { ArrowRight, BookOpen, Check, Copy, ExternalLink, Library } from 'lucide-react';
import { GLOSSARY_TERMS, JOURNALS, MODULES, SITE_INFO } from '../data/metopenData';
import { copyTextReliably, getShareablePortalUrl } from '../utils/shareUtils';

interface HeroSectionProps {
  completedCount: number;
  onOpenShare: () => void;
}

const HERO_IMAGE = '/src/assets/images/hero_metopen_library_1796947829955.jpg';

export function HeroSection({ completedCount, onOpenShare }: HeroSectionProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const [copiedQuick, setCopiedQuick] = useState(false);

  const handleQuickCopy = async () => {
    const { publicUrl } = getShareablePortalUrl();
    const ok = await copyTextReliably(publicUrl || window.location.href);
    if (ok) {
      setCopiedQuick(true);
      window.setTimeout(() => setCopiedQuick(false), 2000);
    } else {
      onOpenShare();
    }
  };

  return (
    <section id="beranda" className="border-b border-slate-200 bg-white">
      <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Column */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="text-xs font-medium tracking-wide text-slate-500">
                {SITE_INFO.school} · Mata Pelajaran Metodologi Penelitian
              </p>

              <h1
                className="mt-4 font-display text-3xl font-bold leading-[1.12] tracking-tight text-slate-900 sm:text-4xl lg:text-[2.85rem]"
                style={{ textWrap: 'balance' }}
              >
                Dari Rasa Ingin Tahu Menjadi Karya Ilmiah yang Bermakna.
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600">
                {SITE_INFO.description} Jelajahi 9 modul terstruktur, kamus istilah penelitian,
                direktori jurnal ilmiah, hingga alat bantu perancangan judul dan sampel dalam satu
                portal belajar.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#modul"
                  className="inline-flex items-center gap-2 rounded-lg bg-blue-900 px-5 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-blue-800 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-900"
                >
                  <span>Mulai Belajar Modul 01</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href={SITE_INFO.guidebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-800 transition-colors duration-150 hover:border-slate-400 hover:bg-slate-50 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-900"
                >
                  <BookOpen className="h-4 w-4 text-blue-900" aria-hidden="true" />
                  <span>Buku Panduan Kartul 2026</span>
                  <ExternalLink className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={handleQuickCopy}
                  className="inline-flex items-center gap-1.5 rounded-lg px-3 py-3 text-sm font-medium text-slate-600 transition-colors duration-150 hover:bg-slate-100 hover:text-slate-900 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copiedQuick ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                      <span className="text-emerald-700">Tautan Tersalin</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      <span>Salin Link</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="mt-8 border-t border-slate-200 pt-5 text-xs text-slate-500 flex flex-wrap items-center gap-x-3 gap-y-1">
              <span>Progres Belajar Tersimpan:</span>
              <span className="font-mono font-semibold text-slate-900 tabular-nums">
                {completedCount} / {MODULES.length} Modul
              </span>
              <span aria-hidden="true">·</span>
              <a
                href={SITE_INFO.originalSiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-slate-300 underline-offset-4 hover:text-slate-800"
              >
                Sumber Google Sites Resmi
              </a>
            </div>
          </div>

          {/* Right Photographic Frame */}
          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[280px] overflow-hidden rounded-xl border border-slate-200 bg-slate-100 lg:min-h-[380px]">
              {!imageFailed ? (
                <img
                  src={HERO_IMAGE}
                  alt="Murid SMA Plus Pembangunan Jaya Bintaro berdiskusi riset ilmiah di ruang perpustakaan sekolah"
                  referrerPolicy="no-referrer"
                  onError={() => setImageFailed(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full min-h-[320px] flex-col items-center justify-center bg-gradient-to-br from-slate-100 via-blue-50 to-slate-200 p-8 text-center">
                  <Library className="h-12 w-12 text-blue-900/60" aria-hidden="true" />
                  <p className="mt-3 font-display text-lg font-semibold text-slate-800">
                    Ruang Riset {SITE_INFO.school}
                  </p>
                  <p className="mt-1 text-sm text-slate-600">
                    Belajar menyusun karya tulis ilmiah secara bertahap dan kolaboratif
                  </p>
                </div>
              )}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/80 via-slate-950/35 to-transparent p-5 text-white">
                <p className="text-xs font-medium text-slate-200">
                  Pendekatan Kelas · Latihan, Bimbingan, & Diskusi
                </p>
                <p className="mt-1 text-sm font-medium">
                  Menulis karya tulis ilmiah bukan ujian akhir, melainkan wadah latihan berpikir kritis.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 4-Column Structural Summary Strip */}
        <div className="mt-12 grid grid-cols-2 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-[#F8F9FB] sm:grid-cols-4 sm:divide-x sm:divide-y-0">
          <div className="p-5">
            <p className="font-mono text-2xl font-semibold text-slate-900 tabular-nums">
              0{MODULES.length}
            </p>
            <p className="mt-1 text-sm font-medium text-slate-700">Modul Belajar</p>
            <p className="mt-0.5 text-xs text-slate-500">Bab I hingga Presentasi</p>
          </div>
          <div className="p-5">
            <p className="font-mono text-2xl font-semibold text-slate-900 tabular-nums">
              {GLOSSARY_TERMS.length}
            </p>
            <p className="mt-1 text-sm font-medium text-slate-700">Kamus Istilah</p>
            <p className="mt-0.5 text-xs text-slate-500">Kategori A–I lengkap</p>
          </div>
          <div className="p-5">
            <p className="font-mono text-2xl font-semibold text-slate-900 tabular-nums">
              0{JOURNALS.length}
            </p>
            <p className="mt-1 text-sm font-medium text-slate-700">Direktori Jurnal</p>
            <p className="mt-0.5 text-xs text-slate-500">Nasional & Internasional</p>
          </div>
          <div className="p-5">
            <p className="font-mono text-2xl font-semibold text-slate-900 tabular-nums">
              40·40·20
            </p>
            <p className="mt-1 text-sm font-medium text-slate-700">Bobot Penilaian</p>
            <p className="mt-0.5 text-xs text-slate-500">Proses · Karya · Diskusi</p>
          </div>
        </div>
      </div>
    </section>
  );
}
