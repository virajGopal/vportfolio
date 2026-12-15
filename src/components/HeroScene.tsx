import { useEffect, useRef } from "react";
import * as THREE from "three";

export function HeroScene() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const width = container.clientWidth || 500;
    const height = container.clientHeight || 500;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 0, 6.2);

    // Lighting — crisp white key + electric-blue rim + deep cobalt fill
    const ambient = new THREE.AmbientLight(0xf4f7fb, 0.35);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xf4f7fb, 2.3);
    keyLight.position.set(4, 5, 4);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0x60a5fa, 5.2, 16);
    rimLight.position.set(-3.5, -2, 3);
    scene.add(rimLight);

    const topAccentLight = new THREE.PointLight(0x3b82f6, 3.8, 14);
    topAccentLight.position.set(2.5, 3.5, -2);
    scene.add(topAccentLight);

    // Main sculptural group
    const sculpture = new THREE.Group();
    scene.add(sculpture);

    // 1. Inner metallic faceted core
    const coreGeo = new THREE.IcosahedronGeometry(1.12, 1);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x0c1322,
      metalness: 0.88,
      roughness: 0.2,
      flatShading: true,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    sculpture.add(coreMesh);

    // 2. Outer geodesic wireframe shell
    const shellGeo = new THREE.IcosahedronGeometry(1.42, 1);
    const shellEdges = new THREE.EdgesGeometry(shellGeo);
    const shellMat = new THREE.LineBasicMaterial({
      color: 0x93c5fd,
      transparent: true,
      opacity: 0.36,
    });
    const shellWire = new THREE.LineSegments(shellEdges, shellMat);
    sculpture.add(shellWire);

    // 3. Precision orbital rings
    const ringGeo1 = new THREE.TorusGeometry(1.95, 0.008, 12, 120);
    const ringMat1 = new THREE.MeshBasicMaterial({
      color: 0xf4f7fb,
      transparent: true,
      opacity: 0.22,
    });
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.rotation.x = Math.PI * 0.38;
    ring1.rotation.y = Math.PI * 0.14;
    sculpture.add(ring1);

    const ringGeo2 = new THREE.TorusGeometry(2.32, 0.006, 12, 120);
    const ringMat2 = new THREE.MeshBasicMaterial({
      color: 0x3b82f6,
      transparent: true,
      opacity: 0.38,
    });
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.rotation.x = -Math.PI * 0.28;
    ring2.rotation.y = -Math.PI * 0.22;
    sculpture.add(ring2);

    // 4. Orbital node markers on ring1
    const nodeGeo = new THREE.SphereGeometry(0.045, 16, 16);
    const nodeMat = new THREE.MeshBasicMaterial({ color: 0x93c5fd });
    const nodeMesh = new THREE.Mesh(nodeGeo, nodeMat);
    nodeMesh.position.set(1.95, 0, 0);
    ring1.add(nodeMesh);

    // 5. Subtle spatial dust particles
    const particleCount = 90;
    const particlePositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const r = 2.4 + Math.random() * 2.2;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      particlePositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      particlePositions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      particlePositions[i * 3 + 2] = r * Math.cos(phi);
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(particlePositions, 3)
    );
    const particleMat = new THREE.PointsMaterial({
      color: 0xb8d0de,
      size: 0.024,
      transparent: true,
      opacity: 0.48,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Pointer tracking with smooth damping (desktop mouse, tablet, touch)
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0, boost: 0, targetBoost: 0 };

    const updatePointerFromClient = (clientX: number, clientY: number) => {
      const rect = container.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const nx = ((clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -(((clientY - rect.top) / rect.height) * 2 - 1);
      pointer.targetX = THREE.MathUtils.clamp(nx, -1, 1);
      pointer.targetY = THREE.MathUtils.clamp(ny, -1, 1);
    };

    const onPointerMove = (e: PointerEvent) => {
      updatePointerFromClient(e.clientX, e.clientY);
    };

    const onPointerEnter = (e: PointerEvent) => {
      updatePointerFromClient(e.clientX, e.clientY);
      pointer.targetBoost = 0.08;
    };

    const onPointerLeave = () => {
      pointer.targetX = 0;
      pointer.targetY = 0;
      pointer.targetBoost = 0;
    };

    const onPointerDown = (e: PointerEvent) => {
      updatePointerFromClient(e.clientX, e.clientY);
      pointer.targetBoost = 0.16;
    };

    const onPointerUp = () => {
      pointer.targetBoost = 0;
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    container.addEventListener("pointerenter", onPointerEnter, { passive: true });
    container.addEventListener("pointerleave", onPointerLeave, { passive: true });
    container.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });

    // Resize observer + window resize for reliable desktop/mobile sizing
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 1;
      const h = container.clientHeight || 1;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(w, h);
    };
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);
    window.addEventListener("resize", handleResize, { passive: true });

    // Render loop using high-resolution performance.now()
    let prevTime = performance.now();
    let elapsed = 0;

    let rafId = 0;
    const renderFrame = (now: number) => {
      const delta = document.hidden ? 0 : Math.min((now - prevTime) / 1000, 0.05);
      prevTime = now;
      elapsed += delta;

      if (!prefersReducedMotion) {
        const damp = 1 - Math.exp(-6.5 * delta);
        pointer.x += (pointer.targetX - pointer.x) * damp;
        pointer.y += (pointer.targetY - pointer.y) * damp;
        pointer.boost += (pointer.targetBoost - pointer.boost) * damp;

        coreMesh.rotation.y += delta * 0.22;
        coreMesh.rotation.x += delta * 0.1;

        shellWire.rotation.y -= delta * 0.14;
        shellWire.rotation.z += delta * 0.08;

        ring1.rotation.z += delta * 0.18;
        ring2.rotation.z -= delta * 0.12;

        particles.rotation.y += delta * 0.04;
        particles.rotation.x = pointer.y * 0.12;

        sculpture.rotation.y = pointer.x * 0.48;
        sculpture.rotation.x = -pointer.y * 0.36;
        sculpture.position.x = pointer.x * 0.16;
        sculpture.position.y = Math.sin(elapsed * 0.9) * 0.08 + pointer.y * 0.12;
        const scale = 1 + pointer.boost * 0.35;
        sculpture.scale.setScalar(scale);
      }

      renderer.render(scene, camera);
      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    renderFrame(performance.now());

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("pointerenter", onPointerEnter);
      container.removeEventListener("pointerleave", onPointerLeave);
      container.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);

      coreGeo.dispose();
      coreMat.dispose();
      shellGeo.dispose();
      shellEdges.dispose();
      shellMat.dispose();
      ringGeo1.dispose();
      ringMat1.dispose();
      ringGeo2.dispose();
      ringMat2.dispose();
      nodeGeo.dispose();
      nodeMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[360px] sm:h-[440px] lg:h-[540px] select-none touch-pan-y cursor-grab active:cursor-grabbing"
      aria-hidden="true"
    >
      {/* Focused electric-blue radial light pool behind the 3D sculpture */}
      <div
        className="pointer-events-none absolute inset-0 rounded-full opacity-60 blur-3xl"
        style={{
          background:
            "radial-gradient(circle at 50% 60%, rgba(37, 99, 235, 0.34), rgba(59, 130, 246, 0.1) 45%, transparent 70%)",
        }}
      />
    </div>
  );
}
