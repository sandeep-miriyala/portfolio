"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

// A quiet particle drift behind the hero text — brand-colored dots (indigo + amber, matching
// the site's own palette) that very slowly rotate. Pure decoration: aria-hidden, pointer-events
// none, and fully stopped (not just slowed) under prefers-reduced-motion.
const PARTICLE_COUNT = 260;
const COLORS = [0x3730a3, 0xa5b4fc, 0xf2b84b]; // --accent (light), --accent (dark), --accent-2

export default function HeroScene() {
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
    renderer.setSize(mount.clientWidth || 1, mount.clientHeight || 1);
    mount.appendChild(renderer.domElement);

    // Geometry + material are created exactly once, before the loop — never per-frame.
    const positions = new Float32Array(PARTICLE_COUNT * 3);
    const colors = new Float32Array(PARTICLE_COUNT * 3);
    const tmpColor = new THREE.Color();
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 36;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 20;
      tmpColor.set(COLORS[i % COLORS.length]);
      colors[i * 3] = tmpColor.r;
      colors[i * 3 + 1] = tmpColor.g;
      colors[i * 3 + 2] = tmpColor.b;
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    const material = new THREE.PointsMaterial({
      size: 0.16,
      vertexColors: true,
      transparent: true,
      opacity: 0.4,
      sizeAttenuation: true,
    });
    const points = new THREE.Points(geometry, material);
    scene.add(points);

    // prefers-reduced-motion is read live, not once — an OS-level change mid-session (or a
    // change in the simulator/dev tools) takes effect immediately, not just at page load.
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let noMotion = motionQuery.matches;
    const onMotionChange = (e: MediaQueryListEvent) => { noMotion = e.matches; };
    motionQuery.addEventListener("change", onMotionChange);

    // Pausing the loop while the hero is scrolled out of view (or the tab is hidden) saves
    // battery/GPU on a page that's mostly text — this canvas never needs to run unattended.
    let isVisible = true;
    const io = new IntersectionObserver(([entry]) => { isVisible = entry.isIntersecting; }, { threshold: 0 });
    io.observe(mount);
    const onVisibilityChange = () => { isVisible = isVisible && document.visibilityState === "visible"; };
    document.addEventListener("visibilitychange", onVisibilityChange);

    const resizeObserver = new ResizeObserver((entries) => {
      const { width, height } = entries[0].contentRect;
      if (width === 0 || height === 0) return;
      renderer.setSize(width, height);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    });
    resizeObserver.observe(mount);

    // Subtle mouse parallax: the camera drifts a little toward the pointer, damped (lerp)
    // rather than snapping, so it reads as a gentle tilt rather than a jarring jump. The canvas
    // itself is pointer-events: none (it must not block clicks on the hero's real content), so
    // the listener goes on window and the hero's own bounding box is used to normalize the
    // pointer position — this still feels responsive while the pointer is anywhere near the hero.
    let targetX = 0;
    let targetY = 0;
    const onPointerMove = (e: PointerEvent) => {
      if (noMotion) return;
      const rect = mount.getBoundingClientRect();
      targetX = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
      targetY = ((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 - 1;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const clock = new THREE.Clock();
    let frameId = 0;
    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const dt = clock.getDelta();
      if (!noMotion && isVisible && document.visibilityState === "visible") {
        points.rotation.y += dt * 0.04;
        points.rotation.x += dt * 0.012;
        // Damped approach toward the pointer target — 0.03 keeps it slow and calm, not snappy.
        camera.position.x += (targetX * 1.6 - camera.position.x) * 0.03;
        camera.position.y += (-targetY * 1.1 - camera.position.y) * 0.03;
        camera.lookAt(0, 0, 0);
      }
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      io.disconnect();
      motionQuery.removeEventListener("change", onMotionChange);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.removeEventListener("pointermove", onPointerMove);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) mount.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={mountRef} className="pf-hero-canvas" aria-hidden="true" />;
}
