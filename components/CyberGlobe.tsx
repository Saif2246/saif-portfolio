"use client";

import type { ReactElement } from "react";
import { useEffect, useRef } from "react";
import * as THREE from "three";

interface CyberGlobeProps {
  className?: string;
  isPaused?: boolean;
}

// Major cloud security node coordinates (latitude, longitude in degrees)
const CLOUD_NODES = [
  { name: "US-East (Virginia)", lat: 37.9268, lon: -78.0249 },
  { name: "US-West (Oregon)", lat: 45.5231, lon: -122.6765 },
  { name: "EU-Central (Frankfurt)", lat: 50.1109, lon: 8.6821 },
  { name: "EU-West (Ireland)", lat: 53.3498, lon: -6.2603 },
  { name: "AP-East (Tokyo)", lat: 35.6762, lon: 139.6503 },
  { name: "AP-Southeast (Singapore)", lat: 1.3521, lon: 103.8198 },
  { name: "SA-East (São Paulo)", lat: -23.5505, lon: -46.6333 },
  { name: "ME-Central (Dubai)", lat: 25.2048, lon: 55.2708 },
  { name: "AF-South (Cape Town)", lat: -33.9249, lon: 18.4241 },
  { name: "AP-South (Mumbai)", lat: 19.076, lon: 72.8777 },
];

// Arcs connecting nodes
const NODE_CONNECTIONS = [
  [0, 1], // US-East <-> US-West
  [0, 3], // US-East <-> EU-West
  [2, 3], // EU-Central <-> EU-West
  [2, 7], // EU-Central <-> ME-Central
  [7, 9], // ME-Central <-> AP-South
  [9, 5], // AP-South <-> AP-Southeast
  [5, 4], // AP-Southeast <-> AP-East
  [1, 4], // US-West <-> AP-East
  [0, 6], // US-East <-> SA-East
  [2, 8], // EU-Central <-> AF-South
];

// Responsive Sizing & Positioning constants
const BASE_GLOBE_RADIUS = 2.75;
const MOBILE_GLOBE_RADIUS = 2.1;
const MOBILE_SCALE = MOBILE_GLOBE_RADIUS / BASE_GLOBE_RADIUS;

function latLonToVector3(lat: number, lon: number, radius: number): THREE.Vector3 {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  const x = -(radius * Math.sin(phi) * Math.cos(theta));
  const z = radius * Math.sin(phi) * Math.sin(theta);
  const y = radius * Math.cos(phi);
  return new THREE.Vector3(x, y, z);
}

function createArcCurve(
  v1: THREE.Vector3,
  v2: THREE.Vector3,
  globeRadius: number
): THREE.CubicBezierCurve3 {
  const distance = v1.distanceTo(v2);
  const mid = new THREE.Vector3().addVectors(v1, v2).multiplyScalar(0.5);

  // Elevation depends on distance between nodes
  const altitude = globeRadius + distance * 0.38;
  mid.normalize().multiplyScalar(altitude);

  const control1 = new THREE.Vector3().addVectors(v1, mid).multiplyScalar(0.5);
  control1.normalize().multiplyScalar(globeRadius + distance * 0.28);

  const control2 = new THREE.Vector3().addVectors(v2, mid).multiplyScalar(0.5);
  control2.normalize().multiplyScalar(globeRadius + distance * 0.28);

  return new THREE.CubicBezierCurve3(v1, control1, control2, v2);
}

export default function CyberGlobe({
  className = "",
  isPaused = false,
}: CyberGlobeProps): ReactElement {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const fallbackRef = useRef<HTMLDivElement>(null);
  const isPausedRef = useRef(isPaused);
  const loopControlsRef = useRef<{
    start: () => void;
    stop: () => void;
  } | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    const fallback = fallbackRef.current;
    if (!canvas || !container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    let animationFrameId: number | null = null;
    let isDisposed = false;
    let isVisible = true;
    let lastTime = 0;

    const isMobile = window.matchMedia("(max-width: 768px)").matches;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    // Check WebGL availability
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: !isMobile,
        powerPreference: "high-performance",
      });
    } catch {
      if (fallback) {
        fallback.style.display = "flex";
      }
      canvas.style.display = "none";
      return;
    }

    if (!renderer) {
      return;
    }

    const activeRenderer = renderer;

    const scene = new THREE.Scene();

    // Sizing & Positioning: build baseline geometries at BASE_GLOBE_RADIUS
    const globeRadius = BASE_GLOBE_RADIUS;
    const camera = new THREE.PerspectiveCamera(
      45,
      canvas.clientWidth / Math.max(canvas.clientHeight, 1),
      0.1,
      100
    );
    camera.position.z = isMobile ? 8.2 : 9.2;

    const pixelRatio = Math.min(
      window.devicePixelRatio || 1,
      isMobile ? 1.25 : 1.75
    );
    activeRenderer.setPixelRatio(pixelRatio);
    activeRenderer.setSize(canvas.clientWidth, canvas.clientHeight, false);

    // Root Group for interactive rotation
    const globeRoot = new THREE.Group();
    // Offset position: center-right on desktop to allow left text prominence
    globeRoot.position.x = isMobile ? 0 : 2.5;
    globeRoot.position.y = isMobile ? -0.4 : 0.05;
    globeRoot.scale.setScalar(isMobile ? MOBILE_SCALE : 1);
    scene.add(globeRoot);

    // 1. Dark Core Sphere (blocks backside lines for clean contrast)
    const coreGeometry = new THREE.SphereGeometry(globeRadius * 0.985, 36, 36);
    const coreMaterial = new THREE.MeshBasicMaterial({
      color: 0x05080e,
      transparent: true,
      opacity: 0.94,
    });
    const coreMesh = new THREE.Mesh(coreGeometry, coreMaterial);
    globeRoot.add(coreMesh);

    // 2. Latitude & Longitude Wireframe Grid
    const gridGeometry = new THREE.SphereGeometry(globeRadius, 28, 20);
    const gridMaterial = new THREE.MeshBasicMaterial({
      color: 0x22d3ee,
      wireframe: true,
      transparent: true,
      opacity: isMobile ? 0.09 : 0.13,
    });
    const gridMesh = new THREE.Mesh(gridGeometry, gridMaterial);
    globeRoot.add(gridMesh);

    // 3. Surface Dot Matrix (Fibonacci sphere distribution for high-tech cyber globe)
    const dotCount = isMobile ? 240 : 520;
    const dotPositions: number[] = [];
    const phiAngle = Math.PI * (3 - Math.sqrt(5)); // Golden ratio

    for (let i = 0; i < dotCount; i++) {
      const y = 1 - (i / (dotCount - 1)) * 2; // y goes from 1 to -1
      const radiusAtY = Math.sqrt(1 - y * y);
      const theta = phiAngle * i;

      const x = Math.cos(theta) * radiusAtY;
      const z = Math.sin(theta) * radiusAtY;

      dotPositions.push(
        x * (globeRadius * 1.002),
        y * (globeRadius * 1.002),
        z * (globeRadius * 1.002)
      );
    }

    const dotGeometry = new THREE.BufferGeometry();
    dotGeometry.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(dotPositions, 3)
    );
    const dotMaterial = new THREE.PointsMaterial({
      color: 0x67e8f9,
      size: isMobile ? 0.045 : 0.048,
      transparent: true,
      opacity: isMobile ? 0.65 : 0.8,
      sizeAttenuation: true,
    });
    const dotPoints = new THREE.Points(dotGeometry, dotMaterial);
    globeRoot.add(dotPoints);

    // 4. Cloud Security Nodes & Ripples
    const nodePoints: THREE.Vector3[] = [];
    const nodeGroup = new THREE.Group();
    globeRoot.add(nodeGroup);

    const nodeGeometry = new THREE.SphereGeometry(0.065, 12, 12);
    const nodeMaterial = new THREE.MeshBasicMaterial({
      color: 0x22d3ee,
    });

    // Shared geometry and material for all 10 cloud security node outer rings
    const ringGeometry = new THREE.RingGeometry(0.08, 0.11, 16);
    const ringMaterial = new THREE.MeshBasicMaterial({
      color: 0x67e8f9,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.65,
    });

    CLOUD_NODES.forEach((node) => {
      const pos = latLonToVector3(node.lat, node.lon, globeRadius * 1.01);
      nodePoints.push(pos);

      const nodeMesh = new THREE.Mesh(nodeGeometry, nodeMaterial);
      nodeMesh.position.copy(pos);
      nodeGroup.add(nodeMesh);

      // Node subtle outer ring (reuses shared ringGeometry and ringMaterial)
      const nodeRingMesh = new THREE.Mesh(ringGeometry, ringMaterial);
      nodeRingMesh.position.copy(pos);
      nodeRingMesh.lookAt(new THREE.Vector3(0, 0, 0));
      nodeGroup.add(nodeRingMesh);
    });

    // 5. Animated Data Connection Arcs
    const arcsGroup = new THREE.Group();
    globeRoot.add(arcsGroup);

    interface PulseData {
      curve: THREE.CubicBezierCurve3;
      mesh: THREE.Mesh;
      progress: number;
      speed: number;
    }

    const pulses: PulseData[] = [];
    const pulseGeometry = new THREE.SphereGeometry(0.042, 8, 8);
    const pulseMaterial = new THREE.MeshBasicMaterial({
      color: 0xcffafe,
      transparent: true,
      opacity: 0.92,
    });

    NODE_CONNECTIONS.forEach(([startIdx, endIdx], index) => {
      const v1 = nodePoints[startIdx];
      const v2 = nodePoints[endIdx];
      if (!v1 || !v2) return;

      const curve = createArcCurve(v1, v2, globeRadius);
      const curvePoints = curve.getPoints(36);
      const arcGeom = new THREE.BufferGeometry().setFromPoints(curvePoints);
      const arcMat = new THREE.LineBasicMaterial({
        color: 0x22d3ee,
        transparent: true,
        opacity: 0.28,
      });
      const arcLine = new THREE.Line(arcGeom, arcMat);
      arcsGroup.add(arcLine);

      // Traveling data packet pulse
      const pulseMesh = new THREE.Mesh(pulseGeometry, pulseMaterial);
      pulseMesh.position.copy(curve.getPoint(0));
      arcsGroup.add(pulseMesh);

      pulses.push({
        curve,
        mesh: pulseMesh,
        progress: (index * 0.18) % 1,
        speed: 0.003 + (index % 3) * 0.0015,
      });
    });

    // 6. Orbital Rings (Cyber Telemetry Orbit)
    const orbitGroup = new THREE.Group();
    globeRoot.add(orbitGroup);

    const orbitGeometry1 = new THREE.TorusGeometry(
      globeRadius * 1.34,
      0.008,
      6,
      100
    );
    const orbitMaterial1 = new THREE.MeshBasicMaterial({
      color: 0x22d3ee,
      transparent: true,
      opacity: 0.26,
    });
    const orbitMesh1 = new THREE.Mesh(orbitGeometry1, orbitMaterial1);
    orbitMesh1.rotation.x = Math.PI * 0.35;
    orbitMesh1.rotation.y = Math.PI * 0.12;
    orbitGroup.add(orbitMesh1);

    const orbitGeometry2 = new THREE.TorusGeometry(
      globeRadius * 1.5,
      0.005,
      6,
      80
    );
    const orbitMaterial2 = new THREE.MeshBasicMaterial({
      color: 0x67e8f9,
      transparent: true,
      opacity: 0.12,
    });
    const orbitMesh2 = new THREE.Mesh(orbitGeometry2, orbitMaterial2);
    orbitMesh2.rotation.x = -Math.PI * 0.25;
    orbitMesh2.rotation.y = Math.PI * 0.4;
    orbitGroup.add(orbitMesh2);

    // 7. Ambient Cyber Space Dust Particles
    const dustCount = isMobile ? 35 : 75;
    const dustPositions: number[] = [];
    for (let i = 0; i < dustCount; i++) {
      const radius = globeRadius * (1.3 + Math.random() * 0.9);
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);
      dustPositions.push(
        radius * Math.sin(phi) * Math.cos(theta),
        radius * Math.sin(phi) * Math.sin(theta),
        radius * Math.cos(phi)
      );
    }
    const dustGeometry = new THREE.BufferGeometry();
    dustGeometry.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(dustPositions, 3)
    );
    const dustMaterial = new THREE.PointsMaterial({
      color: 0x22d3ee,
      size: 0.025,
      transparent: true,
      opacity: 0.35,
    });
    const dustPoints = new THREE.Points(dustGeometry, dustMaterial);
    scene.add(dustPoints);

    // Mouse & Touch Parallax State
    let targetRotationX = 0.2;
    let targetRotationY = -0.5;
    let currentRotationX = 0.2;
    let currentRotationY = -0.5;
    let isDragging = false;
    let prevPointerX = 0;
    let prevPointerY = 0;

    // Animation Loop
    const animate = (timestamp: number) => {
      animationFrameId = null;
      if (
        isDisposed ||
        !renderer ||
        !isVisible ||
        document.hidden ||
        isPausedRef.current
      ) {
        return;
      }

      const delta = lastTime ? Math.min(timestamp - lastTime, 100) : 16.67;
      lastTime = timestamp;

      // Smooth camera / rotation damping
      currentRotationX += (targetRotationX - currentRotationX) * 0.045;
      currentRotationY += (targetRotationY - currentRotationY) * 0.045;

      globeRoot.rotation.x = currentRotationX;
      globeRoot.rotation.y = currentRotationY;

      // Continuous subtle ambient rotation if motion is enabled and not paused
      if (!prefersReducedMotion && !isDragging && !isPausedRef.current) {
        targetRotationY += 0.00075 * (delta / 16.67);
        orbitMesh1.rotation.z += 0.0012 * (delta / 16.67);
        orbitMesh2.rotation.z -= 0.0008 * (delta / 16.67);
        dustPoints.rotation.y += 0.0003 * (delta / 16.67);

        // Advance packet pulses along arcs with smooth scale easing
        pulses.forEach((pulse) => {
          pulse.progress = (pulse.progress + pulse.speed * (delta / 16.67)) % 1;
          const pos = pulse.curve.getPoint(pulse.progress);
          pulse.mesh.position.copy(pos);
          const pulseScale = 0.55 + 0.45 * Math.sin(pulse.progress * Math.PI);
          pulse.mesh.scale.setScalar(pulseScale);
        });

        // Subtle telemetry pulse on node rings (0.45 - 0.70 opacity)
        ringMaterial.opacity = 0.48 + 0.22 * Math.sin(timestamp * 0.0022);
      }

      activeRenderer.render(scene, camera);

      if (!prefersReducedMotion || isDragging) {
        if (!isPausedRef.current) {
          animationFrameId = requestAnimationFrame(animate);
        }
      }
    };

    const startLoop = () => {
      if (
        isDisposed ||
        !renderer ||
        !isVisible ||
        document.hidden ||
        isPausedRef.current
      ) {
        return;
      }
      if (!animationFrameId) {
        lastTime = performance.now();
        animationFrameId = requestAnimationFrame(animate);
      }
    };
    const stopLoop = () => {
      isDragging = false;

      if (animationFrameId !== null) {
        cancelAnimationFrame(animationFrameId);
        animationFrameId = null;
      }
    };

    loopControlsRef.current = {
      start: startLoop,
      stop: stopLoop,
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (isPausedRef.current) return;
      // Constrain dragging strictly to direct interaction with canvas
      if (e.target !== canvas) return;
      // Only drag if primary pointer button (left click) or touch/pen
      if (e.button !== 0 && e.pointerType === "mouse") return;

      // Prevent dragging if user currently has an active text selection
      const selection =
        typeof window !== "undefined" ? window.getSelection() : null;
      if (selection && selection.toString().length > 0) return;

      // Prevent native browser text selection gesture from initiating during canvas drag
      e.preventDefault();
      if (selection && selection.rangeCount > 0) {
        selection.removeAllRanges();
      }

      // Temporarily suppress text selection while actively dragging the globe
      document.body.style.userSelect = "none";

      isDragging = true;
      prevPointerX = e.clientX;
      prevPointerY = e.clientY;

      try {
        canvas.setPointerCapture(e.pointerId);
      } catch {
        // Fallback for environments where setPointerCapture might fail
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (isPausedRef.current) return;
      if (isDragging) {
        // Suppress any accidental selection ranges while actively dragging across text
        const selection =
          typeof window !== "undefined" ? window.getSelection() : null;
        if (selection && selection.rangeCount > 0) {
          selection.removeAllRanges();
        }

        const deltaX = e.clientX - prevPointerX;
        const deltaY = e.clientY - prevPointerY;
        prevPointerX = e.clientX;
        prevPointerY = e.clientY;

        targetRotationY += deltaX * 0.005;
        targetRotationX += deltaY * 0.005;
        targetRotationX = Math.max(-0.85, Math.min(0.85, targetRotationX));

        if (!animationFrameId) {
          startLoop();
        }
      } else if (e.pointerType === "mouse" && e.buttons === 0) {
        // Desktop gentle mouse parallax only when cursor moves freely without clicking/selecting
        const normX = (e.clientX / window.innerWidth - 0.5) * 2;
        const normY = (e.clientY / window.innerHeight - 0.5) * 2;
        targetRotationY = -0.5 + normX * 0.35;
        targetRotationX = 0.2 + normY * 0.22;
      }
    };

    const handlePointerUp = (e: PointerEvent) => {
      if (isDragging) {
        isDragging = false;
        document.body.style.userSelect = "";
        try {
          if (canvas.hasPointerCapture(e.pointerId)) {
            canvas.releasePointerCapture(e.pointerId);
          }
        } catch {
          // Fallback if releasePointerCapture fails
        }
      }
    };

    const handleResize = () => {
      if (!renderer || !canvas) return;
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      camera.aspect = width / Math.max(height, 1);
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);

      // Re-evaluate responsive breakpoint for orientation & window resize
      const isMobileNow = window.matchMedia("(max-width: 768px)").matches;
      globeRoot.scale.setScalar(isMobileNow ? MOBILE_SCALE : 1);
      globeRoot.position.x = isMobileNow ? 0 : 2.5;
      globeRoot.position.y = isMobileNow ? -0.4 : 0.05;
      camera.position.z = isMobileNow ? 8.2 : 9.2;

      const currentPixelRatio = Math.min(
        window.devicePixelRatio || 1,
        isMobileNow ? 1.25 : 1.75
      );
      activeRenderer.setPixelRatio(currentPixelRatio);

      if (isPausedRef.current || !animationFrameId) {
        activeRenderer.render(scene, camera);
      }
    };

    canvas.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerup", handlePointerUp);
    window.addEventListener("pointercancel", handlePointerUp);
    window.addEventListener("resize", handleResize);
    window.addEventListener("orientationchange", handleResize);

    // IntersectionObserver to pause rendering when offscreen
    let visibilityObserver: IntersectionObserver | undefined;
    if ("IntersectionObserver" in window) {
      visibilityObserver = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          isVisible = entry?.isIntersecting ?? true;
          if (isVisible) {
            if (!isPausedRef.current) {
              startLoop();
            }
          } else {
            stopLoop();
          }
        },
        { threshold: 0.05 }
      );
      visibilityObserver.observe(container);
    }

    const handleVisibilityChange = () => {
      if (document.hidden) {
        stopLoop();
      } else if (isVisible && !isPausedRef.current) {
        startLoop();
      }
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);

    // Initial render
    activeRenderer.render(scene, camera);

    // Start loop if not paused
    if (!isPausedRef.current) {
      startLoop();
    }

    // Cleanup & GPU Resource Disposal
    return () => {
      isDisposed = true;
      loopControlsRef.current = null;
      document.body.style.userSelect = "";
      canvas.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("pointercancel", handlePointerUp);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("orientationchange", handleResize);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      visibilityObserver?.disconnect();
      stopLoop();

      // Dispose Three.js objects
      coreGeometry.dispose();
      coreMaterial.dispose();
      gridGeometry.dispose();
      gridMaterial.dispose();
      dotGeometry.dispose();
      dotMaterial.dispose();
      nodeGeometry.dispose();
      nodeMaterial.dispose();
      ringGeometry.dispose();
      ringMaterial.dispose();
      pulseGeometry.dispose();
      pulseMaterial.dispose();
      orbitGeometry1.dispose();
      orbitMaterial1.dispose();
      orbitGeometry2.dispose();
      orbitMaterial2.dispose();
      dustGeometry.dispose();
      dustMaterial.dispose();

      // Dispose curves and line geometries
      arcsGroup.children.forEach((child) => {
        if (child instanceof THREE.Line) {
          child.geometry.dispose();
          if (Array.isArray(child.material)) {
            child.material.forEach((m) => m.dispose());
          } else {
            child.material.dispose();
          }
        }
      });

      activeRenderer.dispose();
      renderer = null;
    };
  }, []);

  useEffect(() => {
    isPausedRef.current = isPaused;
    if (isPaused) {
      loopControlsRef.current?.stop();
    } else {
      loopControlsRef.current?.start();
    }
  }, [isPaused]);

  const containerClassName = className
    ? `relative h-full w-full pointer-events-none ${className}`
    : "relative h-full w-full pointer-events-none";

  return (
    <div
      ref={containerRef}
      className={containerClassName}
      aria-hidden="true"
    >
      <div
        ref={fallbackRef}
        style={{ display: "none" }}
        className="absolute inset-0 items-center justify-center p-8 text-center font-mono text-xs text-(--text-muted)"
      >
        <div className="rounded-xl border border-(--border) bg-(--surface) p-6">
          <span className="text-(--accent)">[CYBER INFRASTRUCTURE MAP]</span>
          <p className="mt-2 text-(--text-secondary)">
            WebGL acceleration is not active in this browser session.
          </p>
        </div>
      </div>

      <canvas
        ref={canvasRef}
        className="pointer-events-auto h-full w-full cursor-grab active:cursor-grabbing touch-pan-y select-none"
      />
    </div>
  );
}
