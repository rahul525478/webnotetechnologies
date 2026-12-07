import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { getOptimalPixelRatio } from "./textureQuality";

export interface StudioSceneContext {
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  renderer: THREE.WebGLRenderer;
  controls: OrbitControls;
  rootGroup: THREE.Group;
  isMobile: boolean;
  prefersReducedMotion: boolean;
  start: (onTick: (elapsed: number) => void) => () => void;
}

/**
 * Shared high-DPI studio Three.js scene setup with OrbitControls (360° drag rotation),
 * balanced multi-point studio lighting, IntersectionObserver pause, and clean disposal.
 */
export function createStudioScene(
  container: HTMLDivElement,
  cameraPos: [number, number, number] = [0, 0.25, 6.2],
  accentLightHex = 0x2563eb
): StudioSceneContext {
  const isMobile = window.innerWidth < 768;
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const width = container.clientWidth || 500;
  const height = container.clientHeight || 400;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
  camera.position.set(...cameraPos);

  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true,
    powerPreference: "high-performance",
  });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.setSize(width, height);
  renderer.setPixelRatio(getOptimalPixelRatio());
  container.appendChild(renderer.domElement);

  const ambientLight = new THREE.AmbientLight(0xffffff, 1.55);
  scene.add(ambientLight);

  const keyLight = new THREE.DirectionalLight(0xffffff, 1.65);
  keyLight.position.set(4, 6, 5);
  scene.add(keyLight);

  const rimLight = new THREE.PointLight(accentLightHex, 2.2, 18);
  rimLight.position.set(-4, 2.5, 4);
  scene.add(rimLight);

  const fillLight = new THREE.PointLight(0x06b6d4, 1.4, 16);
  fillLight.position.set(3.5, -2, 3);
  scene.add(fillLight);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableZoom = false;
  controls.enablePan = false;
  controls.enableDamping = true;
  controls.dampingFactor = 0.07;
  controls.rotateSpeed = 0.85;
  controls.update();

  const rootGroup = new THREE.Group();
  scene.add(rootGroup);

  const start = (onTick: (elapsed: number) => void) => {
    let isVisible = true;
    let animId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      if (!isVisible) return;
      if (!prefersReducedMotion) {
        onTick(clock.getElapsedTime());
      }
      controls.update();
      renderer.render(scene, camera);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 500;
      const h = container.clientHeight || 400;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    animate();

    return () => {
      cancelAnimationFrame(animId);
      observer.disconnect();
      window.removeEventListener("resize", handleResize);
      controls.dispose();
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  };

  return {
    scene,
    camera,
    renderer,
    controls,
    rootGroup,
    isMobile,
    prefersReducedMotion,
    start,
  };
}
