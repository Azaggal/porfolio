import fs from 'node:fs';
import path from 'node:path';

const IMAGE_EXTENSIONS = ['.jpg', '.jpeg', '.png', '.webp'];

/**
 * Automatically detects an image placed under `public/images/<baseName>.{jpg,jpeg,png,webp}`
 * so dropping a photo into `public/images/` renders it without manual code edits.
 */
export function findPublicImage(baseName: string): string | null {
  const imagesDir = path.resolve(process.cwd(), 'public', 'images');
  if (!fs.existsSync(imagesDir)) {
    return null;
  }

  for (const ext of IMAGE_EXTENSIONS) {
    const candidate = `${baseName}${ext}`;
    if (fs.existsSync(path.join(imagesDir, candidate))) {
      return `/images/${candidate}`;
    }
  }

  try {
    const entries = fs.readdirSync(imagesDir);
    const lowerBase = baseName.toLowerCase();
    const match = entries.find((entry) => {
      const parsed = path.parse(entry);
      return (
        parsed.name.toLowerCase() === lowerBase &&
        IMAGE_EXTENSIONS.includes(parsed.ext.toLowerCase())
      );
    });
    return match ? `/images/${match}` : null;
  } catch {
    return null;
  }
}
