import express from 'express';
import type { Request, Response } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import type { CoverFrameMode, MediaManifest, MediaSlot } from './src/types/media.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const DATA_DIR = path.resolve(__dirname, 'data');
const UPLOADS_DIR = path.resolve(__dirname, 'public', 'uploads');
const MANIFEST_PATH = path.resolve(DATA_DIR, 'media-manifest.json');

const DEFAULT_MANIFEST: MediaManifest = {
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

function ensureStorage(): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(UPLOADS_DIR)) {
    fs.mkdirSync(UPLOADS_DIR, { recursive: true });
  }
  if (!fs.existsSync(MANIFEST_PATH)) {
    fs.writeFileSync(MANIFEST_PATH, JSON.stringify(DEFAULT_MANIFEST, null, 2), 'utf-8');
  }
}

function readManifest(): MediaManifest {
  ensureStorage();
  try {
    const raw = fs.readFileSync(MANIFEST_PATH, 'utf-8');
    const parsed = JSON.parse(raw) as MediaManifest;
    return {
      coverPhoto: parsed.coverPhoto ?? null,
      coverFrameMode: parsed.coverFrameMode ?? 'balanced',
      coupleHeroPhoto: parsed.coupleHeroPhoto ?? null,
      bridePhoto: parsed.bridePhoto ?? null,
      groomPhoto: parsed.groomPhoto ?? null,
      gallery: Array.isArray(parsed.gallery) ? parsed.gallery : [],
      music: parsed.music ?? { url: null, title: '' },
    };
  } catch {
    return structuredClone(DEFAULT_MANIFEST);
  }
}

function writeManifest(manifest: MediaManifest): void {
  ensureStorage();
  fs.writeFileSync(MANIFEST_PATH, JSON.stringify(manifest, null, 2), 'utf-8');
}

function removeUploadedFileIfLocal(url: string | null | undefined): void {
  if (!url || !url.startsWith('/uploads/')) return;
  const filename = path.basename(url);
  const fullPath = path.resolve(UPLOADS_DIR, filename);
  if (fullPath.startsWith(UPLOADS_DIR) && fs.existsSync(fullPath)) {
    try {
      fs.unlinkSync(fullPath);
    } catch {
      // ignore cleanup error
    }
  }
}

function sanitizeFilename(name: string): string {
  const base = path.basename(name).replace(/[^a-zA-Z0-9._-]/g, '_');
  return base.slice(0, 80) || 'upload';
}

const IMAGE_MIME_EXT: Record<string, string> = {
  'image/jpeg': '.jpg',
  'image/jpg': '.jpg',
  'image/png': '.png',
  'image/webp': '.webp',
  'image/avif': '.avif',
};

const AUDIO_MIME_EXT: Record<string, string> = {
  'audio/mpeg': '.mp3',
  'audio/mp3': '.mp3',
  'audio/wav': '.wav',
  'audio/ogg': '.ogg',
  'audio/mp4': '.m4a',
  'audio/aac': '.aac',
};

function decodeBase64Payload(dataBase64: string): Buffer {
  const commaIdx = dataBase64.indexOf(',');
  const raw = commaIdx !== -1 ? dataBase64.slice(commaIdx + 1) : dataBase64;
  return Buffer.from(raw, 'base64');
}

async function createApp(): Promise<void> {
  ensureStorage();
  const app = express();

  app.use(express.json({ limit: '35mb' }));
  app.use('/uploads', express.static(UPLOADS_DIR));

  app.get('/api/media', (_req: Request, res: Response) => {
    res.json(readManifest());
  });

  app.post('/api/media/upload', (req: Request, res: Response) => {
    try {
      const body = req.body as {
        slot?: MediaSlot;
        filename?: string;
        mimeType?: string;
        dataBase64?: string;
        caption?: string;
        title?: string;
        replaceId?: string;
      };

      const slot = body.slot;
      const mimeType = (body.mimeType || '').toLowerCase();
      const dataBase64 = body.dataBase64;

      if (!slot || !dataBase64) {
        res.status(400).json({ error: 'Missing required upload fields.' });
        return;
      }

      const validSlots: MediaSlot[] = [
        'coverPhoto',
        'coupleHeroPhoto',
        'bridePhoto',
        'groomPhoto',
        'gallery',
        'music',
      ];
      if (!validSlots.includes(slot)) {
        res.status(400).json({ error: 'Invalid media slot.' });
        return;
      }

      const isMusic = slot === 'music';
      const allowedExts = isMusic ? AUDIO_MIME_EXT : IMAGE_MIME_EXT;
      let ext = allowedExts[mimeType];
      if (!ext && isMusic && body.filename?.toLowerCase().endsWith('.mp3')) {
        ext = '.mp3';
      }
      if (!ext) {
        res.status(400).json({
          error: isMusic
            ? 'Unsupported audio format. Please upload an MP3, WAV, M4A, or OGG file.'
            : 'Unsupported image format. Please upload a JPG, PNG, WebP, or AVIF image.',
        });
        return;
      }

      const buffer = decodeBase64Payload(dataBase64);
      if (buffer.byteLength === 0 || buffer.byteLength > 25 * 1024 * 1024) {
        res.status(400).json({ error: 'File size must be between 1 byte and 25 MB.' });
        return;
      }

      const safeBase = sanitizeFilename(body.filename || 'media').replace(/\.[^.]+$/, '');
      const storedName = `${slot}-${Date.now()}-${safeBase}${ext}`;
      const destPath = path.resolve(UPLOADS_DIR, storedName);
      fs.writeFileSync(destPath, buffer);
      const publicUrl = `/uploads/${storedName}`;

      const manifest = readManifest();

      if (slot === 'music') {
        removeUploadedFileIfLocal(manifest.music.url);
        const cleanTitle =
          (body.title || body.filename || 'Wedding Song')
            .replace(/\.[^.]+$/, '')
            .replace(/[_-]+/g, ' ')
            .trim() || 'Wedding Song';
        manifest.music = {
          url: publicUrl,
          title: cleanTitle,
          isDefault: false,
          uploadedAt: new Date().toISOString(),
        };
      } else if (slot === 'gallery') {
        if (body.replaceId) {
          const existingIdx = manifest.gallery.findIndex((item) => item.id === body.replaceId);
          if (existingIdx !== -1) {
            removeUploadedFileIfLocal(manifest.gallery[existingIdx].url);
            manifest.gallery[existingIdx] = {
              ...manifest.gallery[existingIdx],
              url: publicUrl,
              caption: body.caption ?? manifest.gallery[existingIdx].caption,
              isDefault: false,
              uploadedAt: new Date().toISOString(),
            };
          } else {
            manifest.gallery.unshift({
              id: `photo-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
              url: publicUrl,
              caption: body.caption || 'Our Moment',
              isDefault: false,
              uploadedAt: new Date().toISOString(),
            });
          }
        } else {
          manifest.gallery.unshift({
            id: `photo-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
            url: publicUrl,
            caption: body.caption || 'Our Moment',
            isDefault: false,
            uploadedAt: new Date().toISOString(),
          });
        }
      } else {
        removeUploadedFileIfLocal(manifest[slot]);
        manifest[slot] = publicUrl;
      }

      writeManifest(manifest);
      res.json(manifest);
    } catch (error) {
      console.error('Upload error:', error);
      res.status(500).json({ error: 'Failed to save uploaded media.' });
    }
  });

  app.delete('/api/media/slot/:slot', (req: Request, res: Response) => {
    const slot = req.params.slot as MediaSlot;
    const manifest = readManifest();

    if (slot === 'music') {
      removeUploadedFileIfLocal(manifest.music.url);
      manifest.music = { url: null, title: '' };
    } else if (
      slot === 'coverPhoto' ||
      slot === 'coupleHeroPhoto' ||
      slot === 'bridePhoto' ||
      slot === 'groomPhoto'
    ) {
      removeUploadedFileIfLocal(manifest[slot]);
      manifest[slot] = null;
    } else {
      res.status(400).json({ error: 'Invalid slot.' });
      return;
    }

    writeManifest(manifest);
    res.json(manifest);
  });

  app.delete('/api/media/gallery/:id', (req: Request, res: Response) => {
    const { id } = req.params;
    const manifest = readManifest();
    const target = manifest.gallery.find((item) => item.id === id);
    if (target) {
      removeUploadedFileIfLocal(target.url);
      manifest.gallery = manifest.gallery.filter((item) => item.id !== id);
      writeManifest(manifest);
    }
    res.json(manifest);
  });

  app.patch('/api/media/frame', (req: Request, res: Response) => {
    const body = req.body as { coverFrameMode?: CoverFrameMode };
    const mode = body.coverFrameMode;
    if (mode !== 'balanced' && mode !== 'top' && mode !== 'full') {
      res.status(400).json({ error: 'Invalid frame mode.' });
      return;
    }
    const manifest = readManifest();
    manifest.coverFrameMode = mode;
    writeManifest(manifest);
    res.json(manifest);
  });

  app.post('/api/media/reset', (_req: Request, res: Response) => {
    const current = readManifest();
    removeUploadedFileIfLocal(current.coverPhoto);
    removeUploadedFileIfLocal(current.coupleHeroPhoto);
    removeUploadedFileIfLocal(current.bridePhoto);
    removeUploadedFileIfLocal(current.groomPhoto);
    removeUploadedFileIfLocal(current.music.url);
    for (const item of current.gallery) {
      removeUploadedFileIfLocal(item.url);
    }
    const fresh = structuredClone(DEFAULT_MANIFEST);
    writeManifest(fresh);
    res.json(fresh);
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Wedding invitation server running on http://0.0.0.0:${PORT}`);
  });
}

createApp().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
