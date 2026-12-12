import { useMemo, useState } from 'react';
import { ChevronDown, Search } from 'lucide-react';
import {
  FAQ_ITEMS,
  FaqItem,
  GLOSSARY_CATEGORIES,
  GLOSSARY_TERMS,
} from '../data/metopenData';

type HubView = 'kamus' | 'faq';

export function KnowledgeHubSection() {
  const [hubView, setHubView] = useState<HubView>('kamus');
  const [searchQuery, setSearchQuery] = useState('');
  const [glossaryCategory, setGlossaryCategory] = useState<string>('Semua');
  const [faqTopic, setFaqTopic] = useState<'Semua' | FaqItem['topic']>('Semua');
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0].id);

  const filteredGlossary = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return GLOSSARY_TERMS.filter((item) => {
      const matchCat = glossaryCategory === 'Semua' || item.categoryCode === glossaryCategory;
      const matchQuery =
        !q ||
        item.term.toLowerCase().includes(q) ||
        item.definition.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [searchQuery, glossaryCategory]);

  const filteredFaq = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return FAQ_ITEMS.filter((item) => {
      const matchTopic = faqTopic === 'Semua' || item.topic === faqTopic;
      const matchQuery =
        !q || item.question.toLowerCase().includes(q) || item.answer.toLowerCase().includes(q);
      return matchTopic && matchQuery;
    });
  }, [searchQuery, faqTopic]);

  return (
    <section id="referensi" className="border-y border-slate-200 bg-white">
      <div className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="flex flex-col gap-6 border-b border-slate-200 pb-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500">Pusat Referensi Cepat</p>
            <h2
              className="mt-1 font-display text-2xl font-bold text-slate-900 sm:text-3xl"
              style={{ textWrap: 'balance' }}
            >
              Kamus Istilah & Tanya Jawab (FAQ)
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-600">
              Cari {GLOSSARY_TERMS.length} istilah kunci penelitian dari kategori A hingga I atau
              temukan jawaban atas {FAQ_ITEMS.length} pertanyaan yang paling sering diajukan murid.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Pilih mode referensi"
            className="inline-flex items-center gap-1 rounded-lg bg-slate-200/70 p-1 self-start lg:self-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={hubView === 'kamus'}
              onClick={() => setHubView('kamus')}
              className={`rounded-md px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                hubView === 'kamus'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Kamus Istilah ({GLOSSARY_TERMS.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={hubView === 'faq'}
              onClick={() => setHubView('faq')}
              className={`rounded-md px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                hubView === 'faq'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              FAQ ({FAQ_ITEMS.length})
            </button>
          </div>
        </div>

        {/* Search + Filter Bar */}
        <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-sm">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                hubView === 'kamus'
                  ? 'Cari istilah (misal: Slovin, triangulasi, hipotesis)...'
                  : 'Cari pertanyaan (misal: APA style, sampel, Bab I)...'
              }
              aria-label="Cari di kamus istilah atau FAQ"
              className="w-full rounded-lg border border-slate-300 bg-white py-2.5 pl-10 pr-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-900 focus:outline-none"
            />
          </div>

          {hubView === 'kamus' ? (
            <div className="flex flex-wrap items-center gap-1.5">
              {GLOSSARY_CATEGORIES.map((cat) => (
                <button
                  key={cat.code}
                  type="button"
                  onClick={() => setGlossaryCategory(cat.code)}
                  className={`rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    glossaryCategory === cat.code
                      ? 'bg-blue-900 text-white'
                      : 'border border-slate-200 bg-[#F8F9FB] text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          ) : (
            <div className="flex flex-wrap items-center gap-1.5">
              {(['Semua', 'Dasar', 'Metode & Sampel', 'Penulisan & Sitasi'] as const).map(
                (topic) => (
                  <button
                    key={topic}
                    type="button"
                    onClick={() => setFaqTopic(topic)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      faqTopic === topic
                        ? 'bg-blue-900 text-white'
                        : 'border border-slate-200 bg-[#F8F9FB] text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {topic}
                  </button>
                )
              )}
            </div>
          )}
        </div>

        {/* Content Grid */}
        {hubView === 'kamus' ? (
          filteredGlossary.length > 0 ? (
            <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {filteredGlossary.map((item) => (
                <article
                  key={`${item.categoryCode}-${item.term}`}
                  className="rounded-xl border border-slate-200 bg-[#F8F9FB] p-5"
                >
                  <p className="text-xs font-medium text-slate-500">
                    {item.categoryCode} · {item.category}
                  </p>
                  <h3 className="mt-1.5 text-base font-semibold text-slate-900">{item.term}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.definition}</p>
                </article>
              ))}
            </div>
          ) : (
            <div className="mt-8 rounded-xl border border-slate-200 bg-[#F8F9FB] p-10 text-center text-sm text-slate-500">
              Tidak ditemukan istilah yang cocok dengan pencarian “{searchQuery}”.
            </div>
          )
        ) : filteredFaq.length > 0 ? (
          <div className="mt-8 divide-y divide-slate-200 overflow-hidden rounded-xl border border-slate-200 bg-[#F8F9FB]">
            {filteredFaq.map((item) => {
              const isOpen = openFaqId === item.id;
              return (
                <div key={item.id} className="bg-white">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left transition-colors hover:bg-slate-50 cursor-pointer"
                  >
                    <div>
                      <p className="text-xs font-medium text-slate-500">{item.topic}</p>
                      <p className="mt-0.5 text-sm font-semibold text-slate-900">{item.question}</p>
                    </div>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-slate-500 transition-transform duration-150 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-slate-100 bg-[#F8F9FB] px-6 py-4 text-sm leading-relaxed text-slate-700">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          <div className="mt-8 rounded-xl border border-slate-200 bg-[#F8F9FB] p-10 text-center text-sm text-slate-500">
            Tidak ditemukan pertanyaan yang cocok dengan pencarian “{searchQuery}”.
          </div>
        )}
      </div>
    </section>
  );
}
