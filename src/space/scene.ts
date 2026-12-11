import * as THREE from "three";
import { PLANETS, SUN_RADIUS, texturePath, type PlanetDef } from "./planets";

export type SlideLayout = "side" | "deck";

export type SpaceSceneOptions = {
  dir: "ltr" | "rtl";
  reducedMotion: boolean;
  mobile: boolean;
  /** 0–1 while the surface maps load. */
  onProgress(p: number): void;
  /** The Sun, sky and planets have their maps (or gave up trying). */
  onReady(): void;
  /** Pointer over a planet on the home slide: its slide (0 = the Sun), or null. */
  onPlanetHover(slide: number | null, x: number, y: number): void;
  onPlanetClick(slide: number): void;
};

export type SpaceScene = {
  setSlide(i: number, layout: SlideLayout): void;
  /** The intro is over: sweep the camera in from deep space. */
  reveal(): void;
  dispose(): void;
};

type Planet = PlanetDef & {
  holder: THREE.Group;
  surface: THREE.Mesh;
  clouds?: THREE.Mesh;
  moon?: THREE.Mesh;
  orbit: THREE.Line<THREE.BufferGeometry, THREE.LineBasicMaterial>;
  angle: number;
};

/** Elements the pointer can be over without touching a planet behind them. */
const UI = "a,button,[data-ui]";

export function createSpaceScene(canvas: HTMLCanvasElement, fxCanvas: HTMLCanvasElement, opts: SpaceSceneOptions): SpaceScene {
  const { mobile, reducedMotion } = opts;
  const side = opts.dir === "rtl" ? -1 : 1;

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: !mobile, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(devicePixelRatio, mobile ? 1.5 : 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 5000);

  /* ---- loading: progress for the loader, ready once everything has arrived or failed ---- */
  const manager = new THREE.LoadingManager();
  let ready = false, revealed = false;
  const finish = () => {
    if (ready) return;
    ready = true;
    opts.onProgress(1);
    opts.onReady();
  };
  manager.onProgress = (_url, loaded, total) => opts.onProgress(loaded / total);
  manager.onLoad = finish;
  manager.onError = () => {}; // a missing map leaves that surface plain; the scene carries on
  const loader = new THREE.TextureLoader(manager);
  const textures: THREE.Texture[] = [];
  const tex = (name: string, color = true) => {
    const t = loader.load(texturePath(name));
    if (color) t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
    textures.push(t);
    return t;
  };

  /* ---- the night sky: Milky Way and twinkling stars ---- */
  const sky = new THREE.Mesh(
    new THREE.SphereGeometry(2400, 64, 32),
    new THREE.MeshBasicMaterial({ map: tex(mobile ? "sky-2k.jpg" : "sky.jpg"), side: THREE.BackSide, color: new THREE.Color(0.75, 0.72, 0.75) }),
  );
  sky.rotation.set(1.1, 2.2, 0.9);
  scene.add(sky);

  const starCount = mobile ? 1200 : 3000;
  const pos = new Float32Array(starCount * 3), size = new Float32Array(starCount), phase = new Float32Array(starCount), tint = new Float32Array(starCount * 3);
  const palette = [[1, 0.97, 0.92], [1, 0.86, 0.6], [0.85, 0.9, 1], [1, 0.73, 0.45]];
  for (let i = 0; i < starCount; i++) {
    const u = Math.random() * 2 - 1, th = Math.random() * Math.PI * 2, s = Math.sqrt(1 - u * u);
    pos.set([1800 * s * Math.cos(th), 1800 * u, 1800 * s * Math.sin(th)], i * 3);
    size[i] = 1 + Math.pow(Math.random(), 6) * 5;
    phase[i] = Math.random();
    tint.set(palette[Math.random() < 0.7 ? 0 : 1 + Math.floor(Math.random() * 3)], i * 3);
  }
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  starGeo.setAttribute("size", new THREE.BufferAttribute(size, 1));
  starGeo.setAttribute("phase", new THREE.BufferAttribute(phase, 1));
  starGeo.setAttribute("tint", new THREE.BufferAttribute(tint, 3));
  const starMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: { time: { value: 0 }, pr: { value: renderer.getPixelRatio() } },
    vertexShader: /* glsl */ `attribute float size; attribute float phase; attribute vec3 tint; uniform float time; uniform float pr; varying vec3 vT; varying float vA;
      void main(){ vT = tint; float tw = 0.55 + 0.45 * sin(time * (0.8 + phase * 1.6) + phase * 6.283); vA = tw;
        gl_PointSize = size * pr * (0.75 + 0.45 * tw); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: /* glsl */ `varying vec3 vT; varying float vA;
      void main(){ float d = length(gl_PointCoord - 0.5); float a = smoothstep(0.5, 0.0, d); gl_FragColor = vec4(vT, a * a * vA); }`,
  });
  scene.add(new THREE.Points(starGeo, starMat));

  /* ---- the Sun: a slowly churning surface, darker at the edge, inside a breathing corona ---- */
  const sunMat = new THREE.ShaderMaterial({
    uniforms: { map: { value: tex("sun.jpg") }, time: { value: 0 } },
    vertexShader: /* glsl */ `varying vec2 vUv; varying vec3 vN; varying vec3 vV;
      void main(){ vUv = uv; vec4 w = modelMatrix * vec4(position, 1.0); vN = normalize(mat3(modelMatrix) * normal); vV = normalize(cameraPosition - w.xyz); gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: /* glsl */ `uniform sampler2D map; uniform float time; varying vec2 vUv; varying vec3 vN; varying vec3 vV;
      void main(){
        vec3 a = texture2D(map, vUv + vec2(time * 0.0016, 0.0)).rgb;
        vec3 b = texture2D(map, vUv * 1.7 + vec2(-time * 0.0011, time * 0.0006)).rgb;
        vec3 col = mix(a, b, 0.42) * vec3(1.9, 1.45, 1.05);
        float limb = pow(clamp(dot(vN, vV), 0.0, 1.0), 0.45);
        gl_FragColor = vec4(col * mix(0.5, 1.15, limb), 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
    toneMapped: true,
  });
  const sun = new THREE.Mesh(new THREE.SphereGeometry(SUN_RADIUS, 64, 64), sunMat);
  scene.add(sun);

  const glowCanvas = document.createElement("canvas");
  glowCanvas.width = glowCanvas.height = 256;
  const g = glowCanvas.getContext("2d")!;
  const grad = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  grad.addColorStop(0, "rgba(255,236,190,1)");
  grad.addColorStop(0.12, "rgba(255,186,8,.85)");
  grad.addColorStop(0.32, "rgba(232,93,4,.32)");
  grad.addColorStop(0.6, "rgba(157,2,8,.08)");
  grad.addColorStop(1, "rgba(0,0,0,0)");
  g.fillStyle = grad;
  g.fillRect(0, 0, 256, 256);
  const glowTex = new THREE.CanvasTexture(glowCanvas);
  glowTex.colorSpace = THREE.SRGBColorSpace;
  textures.push(glowTex);
  const corona = [
    { scale: 30, opacity: 1 },
    { scale: 80, opacity: 0.35 },
  ].map(({ scale, opacity }) => {
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity }));
    sprite.scale.setScalar(scale);
    scene.add(sprite);
    return { sprite, scale, opacity };
  });
  // full glow and light on the overview; softer up close, so planets near the Sun aren't washed out
  const SUN = { home: { glow: 1, light: 3.4 }, planet: { glow: 0.22, light: 2.5 } };
  const sunLight = new THREE.PointLight(0xfff0dd, SUN.home.light, 0, 0);
  scene.add(sunLight);
  let glow = 1;
  scene.add(new THREE.AmbientLight(0x1a0e0a, 0.08));

  /** A thin atmosphere that glows only on the side facing the Sun (at the origin). */
  const atmosphere = (radius: number, color: string, power = 3.5, strength = 1.3) =>
    new THREE.Mesh(
      new THREE.SphereGeometry(radius, 64, 64),
      new THREE.ShaderMaterial({
        side: THREE.BackSide,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: { tint: { value: new THREE.Color(color) } },
        vertexShader: /* glsl */ `varying vec3 vN; varying vec3 vW; void main(){ vN = normalize(mat3(modelMatrix) * normal); vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
        fragmentShader: /* glsl */ `uniform vec3 tint; varying vec3 vN; varying vec3 vW;
          void main(){ vec3 v = normalize(cameraPosition - vW); float rim = pow(clamp(1.0 - abs(dot(v, vN)), 0.0, 1.0), ${power.toFixed(1)});
            float lit = smoothstep(-0.3, 0.6, dot(vN, normalize(-vW))); gl_FragColor = vec4(tint * rim * lit * ${strength.toFixed(1)}, rim * lit); }`,
      }),
    );

  /* ---- planets ---- */
  const seg = mobile ? 64 : 96;
  const hits: THREE.Mesh[] = [];
  const planets: Planet[] = PLANETS.map((def, i) => {
    const holder = new THREE.Group(), body = new THREE.Group();
    body.rotation.z = def.tilt;
    holder.add(body);
    scene.add(holder);
    const surface = new THREE.Mesh(
      new THREE.SphereGeometry(def.r, seg, seg),
      new THREE.MeshStandardMaterial({ map: tex(`${def.key}.jpg`), bumpMap: def.bump ? tex(`${def.key}.jpg`, false) : null, bumpScale: 3, roughness: 1, metalness: 0 }),
    );
    body.add(surface);
    const p: Planet = { ...def, holder, surface, angle: i * 0.9 + 0.4, orbit: null! };

    if (def.key === "earth") {
      p.clouds = new THREE.Mesh(
        new THREE.SphereGeometry(def.r * 1.012, seg, seg),
        new THREE.MeshStandardMaterial({ alphaMap: tex("clouds.jpg", false), transparent: true, depthWrite: false, color: 0xffffff }),
      );
      body.add(p.clouds);
      p.moon = new THREE.Mesh(new THREE.SphereGeometry(0.27, 48, 48), new THREE.MeshStandardMaterial({ map: tex("moon.jpg"), roughness: 1 }));
      holder.add(p.moon);
    }
    if (def.air) holder.add(atmosphere(def.r * 1.055, def.air, def.key === "earth" ? 3.5 : 3.2, def.key === "earth" ? 1.6 : 1.2));
    if (def.rings) {
      const inner = def.r * 1.24, outer = def.r * 2.3, rg = new THREE.RingGeometry(inner, outer, 180, 1);
      const P = rg.attributes.position, UV = rg.attributes.uv, v = new THREE.Vector3();
      for (let k = 0; k < P.count; k++) {
        v.fromBufferAttribute(P, k);
        UV.setXY(k, (v.length() - inner) / (outer - inner), 0.5);
      }
      const ring = new THREE.Mesh(rg, new THREE.MeshStandardMaterial({ map: tex("rings.png"), side: THREE.DoubleSide, transparent: true, depthWrite: false, roughness: 1 }));
      ring.rotation.x = -Math.PI / 2;
      body.add(ring);
    }

    // a faint orbit line, like a planetarium chart
    const pts: THREE.Vector3[] = [];
    for (let k = 0; k <= 256; k++) {
      const a = (k / 256) * Math.PI * 2;
      pts.push(new THREE.Vector3(Math.cos(a) * def.d, 0, Math.sin(a) * def.d));
    }
    p.orbit = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: 0xffba08, transparent: true, opacity: 0.09 }));
    scene.add(p.orbit);

    // an invisible, slightly larger sphere so small planets are easy to point at
    const hit = new THREE.Mesh(new THREE.SphereGeometry(Math.max(def.r * 1.8, 1.6), 12, 12), new THREE.MeshBasicMaterial({ visible: false }));
    hit.userData.slide = def.slide;
    holder.add(hit);
    hits.push(hit);
    return p;
  });
  const sunHit = new THREE.Mesh(new THREE.SphereGeometry(SUN_RADIUS + 1, 12, 12), new THREE.MeshBasicMaterial({ visible: false }));
  sunHit.userData.slide = 0;
  scene.add(sunHit);
  hits.push(sunHit);

  /* ---- camera shots: the whole system on home, otherwise the slide's planet beside the content ---- */
  let slide = 0, layout: SlideLayout = "side", portrait = false;
  const Y = new THREE.Vector3(0, 1, 0);
  const camPos = new THREE.Vector3(30, 140, 300), camLook = new THREE.Vector3();
  const wantPos = new THREE.Vector3(), wantLook = new THREE.Vector3();
  const tmpRight = new THREE.Vector3(), tmpUp = new THREE.Vector3(), tmpFwd = new THREE.Vector3(), tmpOff = new THREE.Vector3();

  function shot() {
    if (slide === 0) {
      if (portrait) {
        wantPos.set(0, 70, 150);
        wantLook.set(0, -46, 0); // the Sun high up, the slide's content below it
      } else {
        wantPos.set(14 * side, 40, 96);
        wantLook.set(-18 * side, -3, 0);
      }
      return;
    }
    const p = planets.find((x) => x.slide === slide)!;
    const P = p.holder.position, r = p.rings ? p.r * 1.9 : p.r;
    tmpOff.copy(P).negate().normalize().applyAxisAngle(Y, 1.15); // 3/4 lit, the Sun off to one side
    const dist = portrait ? (p.rings ? 7.5 : 12) : p.rings ? 6.2 : 8.5;
    wantPos.copy(P).addScaledVector(tmpOff, r * dist).addScaledVector(Y, p.rings ? r * 3.1 : r * 0.9);
    tmpFwd.copy(P).sub(wantPos).normalize();
    tmpRight.crossVectors(tmpFwd, Y).normalize();
    tmpUp.crossVectors(tmpRight, tmpFwd);
    wantLook.copy(P);
    if (portrait) {
      wantLook.addScaledVector(tmpUp, -r * 2.6); // planet in the top part, content below it
    } else {
      const across = p.rings ? 1.75 : layout === "deck" ? 2.4 : 2.9;
      wantLook.addScaledVector(tmpRight, -r * across * side); // planet beside the content (mirrored in Arabic)
      if (layout === "deck") wantLook.addScaledVector(tmpUp, -r); // raised above the picture strip
    }
  }

  /* ---- shooting stars on a flat layer above the scene ---- */
  const fc = fxCanvas.getContext("2d")!;
  let streak: { x: number; y: number; v: number; life: number } | null = null;
  function drawFx() {
    fc.clearRect(0, 0, fxCanvas.width, fxCanvas.height);
    if (reducedMotion) return;
    if (!streak && Math.random() < 0.003) streak = { x: Math.random() * fxCanvas.width * 0.8, y: Math.random() * fxCanvas.height * 0.35, v: fxCanvas.width / 90, life: 1 };
    if (!streak) return;
    const x2 = streak.x - streak.v * 7, y2 = streak.y - streak.v * 2.6;
    const lg = fc.createLinearGradient(streak.x, streak.y, x2, y2);
    lg.addColorStop(0, `rgba(255,236,200,${streak.life})`);
    lg.addColorStop(1, "rgba(255,186,8,0)");
    fc.strokeStyle = lg;
    fc.lineWidth = 1.6 * devicePixelRatio;
    fc.beginPath();
    fc.moveTo(streak.x, streak.y);
    fc.lineTo(x2, y2);
    fc.stroke();
    streak.x += streak.v;
    streak.y += streak.v * 0.37;
    streak.life -= 0.022;
    if (streak.life <= 0) streak = null;
  }

  /* ---- pointer: parallax everywhere, planet hover and click on the home slide ---- */
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(-9, -9), parallax = new THREE.Vector2();
  let pointer = { x: -1, y: -1 }, hovered: number | null = null;
  const onMove = (e: PointerEvent) => {
    pointer = { x: e.clientX, y: e.clientY };
    ndc.set((e.clientX / innerWidth) * 2 - 1, -(e.clientY / innerHeight) * 2 + 1);
    if (e.pointerType === "mouse") parallax.set(e.clientX / innerWidth - 0.5, e.clientY / innerHeight - 0.5);
  };
  const onClick = (e: MouseEvent) => {
    if (hovered !== null && !(e.target as Element).closest?.(UI)) opts.onPlanetClick(hovered);
  };
  addEventListener("pointermove", onMove);
  addEventListener("click", onClick);

  function updateHover() {
    let next: number | null = null;
    if (slide === 0 && pointer.x >= 0) {
      const over = document.elementFromPoint(pointer.x, pointer.y);
      if (!over?.closest(UI)) {
        ray.setFromCamera(ndc, camera);
        const hit = ray.intersectObjects(hits, false)[0];
        next = hit ? (hit.object.userData.slide as number) : null;
      }
    }
    if (next !== hovered || next !== null) opts.onPlanetHover(next, pointer.x, pointer.y);
    hovered = next;
    for (const p of planets) p.orbit.material.opacity = hovered === p.slide ? 0.5 : 0.09;
    canvas.style.cursor = hovered !== null ? "pointer" : "";
  }

  /* ---- size ---- */
  function resize() {
    const w = innerWidth, h = innerHeight;
    portrait = w / h < 0.8;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.fov = portrait ? 55 : 38;
    camera.updateProjectionMatrix();
    fxCanvas.width = w * devicePixelRatio;
    fxCanvas.height = h * devicePixelRatio;
  }
  resize();
  addEventListener("resize", resize);

  /* ---- the loop ---- */
  const clock = new THREE.Clock();
  let t = 0;
  const camOffset = new THREE.Vector3();
  function frame() {
    const dt = Math.min(clock.getDelta(), 0.05);
    t += dt;
    if (!reducedMotion) starMat.uniforms.time.value = t;
    sunMat.uniforms.time.value = t;
    sun.rotation.y += dt * 0.02;
    const mood = slide === 0 ? SUN.home : SUN.planet, fade = reducedMotion ? 1 : 1 - Math.pow(0.2, dt);
    glow += (mood.glow - glow) * fade;
    sunLight.intensity += (mood.light - sunLight.intensity) * fade;
    corona.forEach(({ sprite, scale, opacity }, i) => {
      sprite.scale.setScalar(scale * (1 + (reducedMotion ? 0 : 0.03 * Math.sin(t * (0.7 + i * 0.4)))));
      sprite.material.opacity = opacity * glow;
    });
    for (const p of planets) {
      p.angle += dt * 0.035 * p.speed;
      p.holder.position.set(Math.cos(p.angle) * p.d, 0, Math.sin(p.angle) * p.d);
      p.surface.rotation.y += dt * 0.25;
      if (p.clouds) p.clouds.rotation.y += dt * 0.29;
      if (p.moon) p.moon.position.set(Math.cos(t * 0.4) * 2.2, 0.2, Math.sin(t * 0.4) * 2.2);
    }
    shot();
    // the camera waits far out until the maps arrive and the loader lifts; then it sweeps in
    const k = !(ready && revealed) ? 0 : reducedMotion ? 1 : 1 - Math.pow(0.12, dt);
    camPos.lerp(wantPos, k);
    camLook.lerp(wantLook, k);
    camOffset.set(parallax.x * 1.2, -parallax.y * 0.8, 0).multiplyScalar(slide === 0 ? 3 : 0.4);
    camera.position.copy(camPos).add(camOffset);
    camera.lookAt(camLook);
    updateHover();
    drawFx();
    renderer.render(scene, camera);
  }
  if (reducedMotion) camPos.set(0, 0, 0); // no sweep: the first ready frame cuts straight to the shot
  const run = () => renderer.setAnimationLoop(document.hidden ? null : frame);
  const onVisibility = () => {
    clock.getDelta(); // don't jump forward by the time spent hidden
    run();
  };
  document.addEventListener("visibilitychange", onVisibility);
  run();
  // a map that never answers must not keep the loader up for ever
  const giveUp = setTimeout(finish, 12000);

  return {
    reveal() {
      revealed = true;
    },
    setSlide(i, l) {
      slide = i;
      layout = l;
    },
    dispose() {
      clearTimeout(giveUp);
      renderer.setAnimationLoop(null);
      removeEventListener("pointermove", onMove);
      removeEventListener("click", onClick);
      removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);
      scene.traverse((o) => {
        const m = o as THREE.Mesh;
        m.geometry?.dispose();
        const mats = Array.isArray(m.material) ? m.material : m.material ? [m.material] : [];
        mats.forEach((mat) => mat.dispose());
      });
      textures.forEach((x) => x.dispose());
      renderer.dispose();
    },
  };
}
