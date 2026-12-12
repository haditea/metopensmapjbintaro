export interface ShareUrlInfo {
  publicUrl: string;
  isDevPreview: boolean;
}

/**
 * Menghasilkan URL publik yang aman dibagikan ke orang lain.
 * Mengonversi domain pratinjau developer (`ais-dev-*`) ke URL publik (`ais-pre-*`)
 * agar penerima tautan tidak mengalami error akses/login.
 */
export function getShareablePortalUrl(): ShareUrlInfo {
  if (typeof window === 'undefined') {
    return { publicUrl: '', isDevPreview: false };
  }

  const { origin, pathname } = window.location;
  const cleanPath = pathname === '/' ? '' : pathname;
  const isDevPreview = /^https?:\/\/ais-dev-/i.test(origin);
  const publicOrigin = isDevPreview
    ? origin.replace(/^(https?:\/\/)ais-dev-/i, '$1ais-pre-')
    : origin;

  return {
    publicUrl: `${publicOrigin}${cleanPath}`,
    isDevPreview,
  };
}

/**
 * Menyalin teks ke papan klip dengan fallback textarea
 * untuk lingkungan iframe atau browser dengan pembatasan Clipboard API.
 */
export async function copyTextReliably(text: string): Promise<boolean> {
  if (!text) return false;

  if (
    typeof navigator !== 'undefined' &&
    navigator.clipboard &&
    typeof navigator.clipboard.writeText === 'function' &&
    typeof window !== 'undefined' &&
    window.isSecureContext
  ) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Lanjut ke fallback execCommand
    }
  }

  if (typeof document === 'undefined') return false;

  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.top = '-9999px';
  textarea.style.left = '-9999px';
  textarea.style.opacity = '0';

  document.body.appendChild(textarea);
  textarea.focus();
  textarea.select();
  textarea.setSelectionRange(0, text.length);

  let success = false;
  try {
    success = document.execCommand('copy');
  } catch {
    success = false;
  } finally {
    document.body.removeChild(textarea);
  }

  return success;
}

export type NativeShareOutcome = 'shared' | 'cancelled' | 'copied_fallback' | 'failed';

export async function shareWithFallback(payload: {
  title: string;
  text: string;
  url: string;
}): Promise<NativeShareOutcome> {
  if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
    try {
      await navigator.share(payload);
      return 'shared';
    } catch (err) {
      if (err instanceof Error && err.name === 'AbortError') {
        return 'cancelled';
      }
      // Browser atau iframe membatasi Web Share API -> fallback ke salin tautan
    }
  }

  const copied = await copyTextReliably(payload.url);
  return copied ? 'copied_fallback' : 'failed';
}
