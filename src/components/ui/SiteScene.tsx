"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

// A quiet, site-wide ambient backdrop: brand-colored particles plus one slowly tumbling
// low-poly centerpiece — a faceted gem with a tilted ring, modeled in Blender (headless, via
// its `bpy` Python module — no GUI in this environment) and exported as public/models/gem.glb.
// The authoring script lives in blender/make_gem.py; re-run it and re-export to change the
// shape. The canvas is `position: fixed`, mounted once in the root layout above every page's content,
// so it stays put behind the whole site as you scroll rather than living inside one section.
// It never competes with text: pointer-events:none, aria-hidden, and every panel/card on the
// page keeps its own opaque background, so this only ever shows through the gaps between them.
const PARTICLE_COUNT = 190;

// Falls back to the light-theme values if a CSS variable isn't resolvable yet (first paint).
function readThemeColors() {
  const style = getComputedStyle(document.documentElement);
  const pick = (name: string, fallback: string) => (style.getPropertyValue(name) || fallback).trim();
  return [pick("--accent-solid", "#3730a3"), pick("--accent", "#3730a3"), pick("--marigold", "#f2b84b")];
}

export default function SiteScene() {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    // WebGL support can be entirely absent (old browser, disabled GPU, some headless tools) —
    // fail silently into "no background" rather than throwing past this decorative layer.
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    } catch {
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 100);
    camera.position.z = 20;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    mount.appendChild(renderer.domElement);

    // Geometry + material are created exactly once, before the loop — never per-frame.
    const colors = readThemeColors().map((c) => new THREE.Color(c));
    const positions = new Float32Array(PARTICLE_COUNT * 3);
    const particleColors = new Float32Array(PARTICLE_COUNT * 3);
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 42;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 26;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 22;
      const c = colors[i % colors.length];
      particleColors[i * 3] = c.r;
      particleColors[i * 3 + 1] = c.g;
      particleColors[i * 3 + 2] = c.b;
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("color", new THREE.BufferAttribute(particleColors, 3));
    const material = new THREE.PointsMaterial({
      size: 0.16,
      vertexColors: true,
      transparent: true,
      opacity: 0.34,
      sizeAttenuation: true,
    });
    const points = new THREE.Points(geometry, material);
    scene.add(points);

    // The centerpiece: the Blender-modeled gem+ring (public/models/gem.glb), parked up and to
    // the right, clear of the hero text column, that slowly tumbles in place. Rendered as
    // wireframe-over-its-real-geometry so it reads as a quiet line-art accent, not a logo, while
    // the facets are genuinely the ones modeled in Blender (not a three.js primitive). The hero
    // text column fills the narrow viewport completely (no clear patch beside it), so the gem
    // only shows from a tablet width up — added/removed on resize below, never just scaled down,
    // so it never overlaps the headline. It loads asynchronously; `cancelled` guards against the
    // component unmounting (route change, fast refresh) before the file finishes loading.
    const GEM_MIN_WIDTH = 860;
    let gem: THREE.Object3D | null = null;
    let gemAdded = false;
    let cancelled = false;
    const syncGem = () => {
      if (!gem) return;
      const shouldShow = window.innerWidth >= GEM_MIN_WIDTH;
      if (shouldShow && !gemAdded) { scene.add(gem); gemAdded = true; }
      else if (!shouldShow && gemAdded) { scene.remove(gem); gemAdded = false; }
    };
    const base = process.env.NEXT_PUBLIC_BASE_PATH || "";
    new GLTFLoader().load(
      `${base}/models/gem.glb`,
      (gltf) => {
        if (cancelled) return;
        const group = gltf.scene;
        group.traverse((child) => {
          if (child instanceof THREE.Mesh) {
            child.material = new THREE.MeshBasicMaterial({
              color: colors[1] ?? colors[0],
              wireframe: true,
              transparent: true,
              opacity: 0.5,
            });
          }
        });
        // The model's own radius (1.6) reads smaller on screen than the old placeholder
        // primitive it replaces did, so it's scaled back up here rather than remodeled — this
        // is purely a screen-size tweak, the facets themselves are still the Blender-authored ones.
        group.scale.setScalar(2.1);
        group.position.set(10.5, 5, -3);
        gem = group;
        syncGem();
      },
      undefined,
      // A failed load (e.g. the file is missing) just means no centerpiece — the particle
      // backdrop alone still looks intentional, so this stays silent rather than throwing.
      () => {},
    );

    // Re-read the CSS custom properties (and recolor) whenever the site's theme toggle changes
    // `data-theme`/the class on <html> — otherwise switching to dark mode would leave the
    // particles tinted for light mode until the next full reload.
    const applyThemeColors = () => {
      const fresh = readThemeColors().map((c) => new THREE.Color(c));
      const colorAttr = geometry.getAttribute("color") as THREE.BufferAttribute;
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const c = fresh[i % fresh.length];
        colorAttr.setXYZ(i, c.r, c.g, c.b);
      }
      colorAttr.needsUpdate = true;
      gem?.traverse((child) => {
        if (child instanceof THREE.Mesh) (child.material as THREE.MeshBasicMaterial).color.copy(fresh[1] ?? fresh[0]);
      });
    };
    const themeObserver = new MutationObserver(applyThemeColors);
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["class", "data-theme"] });

    // prefers-reduced-motion is read live, not once — an OS-level change mid-session (or a
    // change in the simulator/dev tools) takes effect immediately, not just at page load.
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let noMotion = motionQuery.matches;
    const onMotionChange = (e: MediaQueryListEvent) => { noMotion = e.matches; };
    motionQuery.addEventListener("change", onMotionChange);

    // The only "offscreen" state a fixed, full-viewport layer has is the tab itself being
    // hidden — there's no scrolled-away section to gate on, since this never scrolls.
    const onVisibilityChange = () => {};
    document.addEventListener("visibilitychange", onVisibilityChange);

    const onResize = () => {
      renderer.setSize(window.innerWidth, window.innerHeight);
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      syncGem();
    };
    window.addEventListener("resize", onResize, { passive: true });

    // Subtle mouse parallax across the whole viewport: the camera drifts a little toward the
    // pointer, damped (lerp) rather than snapping. The canvas itself is pointer-events: none,
    // so this never blocks clicks on real content.
    let targetX = 0;
    let targetY = 0;
    const onPointerMove = (e: PointerEvent) => {
      if (noMotion) return;
      targetX = (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
      targetY = (e.clientY / Math.max(1, window.innerHeight)) * 2 - 1;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const clock = new THREE.Clock();
    let frameId = 0;
    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const dt = clock.getDelta();
      if (!noMotion && document.visibilityState === "visible") {
        points.rotation.y += dt * 0.035;
        points.rotation.x += dt * 0.01;
        if (gem) {
          gem.rotation.y += dt * 0.09;
          gem.rotation.x += dt * 0.05;
        }
        // Damped approach toward the pointer target — 0.03 keeps it slow and calm, not snappy.
        camera.position.x += (targetX * 1.8 - camera.position.x) * 0.03;
        camera.position.y += (-targetY * 1.2 - camera.position.y) * 0.03;
        camera.lookAt(0, 0, 0);
      }
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelled = true;
      cancelAnimationFrame(frameId);
      themeObserver.disconnect();
      motionQuery.removeEventListener("change", onMotionChange);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onPointerMove);
      geometry.dispose();
      material.dispose();
      gem?.traverse((child) => {
        if (child instanceof THREE.Mesh) {
          child.geometry.dispose();
          (child.material as THREE.MeshBasicMaterial).dispose();
        }
      });
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) mount.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={mountRef} className="pf-site-canvas" aria-hidden="true" />;
}
