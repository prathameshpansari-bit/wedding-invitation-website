import React, { useEffect, useRef, useState } from 'react';
import {
  Check,
  Loader2,
  Music,
  Pause,
  Play,
  RotateCcw,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import type { CoverFrameMode, MediaManifest, MediaSlot } from '../types/media';
import type { TranslationBundle } from '../data/translations';

interface MediaStudioModalProps {
  open: boolean;
  onClose: () => void;
  t: TranslationBundle;
  manifest: MediaManifest;
  onManifestUpdated: (next: MediaManifest) => void;
}

function readFileAsBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(new Error('Failed to read selected file.'));
    reader.readAsDataURL(file);
  });
}

export const MediaStudioModal: React.FC<MediaStudioModalProps> = ({
  open,
  onClose,
  t,
  manifest,
  onManifestUpdated,
}) => {
  const [busySlot, setBusySlot] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [previewPlaying, setPreviewPlaying] = useState(false);
  const previewAudioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (!open && previewAudioRef.current) {
      previewAudioRef.current.pause();
      setPreviewPlaying(false);
    }
  }, [open]);

  if (!open) return null;

  const uploadSingleFile = async (
    slot: MediaSlot,
    file: File,
    extra?: { caption?: string; replaceId?: string; title?: string }
  ) => {
    setBusySlot(extra?.replaceId ? `replace-${extra.replaceId}` : slot);
    setErrorMessage(null);
    setStatusMessage(null);
    try {
      const dataBase64 = await readFileAsBase64(file);
      const res = await fetch('/api/media/upload', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          slot,
          filename: file.name,
          mimeType: file.type,
          dataBase64,
          caption: extra?.caption,
          replaceId: extra?.replaceId,
          title: extra?.title,
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        throw new Error(json.error || 'Upload failed.');
      }
      onManifestUpdated(json as MediaManifest);
      setStatusMessage(t.studio.uploadSuccess);
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Upload failed.');
    } finally {
      setBusySlot(null);
    }
  };

  const handleClearSlot = async (slot: 'coverPhoto' | 'coupleHeroPhoto' | 'bridePhoto' | 'groomPhoto' | 'music') => {
    setBusySlot(slot);
    setErrorMessage(null);
    try {
      const res = await fetch(`/api/media/slot/${slot}`, { method: 'DELETE' });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'Failed to remove item.');
      onManifestUpdated(json as MediaManifest);
      if (slot === 'music' && previewAudioRef.current) {
        previewAudioRef.current.pause();
        setPreviewPlaying(false);
      }
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Remove failed.');
    } finally {
      setBusySlot(null);
    }
  };

  const handleResetDefaults = async () => {
    setBusySlot('reset');
    setErrorMessage(null);
    try {
      const res = await fetch('/api/media/reset', { method: 'POST' });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'Reset failed.');
      onManifestUpdated(json as MediaManifest);
      setStatusMessage(t.studio.uploadSuccess);
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Reset failed.');
    } finally {
      setBusySlot(null);
    }
  };

  const handleFrameModeChange = async (mode: CoverFrameMode) => {
    setBusySlot('frame');
    setErrorMessage(null);
    try {
      const res = await fetch('/api/media/frame', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ coverFrameMode: mode }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'Failed to update framing.');
      onManifestUpdated(json as MediaManifest);
      setStatusMessage(t.studio.uploadSuccess);
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Failed to update framing.');
    } finally {
      setBusySlot(null);
    }
  };

  const togglePreviewSong = () => {
    const audio = previewAudioRef.current;
    if (!audio || !manifest.music.url) return;
    if (previewPlaying) {
      audio.pause();
      setPreviewPlaying(false);
    } else {
      audio.play().then(() => setPreviewPlaying(true)).catch(() => setPreviewPlaying(false));
    }
  };

  const portraitSlots: {
    key: 'coverPhoto' | 'coupleHeroPhoto' | 'bridePhoto' | 'groomPhoto';
    label: string;
    value: string | null;
  }[] = [
    { key: 'coverPhoto', label: t.studio.coverPhotoLabel, value: manifest.coverPhoto },
    { key: 'coupleHeroPhoto', label: t.studio.coupleHeroLabel, value: manifest.coupleHeroPhoto },
    { key: 'bridePhoto', label: t.studio.bridePortraitLabel, value: manifest.bridePhoto },
    { key: 'groomPhoto', label: t.studio.groomPortraitLabel, value: manifest.groomPhoto },
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t.studio.title}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A0E0A]/75 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-[#C59B43]/60 bg-[#FFFDF8] shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#C59B43]/30 bg-[#FBF7EF] px-6 py-5">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#6E1D2A]">
              {t.studio.title}
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-[#5C4438]">
              {t.studio.subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.studio.close}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#C59B43]/40 bg-[#FFFDF8] text-[#2C1810] hover:bg-[#F3E7D4] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-8">
          <p className="rounded-xl border border-[#C59B43]/35 bg-[#FBF7EF] px-4 py-3 text-xs sm:text-sm text-[#4E382E]">
            {t.studio.storageNotice}
          </p>

          {errorMessage && (
            <p className="rounded-lg border border-[#6E1D2A]/40 bg-[#6E1D2A]/10 px-4 py-2.5 text-sm text-[#6E1D2A]">
              {errorMessage}
            </p>
          )}
          {statusMessage && (
            <p className="inline-flex items-center gap-2 rounded-lg border border-[#355E3B]/35 bg-[#355E3B]/10 px-4 py-2 text-sm text-[#355E3B]">
              <Check className="w-4 h-4" />
              <span>{statusMessage}</span>
            </p>
          )}

          {/* Featured Couple, Cover, Bride & Groom Slots */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {portraitSlots.map((item) => (
              <div
                key={item.key}
                className="flex flex-col justify-between rounded-xl border border-[#C59B43]/35 bg-[#FBF7EF]/60 p-4"
              >
                <div className="flex items-center gap-4">
                  <div className="h-20 w-16 shrink-0 overflow-hidden rounded-lg border border-[#C59B43]/45 bg-[#EFE3CE] flex items-center justify-center">
                    {item.value ? (
                      <img
                        src={item.value}
                        alt={item.label}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover object-top"
                      />
                    ) : (
                      <span className="font-display text-lg text-[#8B6216]">—</span>
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#2C1810]">{item.label}</p>
                    <p className="text-xs text-[#685046] mt-0.5">
                      {item.value ? 'Active photo' : t.studio.noPhotoYet}
                    </p>
                  </div>
                </div>

                {item.key === 'coverPhoto' && item.value && (
                  <div className="mt-3 pt-3 border-t border-[#C59B43]/25">
                    <p className="text-[11px] font-medium text-[#685046] mb-1.5">
                      {t.studio.coverFrameLabel}
                    </p>
                    <div className="grid grid-cols-3 gap-1 rounded-lg border border-[#C59B43]/35 bg-[#FFFDF8] p-0.5">
                      {(
                        [
                          { id: 'balanced', label: t.studio.frameBalanced },
                          { id: 'top', label: t.studio.frameTop },
                          { id: 'full', label: t.studio.frameFull },
                        ] as { id: CoverFrameMode; label: string }[]
                      ).map((opt) => {
                        const active = (manifest.coverFrameMode ?? 'balanced') === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            disabled={busySlot === 'frame'}
                            onClick={() => handleFrameModeChange(opt.id)}
                            className={`rounded-md px-1.5 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                              active
                                ? 'bg-[#6E1D2A] text-[#FFFDF8]'
                                : 'text-[#5C4438] hover:text-[#2C1810]'
                            }`}
                          >
                            {opt.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                <div className="mt-4 flex items-center gap-2">
                  <label className="inline-flex flex-1 items-center justify-center gap-1.5 min-h-[38px] rounded-lg bg-[#6E1D2A] hover:bg-[#57141F] px-3 py-1.5 text-xs font-medium text-[#FFFDF8] transition-colors cursor-pointer">
                    {busySlot === item.key ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <Upload className="w-3.5 h-3.5" />
                    )}
                    <span>
                      {busySlot === item.key
                        ? t.studio.uploading
                        : item.value
                        ? t.studio.replaceButton
                        : t.studio.uploadButton}
                    </span>
                    <input
                      type="file"
                      accept="image/*"
                      className="sr-only"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) uploadSingleFile(item.key, file);
                        e.target.value = '';
                      }}
                    />
                  </label>

                  {item.value && (
                    <button
                      type="button"
                      onClick={() => handleClearSlot(item.key)}
                      disabled={busySlot === item.key}
                      className="inline-flex items-center justify-center gap-1 min-h-[38px] rounded-lg border border-[#C59B43]/50 bg-[#FFFDF8] px-3 py-1.5 text-xs font-medium text-[#6E1D2A] hover:bg-[#F3E7D4] cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>{t.studio.removeButton}</span>
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Background Wedding Music MP3 Manager */}
          <div className="rounded-xl border border-[#C59B43]/35 bg-[#FBF7EF]/60 p-5">
            <h3 className="font-display text-xl font-semibold text-[#6E1D2A]">
              {t.studio.musicSectionLabel}
            </h3>

            <div className="mt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3 min-w-0">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#C59B43]/50 bg-[#FFFDF8] text-[#6E1D2A]">
                  <Music className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-[#2C1810]">
                    {manifest.music.url ? manifest.music.title : t.music.noTrack}
                  </p>
                  <p className="text-xs text-[#685046]">
                    {manifest.music.url ? 'MP3 / Audio ready' : t.music.clickToPlayHint}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {manifest.music.url && (
                  <>
                    <audio
                      ref={previewAudioRef}
                      src={manifest.music.url}
                      onEnded={() => setPreviewPlaying(false)}
                    />
                    <button
                      type="button"
                      onClick={togglePreviewSong}
                      className="inline-flex items-center gap-1.5 min-h-[38px] rounded-lg border border-[#C59B43]/55 bg-[#FFFDF8] px-3 py-1.5 text-xs font-medium text-[#6E1D2A] hover:bg-[#F3E7D4] cursor-pointer"
                    >
                      {previewPlaying ? (
                        <Pause className="w-3.5 h-3.5" />
                      ) : (
                        <Play className="w-3.5 h-3.5" />
                      )}
                      <span>
                        {previewPlaying ? t.studio.stopPreview : t.studio.previewSong}
                      </span>
                    </button>
                  </>
                )}

                <label className="inline-flex items-center gap-1.5 min-h-[38px] rounded-lg bg-[#6E1D2A] hover:bg-[#57141F] px-3.5 py-1.5 text-xs font-medium text-[#FFFDF8] cursor-pointer">
                  {busySlot === 'music' ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Upload className="w-3.5 h-3.5" />
                  )}
                  <span>{t.studio.uploadSongButton}</span>
                  <input
                    type="file"
                    accept="audio/*,.mp3"
                    className="sr-only"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) uploadSingleFile('music', file);
                      e.target.value = '';
                    }}
                  />
                </label>

                {manifest.music.url && (
                  <button
                    type="button"
                    onClick={() => handleClearSlot('music')}
                    className="inline-flex items-center gap-1 min-h-[38px] rounded-lg border border-[#C59B43]/50 bg-[#FFFDF8] px-3 py-1.5 text-xs font-medium text-[#6E1D2A] hover:bg-[#F3E7D4] cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>{t.studio.removeButton}</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#C59B43]/30 bg-[#FBF7EF] px-6 py-4">
          <button
            type="button"
            onClick={handleResetDefaults}
            disabled={busySlot === 'reset'}
            className="inline-flex items-center gap-1.5 min-h-[38px] rounded-lg border border-[#C59B43]/50 bg-[#FFFDF8] px-3.5 py-1.5 text-xs font-medium text-[#5C4438] hover:text-[#6E1D2A] cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{t.studio.resetDefaults}</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="min-h-[40px] rounded-lg bg-[#6E1D2A] px-5 py-2 text-sm font-medium text-[#FFFDF8] hover:bg-[#57141F] cursor-pointer"
          >
            {t.studio.close}
          </button>
        </div>
      </div>
    </div>
  );
};
