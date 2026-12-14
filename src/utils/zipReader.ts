import { unzipSync } from 'fflate';
import type { ZipImageItem } from '../types/passport';

const IMAGE_EXT_RE = /\.(png|jpe?g|webp)$/i;

export async function extractPassportZipImages(file: File): Promise<ZipImageItem[]> {
  const buffer = await file.arrayBuffer();
  const bytes = new Uint8Array(buffer);
  const unzipped = unzipSync(bytes);

  const entries = Object.entries(unzipped)
    .filter(([name]) => !name.startsWith('__MACOSX') && IMAGE_EXT_RE.test(name))
    .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }));

  return entries.map(([name, data]) => {
    const ext = name.split('.').pop()?.toLowerCase() ?? 'png';
    const mime =
      ext === 'jpg' || ext === 'jpeg'
        ? 'image/jpeg'
        : ext === 'webp'
          ? 'image/webp'
          : 'image/png';
    const blob = new Blob([data.slice()], { type: mime });
    return {
      name: name.split('/').pop() || name,
      url: URL.createObjectURL(blob),
    };
  });
}
