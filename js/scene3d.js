/* ==========================================================================
   PICHWAI ROYALE — THREE.JS 3D CINEMATIC OPENING & LIVING PAINTING ENGINE
   - Dark emerald canvas start (#123B32)
   - Giant 3D carved antique golden picture frame emerging & camera fly-through
   - Multi-depth blooming 3D lotus flowers & subtle background peacock shimmer
   - Physical 3D unfolding ivory-and-gold invitation scroll
   - GLSL gold dust particle simulation + mouse depth parallax + scroll camera zoom
   ========================================================================== */

(function (global) {
  "use strict";

  let scene, camera, renderer;
  let frameGroup, scrollGroup, scrollTopRod, scrollBotRod, scrollMesh, scrollOrigPos;
  let lotusClusters = [];
  let peacockPlanes = [];
  let particleSystem, particleUniforms;
  let clock;
  let rafId = null;

  let openingProgress = 0; // 0 -> 1 during cinematic entry
  let isOpeningRunning = false;
  let openingCompleted = false;
  let scrollCameraZoom = 0; // 0 -> 1 across entire page scroll
  let burstBoost = 0;

  const mouseTarget = { x: 0, y: 0 };
  const mouseCurrent = { x: 0, y: 0 };

  // Check reduced motion preference
  const prefersReducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /**
   * Procedural beaten antique gold texture on Canvas (works cleanly over file:// & http://)
   */
  function createGoldCanvasTexture() {
    const c = document.createElement("canvas");
    c.width = 256;
    c.height = 256;
    const ctx = c.getContext("2d");
    const grad = ctx.createLinearGradient(0, 0, 256, 256);
    grad.addColorStop(0, "#EBD197");
    grad.addColorStop(0.35, "#C5A15B");
    grad.addColorStop(0.7, "#9D7833");
    grad.addColorStop(1, "#DFBF7D");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);

    for (let i = 0; i < 1600; i++) {
      const x = Math.random() * 256;
      const y = Math.random() * 256;
      const r = 1 + Math.random() * 3.5;
      ctx.fillStyle =
        Math.random() > 0.5 ? "rgba(255, 244, 214, 0.14)" : "rgba(95, 68, 22, 0.16)";
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    return tex;
  }

  /**
   * Procedural painted lotus petal texture
   */
  function createPetalTexture() {
    const c = document.createElement("canvas");
    c.width = 128;
    c.height = 256;
    const ctx = c.getContext("2d");
    ctx.clearRect(0, 0, 128, 256);

    ctx.beginPath();
    ctx.moveTo(64, 252);
    ctx.bezierCurveTo(14, 196, 8, 96, 64, 6);
    ctx.bezierCurveTo(120, 96, 114, 196, 64, 252);
    ctx.closePath();

    const g = ctx.createLinearGradient(0, 252, 0, 6);
    g.addColorStop(0, "#9E4C5E");
    g.addColorStop(0.55, "#D88C9A");
    g.addColorStop(0.88, "#F2CED5");
    g.addColorStop(1, "#FFF5E8");
    ctx.fillStyle = g;
    ctx.fill();

    // Subtle delicate petal veins & gilded rim
    ctx.strokeStyle = "rgba(235, 209, 151, 0.72)";
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.strokeStyle = "rgba(255, 245, 232, 0.25)";
    ctx.lineWidth = 1;
    for (let v = -2; v <= 2; v++) {
      ctx.beginPath();
      ctx.moveTo(64, 242);
      ctx.quadraticCurveTo(64 + v * 16, 130, 64 + v * 7, 36);
      ctx.stroke();
    }

    const tex = new THREE.CanvasTexture(c);
    return tex;
  }

  /**
   * Procedural painted scroll canvas with antique paper & calligraphy preview
   */
  function createScrollCanvasTexture() {
    const c = document.createElement("canvas");
    c.width = 1024;
    c.height = 640;
    const ctx = c.getContext("2d");

    // Warm ivory handmade cotton paper base
    const bg = ctx.createRadialGradient(512, 320, 40, 512, 320, 540);
    bg.addColorStop(0, "#F9F1E2");
    bg.addColorStop(0.7, "#F2E4CB");
    bg.addColorStop(1, "#DFC89F");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 1024, 640);

    // Paper fiber speckles
    for (let i = 0; i < 2400; i++) {
      ctx.fillStyle = Math.random() > 0.5 ? "rgba(142,108,47,0.06)" : "rgba(18,59,50,0.04)";
      ctx.fillRect(Math.random() * 1024, Math.random() * 640, 2, 1);
    }

    // Double antique gold & emerald miniature border
    ctx.strokeStyle = "#C5A15B";
    ctx.lineWidth = 6;
    ctx.strokeRect(32, 32, 960, 576);
    ctx.strokeStyle = "#123B32";
    ctx.lineWidth = 2;
    ctx.strokeRect(48, 48, 928, 544);

    // Top painted lotus emblem
    ctx.fillStyle = "#D88C9A";
    ctx.beginPath();
    ctx.ellipse(512, 126, 20, 40, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(486, 134, 14, 30, -0.45, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(538, 134, 14, 30, 0.45, 0, Math.PI * 2);
    ctx.fill();

    // Calligraphic invitation preview on the 3D unfolding scroll
    ctx.textAlign = "center";
    ctx.fillStyle = "#8E6C2F";
    ctx.font = "600 22px Cinzel, Georgia, serif";
    ctx.fillText("SHUBH VIVAH PATRIKA", 512, 212);

    ctx.fillStyle = "#123B32";
    ctx.font = "italic 68px 'Great Vibes', Georgia, serif";
    ctx.fillText("Vaidehi & Devavrat", 512, 328);

    ctx.fillStyle = "#A65364";
    ctx.font = "600 24px 'Cormorant Garamond', Georgia, serif";
    ctx.fillText("19th – 21st February 2027  •  Lake Pichola, Udaipur", 512, 412);

    ctx.fillStyle = "#8E6C2F";
    ctx.font = "500 18px Cinzel, Georgia, serif";
    ctx.fillText("WITH BLESSINGS OF RATHORE & SINGHANIA FAMILIES", 512, 480);

    const tex = new THREE.CanvasTexture(c);
    tex.anisotropy = 4;
    return tex;
  }

  /**
   * Procedural painted background peacock plume plane for subtle 3D depth movement
   */
  function createPeacockPlumeTexture() {
    const c = document.createElement("canvas");
    c.width = 256;
    c.height = 256;
    const ctx = c.getContext("2d");
    ctx.clearRect(0, 0, 256, 256);

    // Subtle shimmering peacock feather arc silhouette
    for (let i = 0; i < 9; i++) {
      const ang = -Math.PI * 0.8 + (i / 8) * Math.PI * 0.6;
      const ex = 128 + Math.cos(ang) * 96;
      const ey = 210 + Math.sin(ang) * 140;

      ctx.strokeStyle = "rgba(32, 102, 82, 0.55)";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(128, 230);
      ctx.quadraticCurveTo((128 + ex) / 2, (230 + ey) / 2 - 20, ex, ey);
      ctx.stroke();

      ctx.fillStyle = "rgba(197, 161, 91, 0.82)";
      ctx.beginPath();
      ctx.ellipse(ex, ey, 11, 8, ang, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "rgba(18, 59, 50, 0.9)";
      ctx.beginPath();
      ctx.ellipse(ex, ey, 6.5, 4.5, ang, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "rgba(216, 140, 154, 0.88)";
      ctx.beginPath();
      ctx.ellipse(ex, ey, 3, 2, ang, 0, Math.PI * 2);
      ctx.fill();
    }

    return new THREE.CanvasTexture(c);
  }

  /**
   * Builds Giant 3D Antique Golden Picture Frame (Jharokha-inspired molding)
   */
  function buildGoldenFrame(goldTex) {
    const group = new THREE.Group();
    const goldMat = new THREE.MeshStandardMaterial({
      map: goldTex,
      color: 0xd6b46c,
      metalness: 0.78,
      roughness: 0.28
    });
    const innerGoldMat = new THREE.MeshStandardMaterial({
      color: 0xeed49b,
      metalness: 0.85,
      roughness: 0.22
    });

    const W = 9.8;
    const H = 6.4;
    const barThick = 0.55;
    const depth = 0.45;

    // Outer main rectangular molding bars
    const hBarGeo = new THREE.BoxGeometry(W + barThick, barThick, depth);
    const vBarGeo = new THREE.BoxGeometry(barThick, H - barThick, depth);

    const topBar = new THREE.Mesh(hBarGeo, goldMat);
    topBar.position.set(0, H / 2, 0);
    const botBar = new THREE.Mesh(hBarGeo, goldMat);
    botBar.position.set(0, -H / 2, 0);
    const leftBar = new THREE.Mesh(vBarGeo, goldMat);
    leftBar.position.set(-W / 2, 0, 0);
    const rightBar = new THREE.Mesh(vBarGeo, goldMat);
    rightBar.position.set(W / 2, 0, 0);

    group.add(topBar, botBar, leftBar, rightBar);

    // Stepped inner filigree molding lip
    const innerW = W - 0.56;
    const innerH = H - 0.56;
    const inHGeo = new THREE.BoxGeometry(innerW + 0.18, 0.18, depth * 0.7);
    const inVGeo = new THREE.BoxGeometry(0.18, innerH - 0.18, depth * 0.7);

    const inTop = new THREE.Mesh(inHGeo, innerGoldMat);
    inTop.position.set(0, innerH / 2, 0.08);
    const inBot = new THREE.Mesh(inHGeo, innerGoldMat);
    inBot.position.set(0, -innerH / 2, 0.08);
    const inLeft = new THREE.Mesh(inVGeo, innerGoldMat);
    inLeft.position.set(-innerW / 2, 0, 0.08);
    const inRight = new THREE.Mesh(inVGeo, innerGoldMat);
    inRight.position.set(innerW / 2, 0, 0.08);
    group.add(inTop, inBot, inLeft, inRight);

    // Corner sculpted lotus medallions (4 corners + top crown)
    const medallionGeo = new THREE.CylinderGeometry(0.42, 0.48, 0.24, 12);
    const cornerCoords = [
      [-W / 2, H / 2],
      [W / 2, H / 2],
      [-W / 2, -H / 2],
      [W / 2, -H / 2]
    ];
    cornerCoords.forEach(([cx, cy]) => {
      const m = new THREE.Mesh(medallionGeo, innerGoldMat);
      m.rotation.x = Math.PI / 2;
      m.position.set(cx, cy, 0.22);
      group.add(m);
    });

    // Top arched Kalash crown crest
    const crownGeo = new THREE.OctahedronGeometry(0.42, 1);
    const crown = new THREE.Mesh(crownGeo, innerGoldMat);
    crown.scale.set(1.1, 1.45, 0.45);
    crown.position.set(0, H / 2 + 0.52, 0.12);
    group.add(crown);

    group.position.set(0, 0, 6.2);
    return group;
  }

  /**
   * Builds a 3D multi-petal lotus flower cluster at a specific depth
   */
  function build3DLotus(petalTex, x, y, z, scale) {
    const group = new THREE.Group();
    const mat = new THREE.MeshStandardMaterial({
      map: petalTex,
      transparent: true,
      side: THREE.DoubleSide,
      roughness: 0.45,
      metalness: 0.12,
      emissive: 0x3b1720,
      emissiveIntensity: 0.35
    });

    const petalGeo = new THREE.PlaneGeometry(0.65, 1.25, 4, 8);
    // Curve petal geometry slightly inward like a real cupped lotus petal
    const pos = petalGeo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const py = pos.getY(i);
      const px = pos.getX(i);
      const bend = Math.pow((py + 0.625) / 1.25, 1.7) * 0.22;
      const cup = (px * px) * 0.45;
      pos.setZ(i, bend - cup);
    }
    petalGeo.translate(0, 0.62, 0);
    petalGeo.computeVertexNormals();

    const petals = [];
    // Outer ring (8 petals) + Inner ring (6 petals)
    const rings = [
      { count: 8, tiltClosed: 0.18, tiltOpen: 1.08, s: 1.0 },
      { count: 6, tiltClosed: 0.12, tiltOpen: 0.65, s: 0.82 }
    ];

    rings.forEach((ring, rIdx) => {
      for (let i = 0; i < ring.count; i++) {
        const pivot = new THREE.Group();
        pivot.rotation.y = (i / ring.count) * Math.PI * 2 + rIdx * 0.38;
        const mesh = new THREE.Mesh(petalGeo, mat);
        mesh.scale.setScalar(ring.s);
        mesh.rotation.x = ring.tiltClosed;
        pivot.add(mesh);
        group.add(pivot);
        petals.push({
          mesh,
          closed: ring.tiltClosed,
          open: ring.tiltOpen
        });
      }
    });

    // Golden stamen core
    const core = new THREE.Mesh(
      new THREE.SphereGeometry(0.18, 12, 10),
      new THREE.MeshStandardMaterial({
        color: 0xe5c687,
        emissive: 0xc5a15b,
        emissiveIntensity: 0.45,
        metalness: 0.65,
        roughness: 0.3
      })
    );
    core.position.y = 0.2;
    group.add(core);

    // Emerald lily pad below lotus
    const pad = new THREE.Mesh(
      new THREE.CircleGeometry(1.15, 24, 0.25, Math.PI * 1.85),
      new THREE.MeshStandardMaterial({
        color: 0x174f40,
        roughness: 0.65,
        side: THREE.DoubleSide
      })
    );
    pad.rotation.x = -Math.PI / 2;
    pad.position.y = -0.05;
    group.add(pad);

    group.position.set(x, y, z);
    group.rotation.x = 0.26;
    group.scale.setScalar(scale);

    return {
      group,
      petals,
      baseY: y,
      baseZ: z,
      phase: Math.random() * Math.PI * 2
    };
  }

  /**
   * Builds 3D Unfolding Invitation Scroll with rolled gold rods & curling vertex animation
   */
  function build3DScroll(goldTex) {
    const group = new THREE.Group();
    const scrollTex = createScrollCanvasTexture();

    const sheetGeo = new THREE.PlaneGeometry(5.0, 3.1, 20, 32);
    scrollOrigPos = new Float32Array(sheetGeo.attributes.position.array);

    const sheetMat = new THREE.MeshStandardMaterial({
      map: scrollTex,
      side: THREE.DoubleSide,
      roughness: 0.65,
      metalness: 0.08,
      transparent: true,
      opacity: 0
    });
    scrollMesh = new THREE.Mesh(sheetGeo, sheetMat);
    group.add(scrollMesh);

    const rodMat = new THREE.MeshStandardMaterial({
      map: goldTex,
      color: 0xd9b870,
      metalness: 0.8,
      roughness: 0.24,
      transparent: true,
      opacity: 0
    });
    const rodGeo = new THREE.CylinderGeometry(0.11, 0.11, 5.5, 16);
    rodGeo.rotateZ(Math.PI / 2);

    scrollTopRod = new THREE.Mesh(rodGeo, rodMat);
    scrollBotRod = new THREE.Mesh(rodGeo, rodMat);

    // Finials on rod ends
    const capGeo = new THREE.SphereGeometry(0.16, 12, 10);
    [-2.82, 2.82].forEach((cx) => {
      const c1 = new THREE.Mesh(capGeo, rodMat);
      c1.position.x = cx;
      scrollTopRod.add(c1);
      const c2 = new THREE.Mesh(capGeo, rodMat);
      c2.position.x = cx;
      scrollBotRod.add(c2);
    });

    group.add(scrollTopRod, scrollBotRod);
    group.position.set(0, 0.12, -0.35);
    return group;
  }

  function updateScrollUnfold(unfoldT, fadeAlpha) {
    if (!scrollGroup || !scrollMesh) return;
    const t = Math.max(0, Math.min(1, unfoldT));
    const halfH = 1.55 * (0.08 + 0.92 * t);

    scrollTopRod.position.y = halfH;
    scrollBotRod.position.y = -halfH;
    scrollTopRod.rotation.x = t * Math.PI * 3.5;
    scrollBotRod.rotation.x = -t * Math.PI * 3.5;

    scrollMesh.material.opacity = fadeAlpha;
    scrollTopRod.material.opacity = fadeAlpha;
    scrollBotRod.material.opacity = fadeAlpha;

    // Physical scroll edge curl & scale Y reveal
    const pos = scrollMesh.geometry.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const ox = scrollOrigPos[i * 3];
      const oy = scrollOrigPos[i * 3 + 1];
      const ny = oy * (0.08 + 0.92 * t);
      const normY = Math.abs(oy) / 1.55;
      const edgeCurl = (1 - t) * Math.sin(normY * Math.PI) * 0.45 + Math.pow(normY, 3) * 0.16 * (1 - t * 0.5);
      pos.setXYZ(i, ox, ny, edgeCurl);
    }
    pos.needsUpdate = true;
    scrollMesh.geometry.computeVertexNormals();
  }

  /**
   * Builds custom GLSL Gold Dust & Lotus Rose Particle Simulation
   */
  function buildGoldDustParticles() {
    const count = 720;
    const positions = new Float32Array(count * 3);
    const scales = new Float32Array(count);
    const speeds = new Float32Array(count);
    const tints = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 24;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 14;
      positions[i * 3 + 2] = -10 + Math.random() * 22;
      scales[i] = 0.6 + Math.random() * 1.9;
      speeds[i] = 0.4 + Math.random() * 1.1;
      tints[i] = Math.random() > 0.78 ? 1.0 : 0.0; // 22% subtle lotus-pink shimmer
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("aScale", new THREE.BufferAttribute(scales, 1));
    geo.setAttribute("aSpeed", new THREE.BufferAttribute(speeds, 1));
    geo.setAttribute("aTint", new THREE.BufferAttribute(tints, 1));

    particleUniforms = {
      uTime: { value: 0 },
      uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uBurst: { value: 0 }
    };

    const mat = new THREE.ShaderMaterial({
      uniforms: particleUniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexShader: `
        uniform float uTime;
        uniform float uPixelRatio;
        uniform vec2 uMouse;
        uniform float uBurst;
        attribute float aScale;
        attribute float aSpeed;
        attribute float aTint;
        varying float vTint;
        varying float vAlpha;

        void main() {
          vTint = aTint;
          vec3 pos = position;
          float t = uTime * aSpeed;
          pos.y = mod(pos.y + t * 0.32 + 7.0, 14.0) - 7.0;
          pos.x += sin(t * 0.9 + pos.z) * 0.35 + uMouse.x * (0.4 + aSpeed * 0.25);
          pos.y += uMouse.y * 0.25;
          pos.z += cos(t * 0.6 + pos.x) * 0.25;

          vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
          gl_Position = projectionMatrix * mvPosition;
          gl_PointSize = (aScale * (18.0 + uBurst * 10.0)) * uPixelRatio * (1.0 / max(1.2, -mvPosition.z));
          vAlpha = 0.45 + 0.45 * sin(t * 2.2 + pos.x * 1.5);
        }
      `,
      fragmentShader: `
        varying float vTint;
        varying float vAlpha;
        void main() {
          float d = distance(gl_PointCoord, vec2(0.5));
          if (d > 0.5) discard;
          float glow = pow(1.0 - d * 2.0, 2.2);
          vec3 gold = vec3(0.92, 0.78, 0.48);
          vec3 pink = vec3(0.88, 0.58, 0.65);
          vec3 col = mix(gold, pink, vTint);
          gl_FragColor = vec4(col, glow * vAlpha);
        }
      `
    });

    return new THREE.Points(geo, mat);
  }

  function init() {
    const canvas = document.getElementById("pichwai-webgl");
    if (!canvas || typeof THREE === "undefined") {
      completeOpeningImmediate();
      return;
    }

    clock = new THREE.Clock();
    scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x123b32, 0.036);

    camera = new THREE.PerspectiveCamera(48, window.innerWidth / window.innerHeight, 0.1, 80);
    camera.position.set(0, 0.15, 16.5);

    renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);

    // Warm Royal Palace Lighting
    scene.add(new THREE.AmbientLight(0xf5ebd8, 0.75));
    const keyLight = new THREE.DirectionalLight(0xffe9be, 1.4);
    keyLight.position.set(4, 6, 12);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0xd88c9a, 1.1, 26);
    rimLight.position.set(-5, -2, 6);
    scene.add(rimLight);

    const goldTex = createGoldCanvasTexture();
    const petalTex = createPetalTexture();
    const plumeTex = createPeacockPlumeTexture();

    // 1. Giant 3D Antique Golden Picture Frame
    frameGroup = buildGoldenFrame(goldTex);
    scene.add(frameGroup);

    // 2. Multi-Depth 3D Blooming Lotus Flowers
    const lotusPositions = [
      [-4.6, -2.0, -0.4, 0.92],
      [4.7, -2.1, -0.5, 0.95],
      [-2.8, -2.25, -2.8, 0.78],
      [2.9, -2.2, -3.1, 0.80],
      [-6.0, -1.9, -4.5, 0.85],
      [6.1, -1.95, -4.7, 0.85],
      [0.0, -2.4, -5.6, 0.72]
    ];
    lotusPositions.forEach(([lx, ly, lz, ls]) => {
      const l = build3DLotus(petalTex, lx, ly, lz, ls);
      lotusClusters.push(l);
      scene.add(l.group);
    });

    // 3. Subtle Depth Peacock Plume Planes in Background
    const plumeMat = new THREE.MeshBasicMaterial({
      map: plumeTex,
      transparent: true,
      opacity: 0.55,
      depthWrite: false
    });
    const plumeGeo = new THREE.PlaneGeometry(3.4, 3.4);
    [
      [-5.2, 0.3, -5.2, 1],
      [5.2, 0.3, -5.2, -1]
    ].forEach(([px, py, pz, flip]) => {
      const pm = new THREE.Mesh(plumeGeo, plumeMat);
      pm.position.set(px, py, pz);
      pm.scale.x = flip;
      peacockPlanes.push({ mesh: pm, baseX: px, baseY: py, flip });
      scene.add(pm);
    });

    // 4. 3D Unfolding Invitation Scroll
    scrollGroup = build3DScroll(goldTex);
    scene.add(scrollGroup);

    // 5. Gold Dust Particle System
    particleSystem = buildGoldDustParticles();
    scene.add(particleSystem);

    // Pointer parallax tracking
    window.addEventListener("pointermove", (e) => {
      mouseTarget.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseTarget.y = -(e.clientY / window.innerHeight - 0.5) * 2;
    });

    window.addEventListener("resize", handleResize);

    if (prefersReducedMotion) {
      completeOpeningImmediate();
    } else {
      startOpeningSequence();
    }

    animate();
  }

  function handleResize() {
    if (!camera || !renderer) return;
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    if (particleUniforms) {
      particleUniforms.uPixelRatio.value = Math.min(window.devicePixelRatio || 1, 2);
    }
  }

  function startOpeningSequence() {
    openingProgress = 0;
    isOpeningRunning = true;
    openingCompleted = false;

    const gardenLayer = document.getElementById("painted-garden-layer");
    const heroCard = document.getElementById("hero-calligraphy-card");
    const heroPeacocks = document.querySelector(".hero-peacocks");
    const heroPond = document.querySelector(".hero-lotus-pond");
    const openingHud = document.getElementById("opening-hud");
    const scrollInd = document.querySelector(".scroll-indicator");
    const caption = document.getElementById("opening-caption");

    document.body.classList.add("opening-active");
    if (gardenLayer) {
      gardenLayer.style.opacity = "0";
      gardenLayer.style.transform = "scale(1.18)";
    }
    if (heroCard) {
      heroCard.style.opacity = "0";
      heroCard.style.transform = "translateY(28px) scale(0.95)";
    }
    if (heroPeacocks) heroPeacocks.style.opacity = "0";
    if (heroPond) heroPond.style.opacity = "0";
    if (scrollInd) scrollInd.style.opacity = "0";
    if (openingHud) openingHud.classList.remove("is-hidden");
    if (caption) caption.textContent = "A Gilded Frame Emerges from the Emerald Canvas…";
  }

  function completeOpeningImmediate() {
    openingProgress = 1;
    isOpeningRunning = false;
    openingCompleted = true;
    document.body.classList.remove("opening-active");

    const gardenLayer = document.getElementById("painted-garden-layer");
    const heroCard = document.getElementById("hero-calligraphy-card");
    const heroPeacocks = document.querySelector(".hero-peacocks");
    const heroPond = document.querySelector(".hero-lotus-pond");
    const openingHud = document.getElementById("opening-hud");
    const scrollInd = document.querySelector(".scroll-indicator");

    if (gardenLayer) {
      gardenLayer.style.transition = "opacity 0.9s ease, transform 1.2s ease";
      gardenLayer.style.opacity = "0.94";
      gardenLayer.style.transform = "scale(1.0)";
    }
    if (heroCard) {
      heroCard.style.transition = "opacity 0.9s ease, transform 0.9s cubic-bezier(0.22,1,0.36,1)";
      heroCard.style.opacity = "1";
      heroCard.style.transform = "translateY(0) scale(1)";
    }
    if (heroPeacocks) {
      heroPeacocks.style.transition = "opacity 1s ease";
      heroPeacocks.style.opacity = "1";
    }
    if (heroPond) {
      heroPond.style.transition = "opacity 1s ease";
      heroPond.style.opacity = "1";
    }
    if (scrollInd) {
      scrollInd.style.transition = "opacity 1s ease";
      scrollInd.style.opacity = "1";
    }
    if (openingHud) openingHud.classList.add("is-hidden");
  }

  function triggerGoldBurst() {
    burstBoost = 1.0;
  }

  function setScrollProgress(p) {
    scrollCameraZoom = Math.max(0, Math.min(1, p));
  }

  function animate() {
    rafId = requestAnimationFrame(animate);
    const dt = Math.min(clock.getDelta(), 0.05);
    const elapsed = clock.getElapsedTime();

    // Smooth pointer interpolation
    mouseCurrent.x += (mouseTarget.x - mouseCurrent.x) * 0.06;
    mouseCurrent.y += (mouseTarget.y - mouseCurrent.y) * 0.06;

    // Advance 3D cinematic opening sequence (~4.8 seconds total)
    if (isOpeningRunning) {
      openingProgress = Math.min(1, openingProgress + dt / 4.8);
      const gardenLayer = document.getElementById("painted-garden-layer");
      const caption = document.getElementById("opening-caption");

      if (openingProgress > 0.25 && caption) {
        caption.textContent = "Entering the Lotus Garden & Unfolding the Royal Scroll…";
      }
      if (gardenLayer && openingProgress > 0.22) {
        const gOp = Math.min(0.94, ((openingProgress - 0.22) / 0.55) * 0.94);
        const gSc = 1.18 - Math.min(1, (openingProgress - 0.22) / 0.7) * 0.18;
        gardenLayer.style.opacity = gOp.toFixed(3);
        gardenLayer.style.transform = `scale(${gSc.toFixed(4)}) translate3d(${(mouseCurrent.x * -14).toFixed(1)}px, ${(mouseCurrent.y * 10).toFixed(1)}px, 0)`;
      }

      if (openingProgress >= 1) {
        completeOpeningImmediate();
      }
    } else {
      // Ongoing subtle parallax on garden backdrop
      const gardenLayer = document.getElementById("painted-garden-layer");
      if (gardenLayer) {
        const zoomScale = 1.0 + scrollCameraZoom * 0.18;
        gardenLayer.style.transform = `scale(${zoomScale.toFixed(4)}) translate3d(${(mouseCurrent.x * -14).toFixed(1)}px, ${(mouseCurrent.y * 10).toFixed(1)}px, 0)`;
      }
    }

    // 1. Frame emergence & fly-through (p: 0 -> 0.55)
    if (frameGroup) {
      const frameScale = Math.min(1, openingProgress / 0.24);
      const easeOut = 1 - Math.pow(1 - frameScale, 3);
      frameGroup.scale.setScalar(0.55 + 0.45 * easeOut);
      frameGroup.rotation.y = mouseCurrent.x * 0.08 + (1 - easeOut) * 0.35;
      frameGroup.rotation.x = -mouseCurrent.y * 0.05;
      // Hide frame once camera completely passes through into scroll sections
      frameGroup.visible = openingProgress < 0.62 && scrollCameraZoom < 0.08;
    }

    // 2. Camera fly-through & scroll-driven cinematic zoom
    const flyEase = 1 - Math.pow(1 - Math.min(1, openingProgress / 0.62), 3);
    const baseZ = isOpeningRunning ? 16.5 - flyEase * 12.2 : 4.3 - scrollCameraZoom * 3.1;
    const baseY = 0.15 - scrollCameraZoom * 0.65;
    camera.position.z = baseZ;
    camera.position.y = baseY + mouseCurrent.y * 0.28;
    camera.position.x = mouseCurrent.x * 0.42;
    camera.lookAt(mouseCurrent.x * 0.15, mouseCurrent.y * 0.08 - scrollCameraZoom * 0.3, -4);

    // 3. Blooming 3D Lotus Flowers across depth tiers
    const bloomGlobal = Math.max(0, Math.min(1, (openingProgress - 0.28) / 0.52));
    lotusClusters.forEach((lt, idx) => {
      const localT = Math.max(0, Math.min(1, bloomGlobal * 1.25 - idx * 0.08));
      const smooth = localT * localT * (3 - 2 * localT);
      lt.petals.forEach((p) => {
        p.mesh.rotation.x = p.closed + (p.open - p.closed) * smooth + Math.sin(elapsed * 1.1 + lt.phase) * 0.035;
      });
      lt.group.position.y = lt.baseY + Math.sin(elapsed * 0.8 + lt.phase) * 0.06;
      lt.group.rotation.y = Math.sin(elapsed * 0.4 + lt.phase) * 0.08;
      lt.group.visible = scrollCameraZoom < 0.88;
    });

    // 4. Background Peacock Plume Sway
    peacockPlanes.forEach((pk) => {
      pk.mesh.position.y = pk.baseY + Math.sin(elapsed * 0.9 + pk.flip) * 0.1;
      pk.mesh.rotation.z = Math.sin(elapsed * 0.7 + pk.flip) * 0.06 * pk.flip;
      pk.mesh.position.x = pk.baseX + mouseCurrent.x * 0.35;
    });

    // 5. 3D Scroll Unfolding during middle-to-end of opening (0.48 -> 0.98)
    if (scrollGroup) {
      if (openingProgress < 0.46 || openingCompleted) {
        scrollGroup.visible = false;
      } else {
        scrollGroup.visible = true;
        const unfoldT = Math.min(1, (openingProgress - 0.48) / 0.34);
        const fadeIn = Math.min(1, (openingProgress - 0.46) / 0.12);
        const fadeOut = openingProgress > 0.86 ? Math.max(0, 1 - (openingProgress - 0.86) / 0.14) : 1;
        updateScrollUnfold(unfoldT, fadeIn * fadeOut);
        scrollGroup.rotation.y = mouseCurrent.x * 0.09;
        scrollGroup.rotation.x = -mouseCurrent.y * 0.05;
      }
    }

    // 6. Gold Dust Particles
    if (particleUniforms) {
      particleUniforms.uTime.value = elapsed;
      particleUniforms.uMouse.value.set(mouseCurrent.x, mouseCurrent.y);
      burstBoost = Math.max(0, burstBoost - dt * 0.85);
      particleUniforms.uBurst.value = burstBoost;
    }

    // Update DOM depth-parallax layers smoothly
    document.querySelectorAll(".parallax-layer").forEach((el) => {
      const depth = parseFloat(el.dataset.depth || "0.25");
      el.style.transform = `translate3d(${(mouseCurrent.x * depth * -34).toFixed(1)}px, ${(mouseCurrent.y * depth * 22).toFixed(1)}px, 0)`;
    });

    renderer.render(scene, camera);
  }

  global.PichwaiScene3D = {
    init,
    replayOpening: startOpeningSequence,
    skipOpening: completeOpeningImmediate,
    setScrollProgress,
    triggerGoldBurst
  };
})(window);
