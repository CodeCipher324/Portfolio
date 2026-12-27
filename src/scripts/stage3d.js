import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const LAYER_TOKENS = [
  'API_KEY',
  '/api/admin',
  'eval(',
  'requirements',
  '.env',
  'report.json'
];

function createDotTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.35, 'rgba(255,255,255,0.7)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createLabelTexture(text, isAmber) {
  const c = document.createElement('canvas');
  c.width = 400;
  c.height = 88;
  const ctx = c.getContext('2d');
  ctx.font = '600 26px "IBM Plex Mono", monospace';
  const textW = ctx.measureText(text).width;
  const boxW = Math.min(c.width - 16, Math.max(150, textW + 48));
  const boxX = (c.width - boxW) / 2;
  const r = 20;

  ctx.fillStyle = 'rgba(17, 14, 41, 0.88)';
  ctx.strokeStyle = isAmber ? 'rgba(255, 181, 71, 0.85)' : 'rgba(71, 215, 255, 0.78)';
  ctx.lineWidth = 3;

  ctx.beginPath();
  ctx.roundRect(boxX, 8, boxW, c.height - 16, r);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = isAmber ? '#ffb547' : '#8ef0ff';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, c.width / 2, c.height / 2 + 1);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeStageEngine(canvas) {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance'
    });
  } catch {
    return null;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.18;

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x0d0a21, 0.058);

  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 60);
  camera.position.set(0, 0, 5.6);

  // Studio Lighting
  const ambient = new THREE.AmbientLight(0x8a7be0, 0.85);
  scene.add(ambient);

  const keyDir = new THREE.DirectionalLight(0xf3f1ff, 1.9);
  keyDir.position.set(-3, 4, 5);
  scene.add(keyDir);

  const amberLight = new THREE.PointLight(0xffb547, 22, 18, 1.4);
  amberLight.position.set(2.4, 1.8, 3.0);
  scene.add(amberLight);

  const cyanLight = new THREE.PointLight(0x47d7ff, 16, 18, 1.4);
  cyanLight.position.set(-2.6, -1.6, 2.8);
  scene.add(cyanLight);

  const violetLight = new THREE.PointLight(0x9b87ff, 12, 16, 1.4);
  violetLight.position.set(0, 3.2, -2.5);
  scene.add(violetLight);

  // 3D Centerpiece Group
  const root = new THREE.Group();
  scene.add(root);

  const coreGroup = new THREE.Group();
  root.add(coreGroup);

  // Inner radiant singularity
  const innerGeo = new THREE.OctahedronGeometry(0.46, 0);
  const innerMat = new THREE.MeshStandardMaterial({
    color: 0xffc66d,
    emissive: 0xff9f2e,
    emissiveIntensity: 1.9,
    roughness: 0.2,
    metalness: 0.3
  });
  const innerMesh = new THREE.Mesh(innerGeo, innerMat);
  coreGroup.add(innerMesh);

  const innerCageGeo = new THREE.OctahedronGeometry(0.62, 1);
  const innerCage = new THREE.LineSegments(
    new THREE.EdgesGeometry(innerCageGeo),
    new THREE.LineBasicMaterial({ color: 0x47d7ff, transparent: true, opacity: 0.6 })
  );
  coreGroup.add(innerCage);

  // Faceted obsidian glass shell
  const shellGeo = new THREE.IcosahedronGeometry(0.92, 1);
  const shellMat = new THREE.MeshPhysicalMaterial({
    color: 0x1d174a,
    metalness: 0.32,
    roughness: 0.14,
    clearcoat: 1.0,
    clearcoatRoughness: 0.08,
    iridescence: 0.72,
    iridescenceIOR: 1.42,
    flatShading: true,
    transparent: true,
    opacity: 0.9
  });
  const shellMesh = new THREE.Mesh(shellGeo, shellMat);
  coreGroup.add(shellMesh);

  const shellEdges = new THREE.LineSegments(
    new THREE.EdgesGeometry(shellGeo),
    new THREE.LineBasicMaterial({ color: 0x9b87ff, transparent: true, opacity: 0.48 })
  );
  coreGroup.add(shellEdges);

  // Sweeping scanner ring
  const scannerGeo = new THREE.RingGeometry(1.24, 1.31, 64);
  const scannerMat = new THREE.MeshBasicMaterial({
    color: 0xffb547,
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 0.42
  });
  const scannerRing = new THREE.Mesh(scannerGeo, scannerMat);
  scannerRing.rotation.x = Math.PI / 2;
  coreGroup.add(scannerRing);

  // 6 Explodable CodeGhost Audit Layers
  const layers = [];
  const baseGyroAngles = [
    [0.52, 0.25, 0.0],
    [-0.48, 0.85, 0.35],
    [0.92, -0.45, -0.4],
    [-0.85, -0.6, 0.22],
    [0.2, 1.1, -0.65],
    [-0.25, -1.05, 0.72]
  ];

  LAYER_TOKENS.forEach((token, idx) => {
    const isAmber = idx % 2 === 0;
    const accentHex = isAmber ? 0xffb547 : 0x47d7ff;
    const g = new THREE.Group();

    const radius = 1.2 + (idx % 3) * 0.16;
    const tube = 0.018;
    const ringGeo = new THREE.TorusGeometry(radius, tube, 10, 64);
    const ringMat = new THREE.MeshStandardMaterial({
      color: 0x352e75,
      emissive: accentHex,
      emissiveIntensity: 0.38,
      metalness: 0.65,
      roughness: 0.28,
      transparent: true,
      opacity: 0.85
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.rotation.x = Math.PI / 2;
    g.add(ringMesh);

    // Subtle outer tick arc
    const arcGeo = new THREE.TorusGeometry(radius + 0.07, 0.008, 6, 36, Math.PI * 0.7);
    const arcMat = new THREE.MeshBasicMaterial({
      color: accentHex,
      transparent: true,
      opacity: 0.55
    });
    const arcMesh = new THREE.Mesh(arcGeo, arcMat);
    arcMesh.rotation.x = Math.PI / 2;
    arcMesh.rotation.z = idx * 1.05;
    g.add(arcMesh);

    // Sensor beacon sphere
    const nodeAngle = idx * 1.15;
    const nodeMesh = new THREE.Mesh(
      new THREE.SphereGeometry(0.055, 14, 14),
      new THREE.MeshBasicMaterial({ color: accentHex })
    );
    nodeMesh.position.set(Math.cos(nodeAngle) * radius, 0, Math.sin(nodeAngle) * radius);
    g.add(nodeMesh);

    // Floating 3D code-token badge
    const sprite = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: createLabelTexture(token, isAmber),
        transparent: true,
        opacity: 0.76,
        depthWrite: false
      })
    );
    sprite.scale.set(0.86, 0.19, 1);
    const labelAngle = nodeAngle + Math.PI * 0.45;
    sprite.position.set(Math.cos(labelAngle) * (radius + 0.12), 0.04, Math.sin(labelAngle) * (radius + 0.12));
    g.add(sprite);

    root.add(g);
    layers.push({
      group: g,
      ringMat,
      arcMat,
      sprite,
      baseRot: baseGyroAngles[idx],
      speed: (idx % 2 === 0 ? 1 : -1) * (0.16 + idx * 0.03)
    });
  });

  // Volumetric starfield / code dust
  const particleCount = 420;
  const positions = new Float32Array(particleCount * 3);
  const colors = new Float32Array(particleCount * 3);
  const cLavender = new THREE.Color(0x9b87ff);
  const cCyan = new THREE.Color(0x47d7ff);
  const cAmber = new THREE.Color(0xffb547);

  for (let i = 0; i < particleCount; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 18;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 13;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 11 - 2.5;
    const pick = i % 9 === 0 ? cAmber : i % 3 === 0 ? cCyan : cLavender;
    colors[i * 3] = pick.r;
    colors[i * 3 + 1] = pick.g;
    colors[i * 3 + 2] = pick.b;
  }

  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  pGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

  const pMat = new THREE.PointsMaterial({
    size: 0.09,
    map: createDotTexture(),
    vertexColors: true,
    transparent: true,
    opacity: 0.65,
    depthWrite: false,
    blending: THREE.AdditiveBlending
  });
  const particles = new THREE.Points(pGeo, pMat);
  scene.add(particles);

  // Choreographed state animated by GSAP ScrollTrigger
  const state = {
    posX: 1.55,
    posY: 0.05,
    posZ: 0.1,
    scale: 1.0,
    explode: 0.0,
    tiltX: 0.16,
    tiltY: 0.0,
    camZ: 5.5,
    amberInt: 22,
    cyanInt: 16,
    dim: 1.0,
    activeLayer: -1
  };

  // Pointer & drag interaction
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  const dragSpin = { x: 0, y: 0, vx: 0, vy: 0, active: false };

  function resize() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  }
  resize();
  window.addEventListener('resize', resize);

  window.addEventListener(
    'pointermove',
    (e) => {
      pointer.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.ty = (e.clientY / window.innerHeight - 0.5) * 2;
    },
    { passive: true }
  );

  const clock = new THREE.Clock();
  let rafId = 0;

  function renderFrame(dt, elapsed) {
    // Smooth pointer parallax + drag inertia
    pointer.x += (pointer.tx - pointer.x) * 0.06;
    pointer.y += (pointer.ty - pointer.y) * 0.06;

    if (!dragSpin.active) {
      dragSpin.x += dragSpin.vx;
      dragSpin.y += dragSpin.vy;
      dragSpin.vx *= 0.94;
      dragSpin.vy *= 0.94;
    }

    camera.position.x = pointer.x * 0.24;
    camera.position.y = -pointer.y * 0.18;
    camera.position.z = state.camZ;
    camera.lookAt(0, 0, 0);

    root.position.set(state.posX, state.posY, state.posZ);
    root.scale.setScalar(state.scale);
    root.rotation.x = state.tiltX + dragSpin.x;
    root.rotation.y = state.tiltY + dragSpin.y + (reducedMotion ? 0.3 : elapsed * 0.12);

    // Core subtle counter-rotation & pulse
    coreGroup.rotation.y = reducedMotion ? 0.4 : -elapsed * 0.18;
    coreGroup.rotation.z = Math.sin(elapsed * 0.45) * 0.08;
    innerMesh.rotation.y = elapsed * 0.65;
    innerMat.emissiveIntensity = (1.6 + Math.sin(elapsed * 2.1) * 0.35) * state.dim;

    // Scanning plane sweep
    const scanY = reducedMotion ? 0 : Math.sin(elapsed * 1.15) * 0.95;
    scannerRing.position.y = scanY;
    scannerMat.opacity = (0.38 - Math.abs(scanY) * 0.14) * state.dim;

    // Exploded layers choreography
    const exp = state.explode;
    layers.forEach((layer, idx) => {
      const spreadY = (idx - 2.5) * 0.44 * exp;
      const spreadScale = 1 + exp * (0.04 * (idx % 2 === 0 ? 1 : -0.5));
      const isHighlighted = state.activeLayer === idx;

      layer.group.position.y = spreadY;
      layer.group.scale.setScalar(isHighlighted ? spreadScale * 1.1 : spreadScale);

      // Blend from gyroscopic cradle (exp=0) to clean stacked horizontal disc layers (exp=1)
      const [bx, by, bz] = layer.baseRot;
      layer.group.rotation.x = THREE.MathUtils.lerp(bx, 0.24, exp);
      layer.group.rotation.z = THREE.MathUtils.lerp(bz, 0.0, exp);
      layer.group.rotation.y =
        THREE.MathUtils.lerp(by, idx * 0.55, exp) +
        (reducedMotion ? 0 : elapsed * layer.speed);

      const glowBoost = isHighlighted ? 1.55 : exp > 0.4 ? 0.85 : 0.45;
      layer.ringMat.emissiveIntensity = glowBoost * state.dim;
      layer.ringMat.opacity = (isHighlighted ? 1.0 : 0.82) * state.dim;
      layer.arcMat.opacity = (isHighlighted ? 0.95 : 0.5) * state.dim;

      const labelVisibleOpacity = state.dim < 0.7 ? 0.18 : exp > 0.35 || isHighlighted ? 0.95 : 0.55;
      layer.sprite.material.opacity = labelVisibleOpacity;
    });

    amberLight.intensity = state.amberInt * state.dim;
    cyanLight.intensity = state.cyanInt * state.dim;
    violetLight.intensity = 12 * state.dim;
    shellMat.opacity = 0.9 * (state.dim < 0.7 ? 0.75 : 1);
    pMat.opacity = state.dim < 0.7 ? 0.4 : 0.65;

    if (!reducedMotion) {
      particles.rotation.y = elapsed * 0.025;
      particles.rotation.x = pointer.y * 0.05;
    }

    renderer.render(scene, camera);
  }

  if (reducedMotion) {
    renderFrame(0, 0);
  } else {
    const loop = () => {
      rafId = requestAnimationFrame(loop);
      const dt = Math.min(clock.getDelta(), 0.05);
      renderFrame(dt, clock.elapsedTime);
    };
    loop();
  }

  return {
    state,
    dragSpin,
    reducedMotion,
    renderNow: () => renderFrame(0, clock.elapsedTime),
    destroy: () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      renderer.dispose();
    }
  };
}

let engine = null;
let pageAbort = null;

function updateHud(label, sub) {
  const hud = document.getElementById('hud-readout');
  if (!hud) return;
  hud.innerHTML = `<strong>${label}</strong> <span>${sub}</span>`;
}

function bindDragZone(el, abortSignal) {
  if (!el || !engine) return;
  let last = null;

  el.addEventListener(
    'pointerdown',
    (e) => {
      if (e.target.closest('a, button')) return;
      last = [e.clientX, e.clientY];
      engine.dragSpin.active = true;
      el.classList.add('is-dragging');
      el.setPointerCapture(e.pointerId);
    },
    { signal: abortSignal }
  );

  const stop = () => {
    last = null;
    engine.dragSpin.active = false;
    el.classList.remove('is-dragging');
  };

  el.addEventListener('pointerup', stop, { signal: abortSignal });
  el.addEventListener('pointercancel', stop, { signal: abortSignal });
  el.addEventListener(
    'pointermove',
    (e) => {
      if (!last) return;
      const dx = e.clientX - last[0];
      const dy = e.clientY - last[1];
      engine.dragSpin.vy = dx * 0.008;
      engine.dragSpin.vx = dy * 0.008;
      engine.dragSpin.y += engine.dragSpin.vy;
      engine.dragSpin.x += engine.dragSpin.vx;
      last = [e.clientX, e.clientY];
      if (engine.reducedMotion) engine.renderNow();
    },
    { signal: abortSignal }
  );
}

function setupHomeChoreography(abortSignal) {
  const isMobile = window.innerWidth < 960;
  const st = engine.state;
  gsap.killTweensOf(st);

  // Starting Hero frame
  gsap.set(st, {
    posX: isMobile ? 0 : 1.48,
    posY: isMobile ? -1.25 : 0.08,
    posZ: isMobile ? -0.4 : 0.1,
    scale: isMobile ? 0.64 : 0.96,
    explode: 0,
    tiltX: 0.18,
    tiltY: 0.0,
    camZ: isMobile ? 6.6 : 5.5,
    amberInt: 24,
    cyanInt: 16,
    dim: 1.0,
    activeLayer: -1
  });

  bindDragZone(document.getElementById('hero-drag-zone'), abortSignal);
  bindDragZone(document.getElementById('codeghost-drag-zone'), abortSignal);

  if (engine.reducedMotion) {
    engine.renderNow();
    return;
  }

  // Reveal animations for story cards
  gsap.utils.toArray('[data-reveal]').forEach((el) => {
    gsap.from(el, {
      y: 28,
      opacity: 0,
      duration: 0.65,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 86%',
        once: true
      }
    });
  });

  // Scroll-scrubbed documentary chapters
  const beats = [
    {
      id: '#beat-bac',
      label: '01 // ACCESS CONTROL',
      sub: 'Role & privilege boundaries',
      props: { posX: isMobile ? 0 : 1.75, posY: 0.12, scale: isMobile ? 0.74 : 1.06, explode: 0.16, tiltX: 0.28, tiltY: 0.9, amberInt: 28, cyanInt: 11, dim: 1.0 },
      layer: 0
    },
    {
      id: '#beat-idor',
      label: '02 // IDOR',
      sub: 'Object-level authorisation',
      props: { posX: isMobile ? 0 : -1.75, posY: 0.02, scale: isMobile ? 0.74 : 1.08, explode: 0.28, tiltX: -0.15, tiltY: 2.1, amberInt: 11, cyanInt: 28, dim: 1.0 },
      layer: 1
    },
    {
      id: '#beat-jwt',
      label: '03 // JWT & SESSIONS',
      sub: 'Signing & revocation',
      props: { posX: isMobile ? 0 : 1.75, posY: -0.05, scale: isMobile ? 0.74 : 1.04, explode: 0.36, tiltX: 0.35, tiltY: 3.3, amberInt: 16, cyanInt: 22, dim: 1.0 },
      layer: 2
    },
    {
      id: '#beat-logic',
      label: '04 // BUSINESS LOGIC',
      sub: 'Workflow & state flaws',
      props: { posX: isMobile ? 0 : -1.7, posY: 0.05, scale: isMobile ? 0.74 : 1.06, explode: 0.24, tiltX: 0.1, tiltY: 4.5, amberInt: 28, cyanInt: 14, dim: 1.0 },
      layer: 3
    }
  ];

  ScrollTrigger.create({
    trigger: '#chapter-hero',
    start: 'top top',
    end: 'bottom center',
    onEnterBack: () => {
      st.activeLayer = -1;
      updateHud('CORE // READY', 'Drag to orbit · Scroll to inspect');
      gsap.to(st, {
        posX: isMobile ? 0 : 1.48,
        posY: isMobile ? -1.25 : 0.08,
        posZ: isMobile ? -0.4 : 0.1,
        scale: isMobile ? 0.64 : 0.96,
        explode: 0,
        tiltX: 0.18,
        camZ: isMobile ? 6.6 : 5.5,
        amberInt: 24,
        cyanInt: 16,
        dim: 1.0,
        duration: 0.9,
        ease: 'power2.out'
      });
    }
  });

  beats.forEach((beat) => {
    const el = document.querySelector(beat.id);
    if (!el) return;
    ScrollTrigger.create({
      trigger: el,
      start: 'top 62%',
      end: 'bottom 38%',
      onEnter: () => {
        st.activeLayer = beat.layer;
        updateHud(beat.label, beat.sub);
        gsap.to(st, { ...beat.props, duration: 0.95, ease: 'power3.out' });
      },
      onEnterBack: () => {
        st.activeLayer = beat.layer;
        updateHud(beat.label, beat.sub);
        gsap.to(st, { ...beat.props, duration: 0.95, ease: 'power3.out' });
      }
    });
  });

  // CodeGhost Exploded Layers Chapter
  const cgSection = document.getElementById('chapter-codeghost');
  if (cgSection) {
    const moveCodeGhost = () => {
      st.activeLayer = -1;
      updateHud('CODEGHOST // EXPLODED VIEW', '6 modular static analysis layers');
      gsap.to(st, {
        posX: isMobile ? 0 : 1.48,
        posY: 0.0,
        posZ: 0.0,
        scale: isMobile ? 0.64 : 0.88,
        explode: 1.0,
        tiltX: 0.08,
        camZ: isMobile ? 6.8 : 6.0,
        amberInt: 25,
        cyanInt: 22,
        dim: 1.0,
        duration: 1.05,
        ease: 'power3.out'
      });
    };
    ScrollTrigger.create({
      trigger: cgSection,
      start: 'top 62%',
      end: 'bottom 42%',
      onEnter: moveCodeGhost,
      onEnterBack: moveCodeGhost
    });

    // Hovering a CodeGhost layer card spotlights its ring in 3D
    cgSection.querySelectorAll('[data-cg-layer]').forEach((card) => {
      const idx = Number(card.getAttribute('data-cg-layer'));
      card.addEventListener(
        'pointerenter',
        () => {
          st.activeLayer = idx;
          updateHud(`LAYER 0${idx + 1}`, LAYER_TOKENS[idx]);
        },
        { signal: abortSignal }
      );
      card.addEventListener(
        'pointerleave',
        () => {
          st.activeLayer = -1;
        },
        { signal: abortSignal }
      );
    });
  }

  // Outro Engagement Chapter
  const engSection = document.getElementById('chapter-engagement');
  if (engSection) {
    ScrollTrigger.create({
      trigger: engSection,
      start: 'top 65%',
      onEnter: () => {
        st.activeLayer = -1;
        updateHud('ENGAGEMENT // AUTHORISED', 'Scoped, private, actionable');
        gsap.to(st, {
          posX: 0,
          posY: -0.1,
          posZ: -1.4,
          scale: 0.85,
          explode: 0.12,
          tiltX: 0.12,
          camZ: 6.2,
          amberInt: 14,
          cyanInt: 12,
          dim: 0.65,
          duration: 1.0,
          ease: 'power2.out'
        });
      }
    });
  }
}

function setupProjectsPage(abortSignal) {
  const isMobile = window.innerWidth < 960;
  const st = engine.state;
  gsap.killTweensOf(st);

  let isExploded = true;
  gsap.to(st, {
    posX: isMobile ? 0 : 1.55,
    posY: isMobile ? -0.35 : 0.68,
    posZ: isMobile ? -0.8 : -0.1,
    scale: isMobile ? 0.6 : 0.8,
    explode: 1.0,
    tiltX: 0.12,
    camZ: isMobile ? 6.8 : 6.2,
    amberInt: 24,
    cyanInt: 20,
    dim: 0.92,
    activeLayer: -1,
    duration: engine.reducedMotion ? 0 : 0.9,
    ease: 'power3.out'
  });

  bindDragZone(document.getElementById('projects-stage-pad'), abortSignal);

  const toggleBtn = document.getElementById('toggle-explode');
  if (toggleBtn) {
    toggleBtn.addEventListener(
      'click',
      () => {
        isExploded = !isExploded;
        toggleBtn.textContent = isExploded ? 'Assemble 3D Core' : 'Explode 3D Layers';
        toggleBtn.setAttribute('aria-pressed', String(isExploded));
        gsap.to(st, {
          explode: isExploded ? 1.0 : 0.0,
          duration: engine.reducedMotion ? 0 : 0.9,
          ease: 'power3.inOut',
          onUpdate: () => {
            if (engine.reducedMotion) engine.renderNow();
          }
        });
        if (engine.reducedMotion) engine.renderNow();
      },
      { signal: abortSignal }
    );
  }

  document.querySelectorAll('[data-cg-layer]').forEach((card) => {
    const idx = Number(card.getAttribute('data-cg-layer'));
    const activate = () => {
      document.querySelectorAll('[data-cg-layer].is-active').forEach((c) => c.classList.remove('is-active'));
      card.classList.add('is-active');
      st.activeLayer = idx;
      updateHud(`LAYER 0${idx + 1} // ACTIVE`, LAYER_TOKENS[idx]);
      if (engine.reducedMotion) engine.renderNow();
    };
    card.addEventListener('pointerenter', activate, { signal: abortSignal });
    card.addEventListener('click', activate, { signal: abortSignal });
  });
}

function setupAmbientPage() {
  const st = engine.state;
  gsap.killTweensOf(st);
  gsap.to(st, {
    posX: 1.9,
    posY: 0.1,
    posZ: -1.9,
    scale: 0.82,
    explode: 0.18,
    tiltX: 0.2,
    camZ: 6.3,
    amberInt: 14,
    cyanInt: 12,
    dim: 0.52,
    activeLayer: -1,
    duration: engine.reducedMotion ? 0 : 0.9,
    ease: 'power2.out'
  });
  if (engine.reducedMotion) engine.renderNow();
}

function bindGlobalUi(abortSignal) {
  // Pointer spotlight coordinates on cards
  document.querySelectorAll('.card, .glass-panel').forEach((card) => {
    card.addEventListener(
      'pointermove',
      (e) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - r.left}px`);
        card.style.setProperty('--my', `${e.clientY - r.top}px`);
      },
      { signal: abortSignal, passive: true }
    );
  });

  // Scroll progress hairline
  const bar = document.getElementById('scroll-progress-bar');
  const updateProgress = () => {
    if (!bar) return;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const pct = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    bar.style.transform = `scaleX(${pct})`;
  };
  updateProgress();
  window.addEventListener('scroll', updateProgress, { signal: abortSignal, passive: true });

  // Mobile nav drawer
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('primary-nav');
  if (toggle && nav) {
    toggle.addEventListener(
      'click',
      () => {
        const open = nav.classList.toggle('is-open');
        toggle.setAttribute('aria-expanded', String(open));
      },
      { signal: abortSignal }
    );
  }
}

export function initStageController() {
  if (window.__stageControllerInitialized) return;
  window.__stageControllerInitialized = true;

  const ensureEngine = () => {
    const canvas = document.getElementById('stage-canvas');
    if (canvas && !engine) {
      engine = makeStageEngine(canvas);
    }
  };

  const mountPage = () => {
    if (pageAbort) pageAbort.abort();
    pageAbort = new AbortController();
    ScrollTrigger.getAll().forEach((t) => t.kill());

    bindGlobalUi(pageAbort.signal);
    ensureEngine();
    if (!engine) return;

    const page = document.body.dataset.page || 'default';
    if (page === 'home') {
      setupHomeChoreography(pageAbort.signal);
    } else if (page === 'projects') {
      setupProjectsPage(pageAbort.signal);
    } else {
      setupAmbientPage();
    }

    ScrollTrigger.refresh();
  };

  document.addEventListener('astro:before-swap', () => {
    ScrollTrigger.getAll().forEach((t) => t.kill());
    if (pageAbort) pageAbort.abort();
  });

  document.addEventListener('astro:page-load', mountPage);
}
