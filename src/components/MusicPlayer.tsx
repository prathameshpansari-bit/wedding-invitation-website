import React, { useState } from 'react';
import { Music, Pause, Play, SlidersHorizontal, Upload, Volume2, VolumeX, X } from 'lucide-react';
import type { MusicTrack } from '../types/media';
import type { TranslationBundle } from '../data/translations';

interface MusicPlayerProps {
  t: TranslationBundle;
  track: MusicTrack;
  isPlaying: boolean;
  volume: number;
  onTogglePlay: () => void;
  onVolumeChange: (val: number) => void;
  onOpenStudio: () => void;
}

export const MusicPlayer: React.FC<MusicPlayerProps> = ({
  t,
  track,
  isPlaying,
  volume,
  onTogglePlay,
  onVolumeChange,
  onOpenStudio,
}) => {
  const [expanded, setExpanded] = useState(false);
  const hasAudio = Boolean(track.url);

  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-2">
      {/* Expandable Volume & Track Controls Popover */}
      {expanded && (
        <div className="w-72 rounded-2xl border border-[#C59B43]/50 bg-[#FFFDF8]/96 p-4 shadow-[0_16px_40px_rgba(44,24,16,0.18)] backdrop-blur-md">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <p className="text-[11px] uppercase tracking-wider font-medium text-[#8B6216]">
                {hasAudio ? (isPlaying ? t.music.playing : t.music.paused) : t.music.noTrack}
              </p>
              <p className="mt-0.5 truncate font-display text-lg font-semibold text-[#6E1D2A]">
                {hasAudio ? track.title : t.music.noTrack}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setExpanded(false)}
              aria-label="Close music controls"
              className="inline-flex h-8 w-8 items-center justify-center rounded-md text-[#5C4438] hover:bg-[#F3E7D4] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {hasAudio ? (
            <div className="mt-4 space-y-3">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => onVolumeChange(volume === 0 ? 0.6 : 0)}
                  aria-label={volume === 0 ? 'Unmute' : 'Mute'}
                  className="text-[#6E1D2A] hover:opacity-80 cursor-pointer"
                >
                  {volume === 0 ? (
                    <VolumeX className="w-4 h-4" />
                  ) : (
                    <Volume2 className="w-4 h-4" />
                  )}
                </button>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.02}
                  value={volume}
                  aria-label={t.music.volume}
                  onChange={(e) => onVolumeChange(Number(e.target.value))}
                  className="h-1.5 w-full accent-[#6E1D2A] cursor-pointer"
                />
              </div>

              <button
                type="button"
                onClick={onOpenStudio}
                className="flex w-full items-center justify-center gap-2 min-h-[38px] rounded-lg border border-[#C59B43]/50 bg-[#FBF7EF] px-3 py-1.5 text-xs font-medium text-[#6E1D2A] hover:bg-[#F3E7D4] transition-colors cursor-pointer"
              >
                <Upload className="w-3.5 h-3.5" />
                <span>{t.studio.uploadSongButton}</span>
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => {
                setExpanded(false);
                onOpenStudio();
              }}
              className="mt-4 flex w-full items-center justify-center gap-2 min-h-[40px] rounded-lg bg-[#6E1D2A] px-3 py-2 text-xs font-medium text-[#FFFDF8] cursor-pointer"
            >
              <Upload className="w-3.5 h-3.5" />
              <span>{t.music.uploadSong}</span>
            </button>
          )}
        </div>
      )}

      {/* Compact Floating Music Bar */}
      <div className="flex items-center gap-1.5 rounded-full border border-[#C59B43]/60 bg-[#FFFDF8]/95 p-1.5 shadow-[0_10px_28px_rgba(44,24,16,0.16)] backdrop-blur-md">
        <button
          type="button"
          onClick={hasAudio ? onTogglePlay : onOpenStudio}
          aria-label={hasAudio ? (isPlaying ? t.music.pause : t.music.play) : t.music.uploadSong}
          className="inline-flex items-center gap-2 min-h-[38px] rounded-full bg-[#6E1D2A] hover:bg-[#57141F] px-3.5 py-1.5 text-xs font-medium text-[#FFFDF8] transition-colors whitespace-nowrap cursor-pointer"
        >
          {hasAudio ? (
            isPlaying ? (
              <Pause className="w-3.5 h-3.5 shrink-0" />
            ) : (
              <Play className="w-3.5 h-3.5 shrink-0" />
            )
          ) : (
            <Music className="w-3.5 h-3.5 shrink-0" />
          )}

          <span>
            {hasAudio
              ? isPlaying
                ? t.music.pause
                : t.music.play
              : t.music.noTrack}
          </span>

          {/* Animated Visualizer Bars when Playing */}
          {isPlaying && (
            <span className="inline-flex h-3.5 items-end gap-0.5 ml-0.5" aria-hidden="true">
              <span className="w-0.5 h-full bg-[#F4D992] rounded-full origin-bottom animate-eq-1" />
              <span className="w-0.5 h-full bg-[#F4D992] rounded-full origin-bottom animate-eq-2" />
              <span className="w-0.5 h-full bg-[#F4D992] rounded-full origin-bottom animate-eq-3" />
            </span>
          )}
        </button>

        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-label={t.music.volume}
          aria-expanded={expanded}
          className="inline-flex items-center justify-center min-h-[38px] min-w-[38px] rounded-full text-[#6E1D2A] hover:bg-[#F3E7D4] transition-colors cursor-pointer"
        >
          <SlidersHorizontal className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
