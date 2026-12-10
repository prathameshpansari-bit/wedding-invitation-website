export type MediaSlot =
  | 'coverPhoto'
  | 'coupleHeroPhoto'
  | 'bridePhoto'
  | 'groomPhoto'
  | 'gallery'
  | 'music';

export type CoverFrameMode = 'balanced' | 'top' | 'full';

export interface GalleryPhoto {
  id: string;
  url: string;
  caption?: string;
  focus?: string;
  isDefault?: boolean;
  uploadedAt: string;
}

export interface MusicTrack {
  url: string | null;
  title: string;
  isDefault?: boolean;
  uploadedAt?: string;
}

export interface MediaManifest {
  coverPhoto: string | null;
  coverFrameMode?: CoverFrameMode;
  coupleHeroPhoto: string | null;
  bridePhoto: string | null;
  groomPhoto: string | null;
  gallery: GalleryPhoto[];
  music: MusicTrack;
}
