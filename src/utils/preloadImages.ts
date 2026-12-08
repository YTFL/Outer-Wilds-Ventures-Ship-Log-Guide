import { SHIP_LOG_NODES } from '../data/shipLogData';

let preloaded = false;

export function preloadShipLogImages(): void {
  if (preloaded || typeof window === 'undefined') return;
  preloaded = true;

  for (const node of SHIP_LOG_NODES) {
    if (!node.imageUrl || node.imageUrl.startsWith('data:')) continue;
    const img = new Image();
    img.decoding = 'sync';
    img.src = node.imageUrl;
    if (typeof img.decode === 'function') {
      img.decode().catch(() => {
        // Ignore decode errors for any missing/aborted image
      });
    }
  }
}
