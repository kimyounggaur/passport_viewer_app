/**
 * Converts an uploaded photo into the signature royal-blue dot-matrix halftone portrait
 * matching Spread 01 of the AI Studio 2026 Builder Passport.
 */
export async function convertImageToBlueHalftone(file: File): Promise<string> {
  const objectUrl = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = reject;
      el.src = objectUrl;
    });

    const outW = 300;
    const outH = 360;
    const sampleCanvas = document.createElement('canvas');
    sampleCanvas.width = outW;
    sampleCanvas.height = outH;
    const sCtx = sampleCanvas.getContext('2d');
    if (!sCtx) throw new Error('Canvas 2D unavailable');

    // Center-crop image to 5:6 passport aspect ratio
    const targetAspect = outW / outH;
    const srcAspect = img.width / img.height;
    let sx = 0;
    let sy = 0;
    let sw = img.width;
    let sh = img.height;

    if (srcAspect > targetAspect) {
      sw = img.height * targetAspect;
      sx = (img.width - sw) / 2;
    } else {
      sh = img.width / targetAspect;
      sy = (img.height - sh) / 2;
    }

    sCtx.fillStyle = '#ffffff';
    sCtx.fillRect(0, 0, outW, outH);
    sCtx.drawImage(img, sx, sy, sw, sh, 0, 0, outW, outH);
    const { data } = sCtx.getImageData(0, 0, outW, outH);

    const outCanvas = document.createElement('canvas');
    outCanvas.width = outW;
    outCanvas.height = outH;
    const oCtx = outCanvas.getContext('2d');
    if (!oCtx) throw new Error('Output canvas 2D unavailable');

    oCtx.clearRect(0, 0, outW, outH);
    oCtx.fillStyle = '#384ae0';

    const step = 6;
    for (let y = step / 2; y < outH; y += step) {
      for (let x = step / 2; x < outW; x += step) {
        const idx = (Math.floor(y) * outW + Math.floor(x)) * 4;
        const r = data[idx];
        const g = data[idx + 1];
        const b = data[idx + 2];
        const luma = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
        const darkness = 1 - luma;
        if (darkness > 0.14) {
          const radius = Math.min(step * 0.48, darkness * step * 0.52);
          oCtx.beginPath();
          oCtx.arc(x, y, radius, 0, Math.PI * 2);
          oCtx.fill();
        }
      }
    }

    return outCanvas.toDataURL('image/png');
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}
