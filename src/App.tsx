/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence } from 'motion/react';
import type { MediaManifest } from './types/media';
import { TRANSLATIONS, type Language } from './data/translations';
import { FallingPetals } from './components/FallingPetals';
import { OpeningScreen } from './components/OpeningScreen';
import { Navbar } from './components/Navbar';
import { HeroAndInvitation } from './components/HeroAndInvitation';
import { CoupleAndStory } from './components/CoupleAndStory';
import { CountdownSection } from './components/CountdownSection';
import { EventsSection } from './components/EventsSection';
import { VenueAndFooter } from './components/VenueAndFooter';
import { MusicPlayer } from './components/MusicPlayer';
import { MediaStudioModal } from './components/MediaStudioModal';

const LANGUAGE_STORAGE_KEY = 'nd_wedding_language';

const FALLBACK_MANIFEST: MediaManifest = {
  coverPhoto: '/assets/aistudio/1__3__ee6bc2cf.jpeg',
  coverFrameMode: 'balanced',
  coupleHeroPhoto: '/assets/wedding/couple-main.jpg',
  bridePhoto: '/assets/wedding/bride.jpg',
  groomPhoto: '/assets/wedding/groom.jpg',
  gallery: [],
  music: {
    url: '/assets/wedding/sajiri-gojiri.mp3',
    title: 'Sajiri Gojiri — Wedding Song',
    isDefault: true,
    uploadedAt: '2026-12-10T14:23:00.000Z',
  },
};

function getInitialLanguage(): Language {
  try {
    const saved = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (saved === 'en' || saved === 'hi' || saved === 'mr') {
      return saved;
    }
  } catch {
    // ignore storage access issues
  }
  return 'en';
}

export default function App() {
  const [language, setLanguage] = useState<Language>(getInitialLanguage);
  const [hasEntered, setHasEntered] = useState(false);
  const [manifest, setManifest] = useState<MediaManifest>(FALLBACK_MANIFEST);
  const [studioOpen, setStudioOpen] = useState(false);

  // Audio player state (no forced autoplay!)
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [volume, setVolume] = useState(0.65);

  const t = TRANSLATIONS[language];

  useEffect(() => {
    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
    } catch {
      // ignore storage errors
    }
    document.documentElement.lang = language;
  }, [language]);

  useEffect(() => {
    let active = true;
    fetch('/api/media')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: MediaManifest | null) => {
        if (active && data) {
          setManifest(data);
        }
      })
      .catch(() => {
        // Keep fallback manifest if server endpoint is temporarily unreachable
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = volume;
  }, [volume]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (!manifest.music.url) {
      audio.pause();
      setIsMusicPlaying(false);
    }
  }, [manifest.music.url]);

  const handleToggleMusic = () => {
    const audio = audioRef.current;
    if (!audio || !manifest.music.url) return;

    if (isMusicPlaying) {
      audio.pause();
      setIsMusicPlaying(false);
    } else {
      audio.volume = volume;
      audio
        .play()
        .then(() => setIsMusicPlaying(true))
        .catch(() => setIsMusicPlaying(false));
    }
  };

  const handleEnterInvitation = () => {
    const audio = audioRef.current;
    if (audio && manifest.music.url) {
      audio.volume = volume;
      audio
        .play()
        .then(() => setIsMusicPlaying(true))
        .catch(() => setIsMusicPlaying(false));
    }
    setHasEntered(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div
      className={`min-h-screen bg-[#FBF7EF] text-[#2C1810] ${
        language !== 'en' ? 'font-devanagari' : ''
      }`}
    >
      {/* Persistent Audio Element */}
      {manifest.music.url && (
        <audio
          ref={audioRef}
          src={manifest.music.url}
          loop
          preload="auto"
          onEnded={() => setIsMusicPlaying(false)}
          onPause={() => setIsMusicPlaying(false)}
          onPlay={() => setIsMusicPlaying(true)}
        />
      )}

      <AnimatePresence mode="wait">
        {!hasEntered ? (
          <OpeningScreen
            key="opening-cover"
            t={t}
            language={language}
            onLanguageChange={setLanguage}
            coverPhoto={manifest.coverPhoto}
            coverFrameMode={manifest.coverFrameMode}
            onEnter={handleEnterInvitation}
          />
        ) : (
          <div key="main-invitation" className="relative">
            <FallingPetals density="subtle" />

            <Navbar
              t={t}
              language={language}
              onLanguageChange={setLanguage}
              isMusicPlaying={isMusicPlaying}
              hasMusic={Boolean(manifest.music.url)}
              onToggleMusic={handleToggleMusic}
              onOpenStudio={() => setStudioOpen(true)}
            />

            <main>
              <HeroAndInvitation
                t={t}
                coupleHeroPhoto={manifest.coupleHeroPhoto}
                onOpenStudio={() => setStudioOpen(true)}
                onViewCover={() => setHasEntered(false)}
              />

              <CoupleAndStory
                t={t}
                bridePhoto={manifest.bridePhoto}
                groomPhoto={manifest.groomPhoto}
                onOpenStudio={() => setStudioOpen(true)}
              />

              <CountdownSection t={t} />

              <EventsSection t={t} />

              <VenueAndFooter
                t={t}
                onOpenStudio={() => setStudioOpen(true)}
              />
            </main>
          </div>
        )}
      </AnimatePresence>

      {/* Floating Persistent Music Player (visible on main invitation) */}
      {hasEntered && (
        <MusicPlayer
          t={t}
          track={manifest.music}
          isPlaying={isMusicPlaying}
          volume={volume}
          onTogglePlay={handleToggleMusic}
          onVolumeChange={setVolume}
          onOpenStudio={() => setStudioOpen(true)}
        />
      )}

      <MediaStudioModal
        open={studioOpen}
        onClose={() => setStudioOpen(false)}
        t={t}
        manifest={manifest}
        onManifestUpdated={(next) => setManifest(next)}
      />
    </div>
  );
}
