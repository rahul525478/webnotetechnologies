import * as THREE from "three";

/**
 * Returns an optimal device pixel ratio for crisp rendering on both
 * high-DPI mobile screens (Retina/AMOLED) and desktop monitors.
 */
export function getOptimalPixelRatio(): number {
  if (typeof window === "undefined") return 1;
  return Math.min(window.devicePixelRatio || 1, 2.25);
}

/**
 * Applies high-clarity sampling, sRGB color space, mipmaps, and anisotropic
 * filtering so 2D UI/data textures remain sharp at grazing 3D angles.
 */
export function enhanceCanvasTexture(
  texture: THREE.CanvasTexture,
  renderer?: THREE.WebGLRenderer
): THREE.CanvasTexture {
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.generateMipmaps = true;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.magFilter = THREE.LinearFilter;
  const maxAniso = renderer ? renderer.capabilities.getMaxAnisotropy() : 8;
  texture.anisotropy = Math.min(8, Math.max(1, maxAniso));
  texture.needsUpdate = true;
  return texture;
}

/**
 * Creates a supersampled CanvasTexture (default 2x DPI) from logical drawing coordinates
 * so text, icons, and charts inside 3D models render razor-sharp on mobile and desktop.
 */
export function createCrispCanvas(
  logicalWidth: number,
  logicalHeight: number,
  scale = 2
): { canvas: HTMLCanvasElement; ctx: CanvasRenderingContext2D | null } {
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(logicalWidth * scale);
  canvas.height = Math.round(logicalHeight * scale);
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.scale(scale, scale);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
  }
  return { canvas, ctx };
}
