import { useMemo, useState } from 'react';
import { Calculator, Check, CheckCircle2, Copy, FileEdit, HelpCircle, RotateCcw, XCircle } from 'lucide-react';
import { PRACTICE_QUIZ } from '../data/metopenData';
import { copyTextReliably } from '../utils/shareUtils';

type ToolTab = 'kerangka' | 'slovin' | 'kuis';

export function ResearchToolsSection() {
  const [activeTab, setActiveTab] = useState<ToolTab>('kerangka');

  // Tool 1: Perancang Kerangka Judul & Rumusan Masalah
  const [approach, setApproach] = useState<'kuantitatif' | 'kualitatif'>('kuantitatif');
  const [varX, setVarX] = useState('Durasi Penggunaan Media Sosial');
  const [varY, setVarY] = useState('Kualitas Tidur');
  const [subject, setSubject] = useState('Murid Kelas XI SMA Plus Pembangunan Jaya Bintaro');
  const [copiedDraft, setCopiedDraft] = useState(false);

  // Tool 2: Kalkulator Sampel Slovin
  const [populationInput, setPopulationInput] = useState('240');
  const [marginError, setMarginError] = useState<0.01 | 0.05 | 0.1>(0.05);

  // Tool 3: Kuis Latihan Cepat
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  const generatedDraft = useMemo(() => {
    const cleanX = varX.trim() || '[Variabel Bebas / Fokus Kajian]';
    const cleanY = varY.trim() || '[Variabel Terikat / Fenomena]';
    const cleanSub = subject.trim() || '[Subjek & Lokasi Penelitian]';

    if (approach === 'kuantitatif') {
      return {
        judul: `Pengaruh ${cleanX} terhadap ${cleanY} pada ${cleanSub}`,
        rumusan: [
          `Bagaimana gambaran tingkat ${cleanX.toLowerCase()} pada ${cleanSub}?`,
          `Bagaimana gambaran ${cleanY.toLowerCase()} pada ${cleanSub}?`,
          `Apakah terdapat pengaruh signifikan ${cleanX.toLowerCase()} terhadap ${cleanY.toLowerCase()} pada ${cleanSub}?`,
        ],
        h0: `Tidak terdapat pengaruh yang signifikan antara ${cleanX.toLowerCase()} terhadap ${cleanY.toLowerCase()} pada ${cleanSub}.`,
        ha: `Terdapat pengaruh yang signifikan antara ${cleanX.toLowerCase()} terhadap ${cleanY.toLowerCase()} pada ${cleanSub}.`,
      };
    }

    return {
      judul: `Analisis ${cleanX} dalam Membentuk ${cleanY} pada ${cleanSub}`,
      rumusan: [
        `Bagaimana bentuk dan dinamika ${cleanX.toLowerCase()} yang dialami oleh ${cleanSub}?`,
        `Faktor apa saja yang memengaruhi ${cleanY.toLowerCase()} pada ${cleanSub}?`,
        `Bagaimana makna dan dampak dari fenomena tersebut bagi keseharian ${cleanSub}?`,
      ],
      h0: 'Penelitian kualitatif tidak menggunakan pengujian hipotesis statistik (H0/Ha), melainkan berfokus pada pendalaman makna dan pola temuan lapangan.',
      ha: 'Analisis menggunakan Model Interaktif Miles & Huberman (reduksi data, penyajian data, penarikan kesimpulan) serta uji keabsahan triangulasi.',
    };
  }, [approach, varX, varY, subject]);

  const handleCopyDraft = async () => {
    const text = [
      `RANCANGAN AWAL KARYA TULIS ILMIAH (${approach.toUpperCase()})`,
      `Judul: ${generatedDraft.judul}`,
      '',
      'Rumusan Masalah:',
      ...generatedDraft.rumusan.map((r, i) => `${i + 1}. ${r}`),
      '',
      approach === 'kuantitatif' ? `H0: ${generatedDraft.h0}\nHa: ${generatedDraft.ha}` : generatedDraft.h0,
    ].join('\n');

    const ok = await copyTextReliably(text);
    if (ok) {
      setCopiedDraft(true);
      window.setTimeout(() => setCopiedDraft(false), 2000);
    }
  };

  const slovinResult = useMemo(() => {
    const N = Number(populationInput);
    if (!Number.isFinite(N) || N <= 0) {
      return null;
    }
    const raw = N / (1 + N * marginError * marginError);
    const rounded = Math.ceil(raw);
    return {
      N,
      raw: raw.toFixed(2),
      rounded,
      totalSamplingRecommended: N < 100,
    };
  }, [populationInput, marginError]);

  const quizScore = useMemo(() => {
    return PRACTICE_QUIZ.reduce((acc, q) => {
      return acc + (answers[q.id] === q.correctIndex ? 1 : 0);
    }, 0);
  }, [answers]);

  return (
    <section id="alat-bantu" className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      <div className="flex flex-col gap-5 border-b border-slate-200 pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-xs font-medium text-slate-500">Lab Praktik Metodologi</p>
          <h2
            className="mt-1 font-display text-2xl font-bold text-slate-900 sm:text-3xl"
            style={{ textWrap: 'balance' }}
          >
            Alat Bantu Riset & Latihan Cepat
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-600">
            Gunakan ruang praktik interaktif ini untuk menyusun draf judul, menghitung ukuran sampel
            dengan rumus Slovin, atau menguji pemahaman konsep sebelum bimbingan.
          </p>
        </div>

        {/* Interactive Mode Switcher */}
        <div
          role="tablist"
          aria-label="Pilih alat bantu riset"
          className="inline-flex flex-wrap items-center gap-1 rounded-lg bg-slate-200/70 p-1 self-start lg:self-auto"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'kerangka'}
            onClick={() => setActiveTab('kerangka')}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'kerangka'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <FileEdit className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Perancang Judul</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'slovin'}
            onClick={() => setActiveTab('slovin')}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'slovin'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Calculator className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Kalkulator Slovin</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'kuis'}
            onClick={() => setActiveTab('kuis')}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'kuis'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Kuis Latihan (5 Soal)</span>
          </button>
        </div>
      </div>

      {/* Tab 1: Perancang Kerangka Judul */}
      {activeTab === 'kerangka' && (
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-5">
            <h3 className="text-base font-semibold text-slate-900">Parameter Rancangan Awal</h3>
            <p className="mt-1 text-xs text-slate-500">
              Selaras dengan materi Bab 02 (Variabel), Bab 03 (Judul), dan Bab 04 (Rumusan Masalah).
            </p>

            <div className="mt-5 space-y-4">
              <div>
                <span className="block text-xs font-semibold text-slate-700">
                  Pendekatan Penelitian
                </span>
                <div className="mt-1.5 grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setApproach('kuantitatif')}
                    className={`rounded-lg border px-3 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                      approach === 'kuantitatif'
                        ? 'border-blue-900 bg-blue-900 text-white'
                        : 'border-slate-200 bg-[#F8F9FB] text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    Kuantitatif (Angka)
                  </button>
                  <button
                    type="button"
                    onClick={() => setApproach('kualitatif')}
                    className={`rounded-lg border px-3 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                      approach === 'kualitatif'
                        ? 'border-blue-900 bg-blue-900 text-white'
                        : 'border-slate-200 bg-[#F8F9FB] text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    Kualitatif (Narasi)
                  </button>
                </div>
              </div>

              <div>
                <label htmlFor="input-var-x" className="block text-xs font-semibold text-slate-700">
                  {approach === 'kuantitatif'
                    ? 'Variabel Bebas (X — Penyebab / Pengaruh)'
                    : 'Fokus Kajian / Fenomena Utama'}
                </label>
                <input
                  id="input-var-x"
                  type="text"
                  value={varX}
                  onChange={(e) => setVarX(e.target.value)}
                  placeholder="Contoh: Pola Belajar Kelompok"
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-900 focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="input-var-y" className="block text-xs font-semibold text-slate-700">
                  {approach === 'kuantitatif'
                    ? 'Variabel Terikat (Y — Akibat / Hasil)'
                    : 'Dampak / Aspek yang Diamati'}
                </label>
                <input
                  id="input-var-y"
                  type="text"
                  value={varY}
                  onChange={(e) => setVarY(e.target.value)}
                  placeholder="Contoh: Kepercayaan Diri Presentasi"
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-900 focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="input-subject" className="block text-xs font-semibold text-slate-700">
                  Subjek & Lokasi Penelitian
                </label>
                <input
                  id="input-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Contoh: Murid SMA Plus Pembangunan Jaya Bintaro"
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-900 focus:outline-none"
                />
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-7 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
                <span className="text-xs font-medium text-slate-500">
                  Pratinjau Draf Bimbingan · Siap Dikonsultasikan
                </span>
                <button
                  type="button"
                  onClick={handleCopyDraft}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-50 cursor-pointer"
                >
                  {copiedDraft ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-700" />
                      <span className="text-emerald-700">Tersalin</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Salin Draf</span>
                    </>
                  )}
                </button>
              </div>

              <div className="mt-5">
                <p className="text-xs font-semibold text-blue-900">Rekomendasi Judul KTI</p>
                <p className="mt-1.5 font-display text-xl font-bold leading-snug text-slate-900">
                  “{generatedDraft.judul}”
                </p>
              </div>

              <div className="mt-6">
                <p className="text-xs font-semibold text-slate-900">Draf Rumusan Masalah</p>
                <ol className="mt-2.5 space-y-2 text-sm text-slate-700">
                  {generatedDraft.rumusan.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="font-mono text-xs font-semibold text-blue-900 tabular-nums mt-0.5">
                        {idx + 1}.
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="mt-6 rounded-lg bg-[#F8F9FB] p-4 border border-slate-200">
                <p className="text-xs font-semibold text-slate-900">
                  {approach === 'kuantitatif' ? 'Rancangan Hipotesis (H0 & Ha)' : 'Catatan Analisis'}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  <strong className="text-slate-900">
                    {approach === 'kuantitatif' ? 'H0: ' : 'Fokus: '}
                  </strong>
                  {generatedDraft.h0}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  <strong className="text-slate-900">
                    {approach === 'kuantitatif' ? 'Ha: ' : 'Model: '}
                  </strong>
                  {generatedDraft.ha}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Kalkulator Sampel Slovin */}
      {activeTab === 'slovin' && (
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-5">
            <h3 className="text-base font-semibold text-slate-900">Hitung Ukuran Sampel (Slovin)</h3>
            <p className="mt-1 text-xs text-slate-500">
              Sesuai panduan Bab 06 & FAQ Metopen SMA PJ untuk menentukan jumlah responden minimal.
            </p>

            <div className="mt-5 space-y-5">
              <div>
                <label htmlFor="slovin-n" className="block text-xs font-semibold text-slate-700">
                  Jumlah Populasi (N) — orang / unit
                </label>
                <input
                  id="slovin-n"
                  type="number"
                  min={1}
                  max={1000000}
                  value={populationInput}
                  onChange={(e) => setPopulationInput(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 font-mono text-sm text-slate-900 tabular-nums focus:border-blue-900 focus:outline-none"
                />
              </div>

              <div>
                <span className="block text-xs font-semibold text-slate-700">
                  Batas Toleransi Kesalahan (Margin of Error, e)
                </span>
                <div className="mt-1.5 grid grid-cols-3 gap-2">
                  {([0.01, 0.05, 0.1] as const).map((err) => (
                    <button
                      key={err}
                      type="button"
                      onClick={() => setMarginError(err)}
                      className={`rounded-lg border px-3 py-2 font-mono text-xs font-semibold tabular-nums transition-colors cursor-pointer ${
                        marginError === err
                          ? 'border-blue-900 bg-blue-900 text-white'
                          : 'border-slate-200 bg-[#F8F9FB] text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      {(err * 100).toFixed(0)}% (e={err})
                    </button>
                  ))}
                </div>
                <p className="mt-2 text-xs text-slate-500">
                  Penelitian sosial dan pendidikan di tingkat SMA umumnya menggunakan batas kesalahan
                  5% (0,05) atau 10% (0,10).
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-7 flex flex-col justify-between">
            {slovinResult ? (
              <div>
                <p className="text-xs font-medium text-slate-500">Hasil Perhitungan Rumus Slovin</p>
                <div className="mt-3 flex flex-wrap items-baseline gap-4">
                  <span className="font-mono text-4xl font-bold text-blue-900 tabular-nums">
                    {slovinResult.rounded}
                  </span>
                  <span className="text-sm font-medium text-slate-700">
                    responden minimal (hasil tepat: <span className="font-mono">{slovinResult.raw}</span>)
                  </span>
                </div>

                <div className="mt-6 rounded-lg border border-slate-200 bg-[#F8F9FB] p-4 font-mono text-xs text-slate-700 tabular-nums">
                  <p>Rumus: n = N / (1 + N × e²)</p>
                  <p className="mt-1.5">
                    n = {slovinResult.N} / (1 + {slovinResult.N} × ({marginError})²) ={' '}
                    {slovinResult.raw} ≈ {slovinResult.rounded} sampel
                  </p>
                </div>

                <div className="mt-5 rounded-lg border border-slate-200 bg-white p-4">
                  <p className="text-xs font-semibold text-slate-900">
                    {slovinResult.totalSamplingRecommended
                      ? 'Catatan Pedoman Praktis (Populasi < 100)'
                      : 'Rekomendasi Teknik Pengambilan Sampel'}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    {slovinResult.totalSamplingRecommended
                      ? `Karena populasi (${slovinResult.N}) kurang dari 100 orang, pedoman praktis menyarankan menjadikan seluruh populasi sebagai sampel (total sampling) jika memungkinkan.`
                      : `Gunakan probability sampling jika daftar lengkap ${slovinResult.N} anggota populasi tersedia, atau non-probability sampling jika membutuhkan kriteria responden tertentu.`}
                  </p>
                </div>
              </div>
            ) : (
              <div className="flex h-full items-center justify-center py-10 text-sm text-slate-500">
                Masukkan jumlah populasi lebih dari 0 untuk melihat hasil perhitungan.
              </div>
            )}
          </div>
        </div>
      )}

      {/* Tab 3: Kuis Latihan Cepat */}
      {activeTab === 'kuis' && (
        <div className="mt-8 rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
          <div className="flex flex-col gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="text-base font-semibold text-slate-900">
                Kuis Latihan Cepat Metodologi Penelitian
              </h3>
              <p className="mt-1 text-xs text-slate-500">
                5 soal pilihan ganda untuk mengukur pemahaman konsep inti sebelum mengerjakan kuis resmi.
              </p>
            </div>
            <div className="flex items-center gap-3">
              {quizSubmitted && (
                <span className="font-mono text-sm font-semibold text-blue-900 tabular-nums">
                  Skor: {quizScore} / {PRACTICE_QUIZ.length}
                </span>
              )}
              <button
                type="button"
                onClick={() => {
                  setAnswers({});
                  setQuizSubmitted(false);
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Ulangi</span>
              </button>
            </div>
          </div>

          <div className="mt-6 space-y-6">
            {PRACTICE_QUIZ.map((q, qIdx) => {
              const selected = answers[q.id];
              return (
                <div key={q.id} className="border-b border-slate-200 pb-6 last:border-b-0 last:pb-0">
                  <p className="text-xs font-medium text-slate-500">
                    Soal 0{qIdx + 1} · {q.moduleRef}
                  </p>
                  <p className="mt-1.5 text-sm font-semibold text-slate-900">{q.question}</p>
                  <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {q.options.map((opt, optIdx) => {
                      const isChosen = selected === optIdx;
                      const isCorrect = q.correctIndex === optIdx;

                      let styleClass =
                        'border-slate-200 bg-[#F8F9FB] text-slate-700 hover:bg-slate-100';
                      if (quizSubmitted) {
                        if (isCorrect) {
                          styleClass = 'border-emerald-300 bg-emerald-50 text-emerald-900 font-medium';
                        } else if (isChosen && !isCorrect) {
                          styleClass = 'border-rose-300 bg-rose-50 text-rose-900';
                        } else {
                          styleClass = 'border-slate-200 bg-white text-slate-500';
                        }
                      } else if (isChosen) {
                        styleClass = 'border-blue-900 bg-blue-50 text-blue-950 font-semibold';
                      }

                      return (
                        <button
                          key={optIdx}
                          type="button"
                          disabled={quizSubmitted}
                          onClick={() =>
                            setAnswers((prev) => ({
                              ...prev,
                              [q.id]: optIdx,
                            }))
                          }
                          className={`flex items-center justify-between gap-2 rounded-lg border px-3.5 py-2.5 text-left text-xs transition-colors ${styleClass} ${
                            quizSubmitted ? 'cursor-default' : 'cursor-pointer'
                          }`}
                        >
                          <span>{opt}</span>
                          {quizSubmitted && isCorrect && (
                            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-700" />
                          )}
                          {quizSubmitted && isChosen && !isCorrect && (
                            <XCircle className="h-4 w-4 shrink-0 text-rose-700" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {quizSubmitted && (
                    <p className="mt-3 text-xs leading-relaxed text-slate-600">
                      <strong className="text-slate-900">Pembahasan: </strong>
                      {q.explanation}
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-5">
            <span className="text-xs text-slate-500 tabular-nums">
              Terjawab: {Object.keys(answers).length} / {PRACTICE_QUIZ.length} soal
            </span>
            <button
              type="button"
              disabled={Object.keys(answers).length < PRACTICE_QUIZ.length || quizSubmitted}
              onClick={() => setQuizSubmitted(true)}
              className="rounded-lg bg-blue-900 px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-blue-800 disabled:cursor-not-allowed disabled:bg-slate-300 cursor-pointer"
            >
              Periksa Jawaban
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
