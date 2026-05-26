"use client";

import { useRef, useEffect } from "react";
import * as THREE from "three";

export default function ConcreteStaircase() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    // ── Renderer ──────────────────────────────────────────────────────
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    mount.appendChild(renderer.domElement);

    // ── Scene + Camera ────────────────────────────────────────────────
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      38,
      mount.clientWidth / mount.clientHeight,
      0.1,
      100
    );
    camera.position.set(0, 0.5, 5.5);

    // ── Timer — THREE.Timer replaces the deprecated THREE.Clock ───────
    const timer = new THREE.Timer();

    // ── Lights ────────────────────────────────────────────────────────
    scene.add(new THREE.AmbientLight(0xffffff, 0.45));

    const key = new THREE.DirectionalLight(0xfff8f0, 2.4);
    key.position.set(4, 8, 4);
    scene.add(key);

    const fill = new THREE.DirectionalLight(0x4466aa, 0.5);
    fill.position.set(-3, 2, -2);
    scene.add(fill);

    const rim = new THREE.DirectionalLight(0xe8252a, 0.25);
    rim.position.set(2, -1, 3);
    scene.add(rim);

    // ── Materials ─────────────────────────────────────────────────────
    const matTread = new THREE.MeshStandardMaterial({
      color: 0xb2b4b7,
      roughness: 0.93,
      metalness: 0.04,
    });
    const matRiser = new THREE.MeshStandardMaterial({
      color: 0x8c8e91,
      roughness: 0.88,
      metalness: 0.08,
    });
    const matRed = new THREE.MeshStandardMaterial({
      color: 0xe8252a,
      roughness: 0.58,
      metalness: 0.28,
      emissive: new THREE.Color(0xe8252a),
      emissiveIntensity: 0.06,
    });
    const matRebar = new THREE.MeshStandardMaterial({
      color: 0x6a6d72,
      roughness: 0.65,
      metalness: 0.65,
    });
    const matEdge = new THREE.LineBasicMaterial({
      color: 0x555860,
      transparent: true,
      opacity: 0.5,
    });

    // ── Group (handles base orientation) ──────────────────────────────
    const group = new THREE.Group();
    group.rotation.set(-0.08, 0.4, 0.05);
    group.scale.setScalar(0.72);
    group.position.set(0, 0.3, 0);
    scene.add(group);

    // ── Staircase geometry ────────────────────────────────────────────
    // 6 stacked slabs ascending left → right. Each slab is narrower and
    // higher than the one below. Risers fill the vertical notch between
    // the left face of step i+1 and the ground below.
    const N     = 6;
    const SH    = 0.44;  // slab thickness
    const RISE  = 0.52;  // vertical rise per step
    const DEPTH = 2.4;   // z depth
    const XI    = 0.44;  // x-center increment per step
    const WD    = 0.50;  // width decrement per step
    const W0    = 2.90;  // bottom step width
    const X0    = -1.10; // bottom step center x
    const Y0    = -1.55; // bottom step center y

    for (let i = 0; i < N; i++) {
      const w = W0 - i * WD;
      const x = X0 + i * XI;
      const y = Y0 + i * RISE;

      // Tread slab
      const treadGeo = new THREE.BoxGeometry(w, SH, DEPTH);
      const tread = new THREE.Mesh(treadGeo, matTread);
      tread.position.set(x, y, 0);
      group.add(tread);

      // Edge lines for a crisp concrete silhouette
      const edgeLines = new THREE.LineSegments(
        new THREE.EdgesGeometry(treadGeo, 30),
        matEdge
      );
      edgeLines.position.set(x, y, 0);
      group.add(edgeLines);

      // Riser (vertical face between step i-1 and step i)
      if (i > 0) {
        const rx  = X0 + (i - 0.5) * XI;
        const ry  = Y0 + (i - 0.5) * RISE;
        const rGeo = new THREE.BoxGeometry(XI, RISE, DEPTH);
        const riser = new THREE.Mesh(rGeo, matRiser);
        riser.position.set(rx, ry, 0);
        group.add(riser);
      }
    }

    // Red accent strip flush with the top step surface
    const topW = W0 - (N - 1) * WD;
    const topX = X0 + (N - 1) * XI;
    const topY = Y0 + (N - 1) * RISE + SH / 2 + 0.014;
    const railGeo = new THREE.BoxGeometry(topW + 0.06, 0.028, DEPTH + 0.06);
    const rail = new THREE.Mesh(railGeo, matRed);
    rail.position.set(topX, topY, 0);
    group.add(rail);

    // Rebar pins rising from the top step (decorative)
    const rebarGeo = new THREE.CylinderGeometry(0.024, 0.024, 0.55, 8);
    const rebarOffsets = [-0.72, 0, 0.72];
    for (const dz of rebarOffsets) {
      const rebar = new THREE.Mesh(rebarGeo, matRebar);
      rebar.position.set(topX, topY + 0.289, dz);
      group.add(rebar);
    }

    // Thin base foundation slab under the whole staircase
    const baseW   = W0 + 0.4;
    const baseX   = X0 - 0.2;
    const baseY   = Y0 - SH / 2 - 0.08;
    const baseGeo = new THREE.BoxGeometry(baseW, 0.16, DEPTH + 0.2);
    const base    = new THREE.Mesh(baseGeo, matRiser);
    base.position.set(baseX, baseY, 0);
    group.add(base);

    // ── Interaction state ─────────────────────────────────────────────
    let targetX = 0, targetY = 0;
    let currentX = 0, currentY = 0;
    let velX = 0, velY = 0;
    let dragging = false;
    let lastPX = 0, lastPY = 0;

    const BASE_RX = -0.08;
    const BASE_RY = 0.4;
    const MAX_X   = 0.38;
    const MAX_Y   = 0.72;
    const clamp   = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));

    // Mouse hover → subtle parallax follow
    // Mouse drag  → free-rotate with inertia
    const onMouseMove = (e: MouseEvent) => {
      if (dragging) {
        const dx = e.clientX - lastPX;
        const dy = e.clientY - lastPY;
        targetY = clamp(targetY + dx * 0.005, -MAX_Y, MAX_Y);
        targetX = clamp(targetX + dy * 0.005, -MAX_X, MAX_X);
        velY = dx * 0.003;
        velX = dy * 0.003;
        lastPX = e.clientX;
        lastPY = e.clientY;
      } else {
        const rect = mount.getBoundingClientRect();
        const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
        targetX = ny * 0.10;
        targetY = -nx * 0.13;
      }
    };

    const onMouseDown = (e: MouseEvent) => {
      dragging = true;
      lastPX = e.clientX;
      lastPY = e.clientY;
      velX = velY = 0;
    };
    const onMouseUp = () => { dragging = false; };

    // Touch drag
    const onTouchStart = (e: TouchEvent) => {
      e.preventDefault();
      dragging = true;
      lastPX = e.touches[0].clientX;
      lastPY = e.touches[0].clientY;
      velX = velY = 0;
    };
    const onTouchMove = (e: TouchEvent) => {
      e.preventDefault();
      if (!dragging || !e.touches[0]) return;
      const dx = e.touches[0].clientX - lastPX;
      const dy = e.touches[0].clientY - lastPY;
      targetY = clamp(targetY + dx * 0.006, -MAX_Y, MAX_Y);
      targetX = clamp(targetX + dy * 0.006, -MAX_X, MAX_X);
      velY = dx * 0.004;
      velX = dy * 0.004;
      lastPX = e.touches[0].clientX;
      lastPY = e.touches[0].clientY;
    };
    const onTouchEnd = () => { dragging = false; };

    mount.addEventListener("mousemove", onMouseMove);
    mount.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mouseup", onMouseUp);
    mount.addEventListener("touchstart", onTouchStart, { passive: false });
    mount.addEventListener("touchmove", onTouchMove, { passive: false });
    mount.addEventListener("touchend", onTouchEnd);

    // ── Pause when scrolled off-screen ────────────────────────────────
    let visible = true;
    const io = new IntersectionObserver(
      ([entry]) => { visible = entry.isIntersecting; },
      { threshold: 0.01 }
    );
    io.observe(mount);

    // ── Resize ───────────────────────────────────────────────────────
    const ro = new ResizeObserver(() => {
      if (!mount) return;
      camera.aspect = mount.clientWidth / mount.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(mount.clientWidth, mount.clientHeight);
    });
    ro.observe(mount);

    // ── Render loop ───────────────────────────────────────────────────
    let raf: number;

    const animate = (ts: number) => {
      raf = requestAnimationFrame(animate);
      if (!visible) return;

      timer.update(ts);
      const t = timer.getElapsed();

      if (!dragging) {
        // Apply inertia then decay
        velX *= 0.90;
        velY *= 0.90;
        targetX = clamp(targetX + velX, -MAX_X, MAX_X);
        targetY = clamp(targetY + velY, -MAX_Y, MAX_Y);
        // Breathe back toward centre + slow ambient sway
        const breathX = Math.sin(t * 0.22) * 0.028;
        const breathY = Math.sin(t * 0.17 + 1.0) * 0.038;
        currentX += (targetX + breathX - currentX) * 0.05;
        currentY += (targetY + breathY - currentY) * 0.05;
      } else {
        currentX += (targetX - currentX) * 0.15;
        currentY += (targetY - currentY) * 0.15;
      }

      group.rotation.x = BASE_RX + currentX;
      group.rotation.y = BASE_RY + currentY;
      renderer.render(scene, camera);
    };

    raf = requestAnimationFrame(animate);

    // ── Cleanup ───────────────────────────────────────────────────────
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      mount.removeEventListener("mousemove", onMouseMove);
      mount.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
      mount.removeEventListener("touchstart", onTouchStart);
      mount.removeEventListener("touchmove", onTouchMove);
      mount.removeEventListener("touchend", onTouchEnd);
      renderer.dispose();
      if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement);
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="absolute inset-0 cursor-grab active:cursor-grabbing"
    />
  );
}
