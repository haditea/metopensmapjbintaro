import { useEffect, useRef, useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import {
  Check,
  Copy,
  ExternalLink,
  Mail,
  MessageCircle,
  Send,
  Share2,
  X,
} from 'lucide-react';
import { SITE_INFO } from '../data/metopenData';
import {
  copyTextReliably,
  getShareablePortalUrl,
  shareWithFallback,
} from '../utils/shareUtils';

interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ShareModal({ isOpen, onClose }: ShareModalProps) {
  const [linkChoice, setLinkChoice] = useState<'portal' | 'panduan' | 'original'>('portal');
  const [copied, setCopied] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setCopied(false);
    setStatusMessage(null);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const { publicUrl, isDevPreview } = getShareablePortalUrl();
  const targetUrl =
    linkChoice === 'portal'
      ? publicUrl || SITE_INFO.originalSiteUrl
      : linkChoice === 'panduan'
        ? SITE_INFO.guidebookUrl
        : SITE_INFO.originalSiteUrl;

  const shareText = `Portal Belajar Metodologi Penelitian (${SITE_INFO.school}) — Modul Bab 01–09, Kamus Istilah, Direktori Jurnal, & Kalkulator Riset: ${targetUrl}`;

  const handleCopy = async () => {
    const ok = await copyTextReliably(targetUrl);
    if (ok) {
      setCopied(true);
      setStatusMessage('Tautan berhasil disalin ke papan klip.');
      window.setTimeout(() => setCopied(false), 2400);
    } else {
      if (inputRef.current) {
        inputRef.current.focus();
        inputRef.current.select();
        inputRef.current.setSelectionRange(0, targetUrl.length);
      }
      setStatusMessage('Tautan sudah dipilih — tekan Ctrl+C (atau tahan lalu Salin).');
    }
  };

  const handleNativeShare = async () => {
    const outcome = await shareWithFallback({
      title: SITE_INFO.fullTitle,
      text: SITE_INFO.description,
      url: targetUrl,
    });

    if (outcome === 'copied_fallback') {
      setCopied(true);
      setStatusMessage('Menu berbagi sistem dibatasi browser — tautan otomatis disalin.');
      window.setTimeout(() => setCopied(false), 2400);
    } else if (outcome === 'failed') {
      if (inputRef.current) {
        inputRef.current.focus();
        inputRef.current.select();
      }
      setStatusMessage('Silakan salin tautan pada kotak di atas secara manual.');
    }
  };

  const whatsappHref = `https://wa.me/?text=${encodeURIComponent(shareText)}`;
  const telegramHref = `https://t.me/share/url?url=${encodeURIComponent(targetUrl)}&text=${encodeURIComponent(
    SITE_INFO.fullTitle
  )}`;
  const mailHref = `mailto:?subject=${encodeURIComponent(SITE_INFO.fullTitle)}&body=${encodeURIComponent(
    shareText
  )}`;

  const canNativeShare = typeof navigator !== 'undefined' && typeof navigator.share === 'function';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="share-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-xl sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-slate-500">Bagikan ke Murid, Guru & Rekan</p>
            <h2 id="share-modal-title" className="mt-1 font-display text-xl font-bold text-slate-900">
              Bagikan Portal Metopen SMA PJ
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup jendela bagikan"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-slate-900 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Link Target Switcher */}
        <div className="mt-5 flex items-center gap-1 rounded-lg bg-slate-100 p-1">
          <button
            type="button"
            onClick={() => {
              setLinkChoice('portal');
              setCopied(false);
              setStatusMessage(null);
            }}
            className={`flex-1 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
              linkChoice === 'portal' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Portal Web Ini
          </button>
          <button
            type="button"
            onClick={() => {
              setLinkChoice('panduan');
              setCopied(false);
              setStatusMessage(null);
            }}
            className={`flex-1 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
              linkChoice === 'panduan' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Panduan Kartul 2026
          </button>
          <button
            type="button"
            onClick={() => {
              setLinkChoice('original');
              setCopied(false);
              setStatusMessage(null);
            }}
            className={`flex-1 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
              linkChoice === 'original' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Google Sites Asli
          </button>
        </div>

        {/* QR Code + Copy Input */}
        <div className="mt-5 flex flex-col items-center gap-5 rounded-xl border border-slate-200 bg-[#F8F9FB] p-5 sm:flex-row">
          <div className="shrink-0 rounded-lg border border-slate-200 bg-white p-2.5">
            <QRCodeSVG value={targetUrl} size={112} level="M" />
          </div>
          <div className="w-full min-w-0">
            <p className="text-xs font-semibold text-slate-800">Pindai QR atau Salin Tautan</p>
            <p className="mt-1 text-xs text-slate-500">
              {linkChoice === 'portal' && isDevPreview
                ? 'Tautan otomatis diarahkan ke alamat publik agar bisa dibuka orang lain tanpa login.'
                : 'Cocok ditampilkan di proyektor kelas atau dibagikan di grup angkatan.'}
            </p>
            <div className="mt-3 flex items-center gap-2">
              <input
                ref={inputRef}
                id="share-url-input"
                type="text"
                readOnly
                value={targetUrl}
                onFocus={(e) => e.currentTarget.select()}
                aria-label="Tautan yang akan dibagikan"
                className="min-w-0 flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2 font-mono text-xs text-slate-700 focus:border-blue-900 focus:outline-none"
              />
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 rounded-lg bg-blue-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-blue-800 whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copied ? 'Tersalin' : 'Salin'}</span>
              </button>
            </div>
            {statusMessage && (
              <p role="status" className="mt-2 text-[11px] font-medium text-blue-900">
                {statusMessage}
              </p>
            )}
          </div>
        </div>

        {/* Direct Share Channels */}
        <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50 whitespace-nowrap"
          >
            <MessageCircle className="h-4 w-4 text-emerald-700" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>

          <a
            href={telegramHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50 whitespace-nowrap"
          >
            <Send className="h-4 w-4 text-sky-700" aria-hidden="true" />
            <span>Telegram</span>
          </a>

          <a
            href={mailHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50 whitespace-nowrap"
          >
            <Mail className="h-4 w-4 text-slate-700" aria-hidden="true" />
            <span>Email</span>
          </a>

          {canNativeShare ? (
            <button
              type="button"
              onClick={handleNativeShare}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50 whitespace-nowrap cursor-pointer"
            >
              <Share2 className="h-4 w-4 text-blue-900" aria-hidden="true" />
              <span>Lainnya</span>
            </button>
          ) : (
            <a
              href={targetUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50 whitespace-nowrap"
            >
              <ExternalLink className="h-4 w-4 text-blue-900" aria-hidden="true" />
              <span>Buka Tab</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
