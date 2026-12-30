"use client";

import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, Environment, Html, OrbitControls, useGLTF } from "@react-three/drei";
import { Bloom, EffectComposer, N8AO, SMAA, ToneMapping, Vignette } from "@react-three/postprocessing";
import { ToneMappingMode } from "postprocessing";
import { Suspense, useEffect, useMemo, useRef, type RefObject } from "react";

export const MODEL_URL = "/models/daepl-story.glb";
const DRACO = "/draco/";
const HDRI = "/hdri/studio.hdr";

const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
const smooth = (x: number) => { const t = clamp01(x); return t * t * (3 - 2 * t); };
const seg = (t: number, a: number, b: number) => smooth((t - a) / (b - a));
type Std = THREE.MeshStandardMaterial;

/* ---------------------------------------------------------------- model */

function prepareMaterials(materials: Record<string, THREE.Material>) {
  for (const [name, mat] of Object.entries(materials)) {
    const m = mat as Std;
    if (!("emissive" in m)) continue;
    m.envMapIntensity = 1.15;
    if (name.startsWith("wire_")) { m.emissive = m.color.clone(); m.emissiveIntensity = 0; }
    else if (name.startsWith("led_")) { m.emissive = new THREE.Color("#3dff8a"); m.emissiveIntensity = 0; }
    else if (name === "screen") { m.emissive = new THREE.Color("#2f8bff"); m.emissiveIntensity = 0.15; }
    else if (name === "screen_machine") { m.emissive = new THREE.Color("#3a44ff"); m.emissiveIntensity = 0.9; }
    else if (name === "screen_lines") { m.emissive = new THREE.Color("#eef2ff"); m.emissiveIntensity = 0.9; }
    else if (name === "work_lamp") { m.emissive = new THREE.Color("#ffd9a0"); m.emissiveIntensity = 4; }
    else if (name === "lens") { m.transparent = true; m.opacity = 0.14; m.depthWrite = false; m.envMapIntensity = 2.2; }
    else if (name === "chrome") m.envMapIntensity = 1.5;
  }
}

/** Loads the Blender GLB, clones it for this canvas and indexes every node by name with its authored position. */
function useStoryModel() {
  const gltf = useGLTF(MODEL_URL, DRACO) as unknown as { scene: THREE.Group; materials: Record<string, THREE.Material> };
  const model = useMemo(() => {
    prepareMaterials(gltf.materials);
    const root = gltf.scene.clone(true);
    const node: Record<string, THREE.Object3D> = {};
    const base: Record<string, THREE.Vector3> = {};
    root.traverse((o) => { if (o.name && !node[o.name]) { node[o.name] = o; base[o.name] = o.position.clone(); } });
    // Tape and clips fade in during assembly — give them their own transparent materials.
    const fade: Std[] = [];
    for (const name of ["tape", "clips"]) {
      node[name]?.traverse((o) => {
        const mesh = o as THREE.Mesh;
        if (!mesh.isMesh) return;
        const m = (mesh.material as Std).clone();
        m.transparent = true;
        mesh.material = m;
        fade.push(m);
      });
    }
    return { root, node, base, fade, mats: gltf.materials as Record<string, Std> };
  }, [gltf]);
  return model;
}

const WIRES = ["red", "black", "orange", "yellow", "green", "blue", "white"];

function Lights() {
  return (
    <>
      <Environment files={HDRI} environmentIntensity={1} />
      <directionalLight position={[4, 6, 5]} intensity={0.9} />
      <directionalLight position={[-4, 3, -5]} intensity={0.6} color="#ffd2ad" />
    </>
  );
}

/** Screen-space radial gradient behind the models (matches the page navy). */
function Backdrop({ inner = "#1a4176", outer = "#0a1c36" }: { inner?: string; outer?: string }) {
  const { scene } = useThree();
  useEffect(() => {
    const c = document.createElement("canvas");
    c.width = c.height = 512;
    const g = c.getContext("2d")!;
    const grad = g.createRadialGradient(256, 240, 0, 256, 256, 360);
    // Colour-option previews (?palette=…) repaint the 3D backdrop from the page tokens.
    const root = document.documentElement;
    const css = root.dataset.palette ? getComputedStyle(root) : null;
    grad.addColorStop(0, css?.getPropertyValue("--deep-lift").trim() || inner);
    grad.addColorStop(1, css?.getPropertyValue("--deep").trim() || outer);
    g.fillStyle = grad;
    g.fillRect(0, 0, 512, 512);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    scene.background = tex;
    return () => { scene.background = null; tex.dispose(); };
  }, [scene, inner, outer]);
  return null;
}

/** Ambient occlusion, bloom on emissive parts, filmic (AgX) tone mapping. Lighter on small screens. */
function Effects() {
  const { size } = useThree();
  if (size.width < 700) {
    return (
      <EffectComposer multisampling={0}>
        <SMAA />
        <Bloom mipmapBlur luminanceThreshold={1} intensity={0.8} />
        <ToneMapping mode={ToneMappingMode.AGX} />
      </EffectComposer>
    );
  }
  return (
    <EffectComposer multisampling={4}>
      <N8AO halfRes aoRadius={0.5} intensity={2.4} distanceFalloff={0.5} />
      <SMAA />
      <Bloom mipmapBlur luminanceThreshold={1} luminanceSmoothing={0.25} intensity={0.9} />
      <ToneMapping mode={ToneMappingMode.AGX} />
      <Vignette offset={0.32} darkness={0.42} />
    </EffectComposer>
  );
}

/** Soft additive glow texture, generated once in the browser. */
function glowTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const g = c.getContext("2d")!;
  const grad = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  grad.addColorStop(0, "rgba(255,244,214,1)");
  grad.addColorStop(0.35, "rgba(255,226,160,.45)");
  grad.addColorStop(1, "rgba(255,210,130,0)");
  g.fillStyle = grad;
  g.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

const TR: [number, number][] = [[-1.62, 0], [-0.9, 0.12], [-0.4, 0.05], [0.5, -0.06], [1.0, -0.1], [1.62, 0]];
const B1: [number, number][] = [[-0.5, 0.45], [-0.75, 0.98]];
const B2: [number, number][] = [[0.65, -0.45], [0.95, -0.95]];
const ROUTES: Record<string, [number, number][]> = {
  red: TR, black: TR, orange: TR,
  yellow: [...TR.slice(0, 3), ...B1],
  green: [TR[5], TR[4], TR[3], TR[2], ...B1],
  blue: [...TR.slice(0, 4), ...B2],
  white: [...TR.slice(0, 4), ...B2],
};
function along(path: [number, number][], t: number, out: THREE.Vector3) {
  const lens = path.slice(1).map((p, i) => Math.hypot(p[0] - path[i][0], p[1] - path[i][1]));
  let d = clamp01(t) * lens.reduce((a, b) => a + b, 0);
  for (let i = 0; i < lens.length; i++) {
    if (d <= lens[i] || i === lens.length - 1) {
      const f = lens[i] ? Math.min(1, d / lens[i]) : 0;
      return out.set(path[i][0] + (path[i + 1][0] - path[i][0]) * f, path[i][1] + (path[i + 1][1] - path[i][1]) * f, 0.02);
    }
    d -= lens[i];
  }
  return out;
}
const WIRE_HEX: Record<string, string> = { red: "#ff4a52", black: "#9fb3c8", orange: "#ff9a4a", yellow: "#ffd84a", green: "#3dff8a", blue: "#4a9bff", white: "#ffffff" };

/** A glowing pulse per circuit that runs the wire path (visible through the tape). */
function Signals({ groupRef, glow }: { groupRef: RefObject<THREE.Group | null>; glow: THREE.Texture }) {
  const mats = useMemo(() => WIRES.map((w) => new THREE.SpriteMaterial({ map: glow, color: new THREE.Color(WIRE_HEX[w]).multiplyScalar(2.5), blending: THREE.AdditiveBlending, depthTest: false, depthWrite: false, transparent: true, opacity: 0 })), [glow]);
  return (
    <group ref={groupRef} visible={false}>
      {mats.map((m, i) => <sprite key={WIRES[i]} material={m} scale={[0.32, 0.32, 1]} renderOrder={10} />)}
    </group>
  );
}

/* ---------------------------------------------------------------- story (scroll-driven) */

export type StoryInput = { yaw: number; pitch: number; dragging: boolean };

// [camera position, look-at target] per chapter, three.js coords (Blender X, Z, -Y)
const POSES: [number, number, number][][] = [
  [[3.2, 2.0, 7.9], [0.02, -0.08, 0.1]],
  [[-1.6, 2.5, 7.6], [-0.4, -0.1, 0]],
  [[0.9, 1.3, 6.6], [0.05, 0.05, 0]],
  [[1.3, 1.0, 3.3], [0.05, 0.1, 0]],
  [[0.5, 4.5, 6.6], [0, -0.45, 0.05]],
];
const GROUPS: [string, number, number][] = [["ch_press", 0, 1], ["ch_cut", 1, 2], ["ch_machine", 2, 3], ["ch_crimp", 3, 4], ["ch_assemble", 4, 5]];
const FADE = 0.16;

function StoryRig({ progress, input, onReady }: { progress: RefObject<number>; input: RefObject<StoryInput>; onReady?: () => void }) {
  const { root, node, base, fade, mats } = useStoryModel();
  const { camera, size } = useThree();
  const cur = useRef(progress.current ?? 0);
  const shadow = useRef<THREE.Group>(null);
  const tmp = useMemo(() => ({ t0: new THREE.Vector3(), t1: new THREE.Vector3(), v: new THREE.Vector3(), s0: new THREE.Spherical(), s1: new THREE.Spherical() }), []);

  useEffect(() => { node.ch_harness.visible = false; onReady?.(); }, [node, onReady]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const target = progress.current ?? 0;
    cur.current += (target - cur.current) * Math.min(1, dt * 4.5);
    const p = cur.current;
    const time = state.clock.elapsedTime;
    const n = (k: string) => node[k];
    const b = (k: string) => base[k];
    const local = (k: number) => clamp01(p - k);

    for (const [name, a, z] of GROUPS) {
      const g = n(name);
      if (!g) continue;
      const pr = (a === 0 ? 1 : smooth((p - a) / FADE)) * (z === POSES.length ? 1 : 1 - smooth((p - (z - FADE)) / FADE));
      g.visible = pr > 0.002;
      g.scale.setScalar(0.6 + 0.4 * pr);
      g.rotation.y = (1 - pr) * (p < a + 0.5 ? -0.8 : 0.8);
    }

    // 01 power press: flywheel turns, blank goes under the die, ram strikes, formed part goes out to the crate
    if (n("ch_press").visible) {
      const cycle = time * 0.42;
      const c = cycle % 1;
      const down = c < 0.3 ? 0 : c < 0.4 ? smooth((c - 0.3) / 0.1) : c < 0.46 ? 1 : c < 0.62 ? 1 - smooth((c - 0.46) / 0.16) : 0;
      n("p_fly").rotation.x = time * 2.6;
      n("p_ram").position.y = b("p_ram").y + 0.22 * (1 - down);
      const blank = n("p_blank"), formed = n("p_formed");
      const feed = seg(c, 0.02, 0.24), out = seg(c, 0.64, 0.8);
      blank.visible = c < 0.42;
      blank.position.copy(b("p_blank"));
      blank.position.x -= 0.75 * (1 - feed);
      blank.position.z += 0.25 * (1 - feed);
      formed.visible = c >= 0.42 && c < 0.96;
      formed.position.copy(b("p_formed"));
      const fall = c > 0.8 ? Math.min(1, ((c - 0.8) / 0.16) ** 2) : 0;
      formed.position.x += 1.05 * out;
      formed.position.z += 0.55 * out;
      formed.position.y += 0.12 * Math.sin(Math.PI * out) - 1.0 * fall;
    }
    // 02 bench cutter: rollers feed the wire, blade closes, the cut leads slide off into the box
    if (n("ch_cut").visible) {
      const cycle = time * 0.55;
      const c = cycle % 1;
      const feed = smooth(c / 0.45);
      const turn = (Math.floor(cycle) + feed) * 3.2;
      n("c_roll_a").rotation.z = n("c_roll_c").rotation.z = -turn;
      n("c_roll_b").rotation.z = n("c_roll_d").rotation.z = turn;
      n("c_coil").rotation.y = turn * 0.3;
      const chop = c < 0.48 ? 0 : c < 0.56 ? smooth((c - 0.48) / 0.08) : c < 0.66 ? 1 - smooth((c - 0.56) / 0.1) : 0;
      n("c_blade").position.y = b("c_blade").y + 0.07 * (1 - chop);
      const lead = n("c_lead");
      const away = seg(c, 0.64, 0.8);
      const fall = c > 0.78 ? Math.min(1, ((c - 0.78) / 0.16) ** 2) : 0;
      lead.visible = c < 0.95;
      lead.position.copy(b("c_lead"));
      lead.position.x += -0.8 * (1 - feed) + 1.1 * away;
      lead.position.y -= 0.72 * fall;
    }
    // 03 cutting, stripping & crimping machine: runs continuously, one wire per cycle
    if (n("ch_machine").visible) {
      const cycle = time * 0.75;
      const c = cycle % 1;
      const stroke = c < 0.16 ? smooth(c / 0.16) : c < 0.32 ? 1 - smooth((c - 0.16) / 0.16) : 0;
      n("m_ram").position.y = b("m_ram").y - 0.12 * stroke;
      // terminal chain and reel index by one terminal after each crimp
      const index = c > 0.4 ? smooth((c - 0.4) / 0.3) : 0;
      n("m_chain").rotation.x = 0.0384 * index;
      n("m_chain2").position.copy(b("m_chain2"));
      n("m_chain2").translateY(-0.0587 * index);
      n("m_reel").rotation.x = (Math.floor(cycle) + index) * 0.12;
      // feed rollers push the next wire in while the finished one is swung out and dropped in the tray
      const feed = c > 0.78 ? smooth((c - 0.78) / 0.22) : 0;
      n("m_roll_top").rotation.z = -(Math.floor(cycle) + feed) * 2.4;
      n("m_roll_bot").rotation.z = (Math.floor(cycle) + feed) * 2.4;
      const cut = n("m_cut");
      const away = seg(c, 0.34, 0.54);
      const drop = c > 0.54 ? Math.min(1, ((c - 0.54) / 0.18) ** 2) : 0;
      cut.position.copy(b("m_cut"));
      if (c < 0.76) {
        cut.position.x -= 0.5 * away;
        cut.position.z += 0.35 * away;
        cut.position.y -= 0.42 * drop;
      } else cut.position.x += 0.6 * (1 - feed);
    }
    // 04 crimp close-up: wire slides in, ram strikes, wings close
    {
      const t = local(3);
      n("wire").position.x = b("wire").x - 1.3 * (1 - seg(t, 0.04, 0.34));
      const up = t < 0.4 ? 1 : t < 0.5 ? 1 - seg(t, 0.4, 0.5) : t < 0.6 ? 0 : seg(t, 0.6, 0.8);
      n("ram").position.y = b("ram").y + 0.5 * up;
      const closed = t >= 0.49;
      n("wings_open").visible = !closed;
      n("wings_closed").visible = closed;
    }
    // 05 connector assembly: crimped leads are pushed into the two connectors, then sleeve and boot go on
    {
      const t = local(4);
      for (let i = 0; i < 4; i++) {
        const q = 1 - seg(t, 0.06 + i * 0.09, 0.22 + i * 0.09);
        n("a_w" + i).position.x = b("a_w" + i).x + 0.7 * q;
        n("a_w" + i).position.y = b("a_w" + i).y + 0.12 * q;
      }
      for (let i = 0; i < 3; i++) {
        const q = 1 - seg(t, 0.36 + i * 0.09, 0.52 + i * 0.09);
        n("a_b" + i).position.x = b("a_b" + i).x - 0.7 * q;
        n("a_b" + i).position.y = b("a_b" + i).y + 0.12 * q;
      }
    }

    // camera: hold a pose through each chapter, glide (spherically) across chapter boundaries
    const k = Math.round(p);
    const d = p - k;
    let q = Math.abs(d) < 0.24 ? k - 1 + smooth((d + 0.24) / 0.48) : Math.floor(p);
    q = Math.min(POSES.length - 1, Math.max(0, q));
    const i0 = Math.floor(q), i1 = Math.min(POSES.length - 1, i0 + 1), f = q - i0;
    const { t0, t1, v, s0, s1 } = tmp;
    t0.fromArray(POSES[i0][1]);
    t1.fromArray(POSES[i1][1]);
    s0.setFromVector3(v.fromArray(POSES[i0][0]).sub(t0));
    s1.setFromVector3(v.fromArray(POSES[i1][0]).sub(t1));
    let dTheta = s1.theta - s0.theta;
    if (dTheta > Math.PI) dTheta -= Math.PI * 2;
    if (dTheta < -Math.PI) dTheta += Math.PI * 2;
    const inp = input.current;
    if (inp && !inp.dragging) { inp.yaw *= Math.exp(-dt * 1.2); inp.pitch *= Math.exp(-dt * 1.2); }
    const aspect = size.width / Math.max(1, size.height);
    const fit = Math.max(1, 1.2 / aspect);
    const radius = (s0.radius + (s1.radius - s0.radius) * f) * fit;
    const phi = Math.min(2.6, Math.max(0.35, s0.phi + (s1.phi - s0.phi) * f - (inp?.pitch ?? 0)));
    const theta = s0.theta + dTheta * f + (inp?.yaw ?? 0) + Math.sin(time * 0.25) * 0.04;
    t0.lerp(t1, f);
    v.setFromSphericalCoords(radius, phi, theta).add(t0);
    camera.position.copy(v);
    camera.lookAt(t0);
    // contact shadow follows the bottom of the current model
    if (shadow.current) {
      const ys = [-1.56, -0.97, -1.19, -0.58, -0.6];
      const y = ys[Math.min(ys.length - 1, Math.round(Math.max(0, p - 0.5)))];
      shadow.current.position.y += (y - shadow.current.position.y) * Math.min(1, dt * 4);
    }
  });

  return (
    <>
      <primitive object={root} />
      {size.width >= 700 && <group ref={shadow} position-y={-1.56}><ContactShadows frames={Infinity} opacity={0.55} scale={9} blur={2.6} far={2.4} resolution={512} color="#000a18" /></group>}
    </>
  );
}

export function StoryCanvas({ progress, input, running, onReady }: { progress: RefObject<number>; input: RefObject<StoryInput>; running: boolean; onReady?: () => void }) {
  return (
    <Canvas flat frameloop={running ? "always" : "never"} dpr={[1, 1.6]} camera={{ fov: 30, near: 0.1, far: 60, position: [2, 2, 5] }} gl={{ antialias: false, powerPreference: "high-performance" }}>
      <Backdrop />
      <Lights />
      <Suspense fallback={null}>
        <StoryRig progress={progress} input={input} onReady={onReady} />
        <Effects />
      </Suspense>
    </Canvas>
  );
}

/* ---------------------------------------------------------------- interactive harness (home page) */

export type Hotspot = { node: string; title: string; text: string; pos: [number, number, number] };

function HarnessRig({ hotspots, active, onSelect, testStart, onReady }: { hotspots: Hotspot[]; active: number | null; onSelect: (i: number | null) => void; testStart: number; onReady?: () => void }) {
  const { root, node, base, fade, mats } = useStoryModel();
  const group = useRef<THREE.Group>(null);
  const signals = useRef<THREE.Group>(null);
  const glowTex = useMemo(() => glowTexture(), []);
  const { size, camera } = useThree();

  useEffect(() => {
    for (const k of ["ch_press", "ch_cut", "ch_machine", "ch_crimp", "ch_assemble"]) if (node[k]) node[k].visible = false;
    const h = node.ch_harness;
    h.visible = true;
    h.scale.setScalar(1);
    h.rotation.set(0, 0, 0);
    for (const [k, v] of Object.entries(base)) if (k.startsWith("w_") || k.startsWith("conn_")) node[k].position.copy(v);
    node.tape.visible = node.clips.visible = true;
    fade.forEach((m) => { m.opacity = 1; m.depthWrite = true; });
    onReady?.();
  }, [node, base, fade, onReady]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const time = state.clock.elapsedTime;
    if (group.current) {
      const targetY = active === null ? Math.sin(time * 0.35) * 0.3 : 0;
      group.current.rotation.y += (targetY - group.current.rotation.y) * Math.min(1, dt * 2);
    }
    const aspect = size.width / Math.max(1, size.height);
    (camera as THREE.PerspectiveCamera).zoom = Math.min(1, aspect / 1.15);
    camera.updateProjectionMatrix();
    // "Run circuit test": wires light in sequence over ~2.4 s
    const t = testStart ? (performance.now() - testStart) / 2400 : -1;
    const slot = 0.8 / WIRES.length;
    if (signals.current) {
      signals.current.visible = t > 0 && t < 1.2;
      signals.current.children.forEach((c, i) => {
        const x = (t - i * slot) / (slot * 2.2);
        const sp = c as THREE.Sprite;
        (sp.material as THREE.SpriteMaterial).opacity = x > 0 && x < 1 ? Math.sin(x * Math.PI) : 0;
        along(ROUTES[WIRES[i]], x, sp.position);
      });
    }
    WIRES.forEach((w, i) => {
      const m = mats["wire_" + w];
      if (!m) return;
      const x = (t - i * slot) / (slot * 1.8);
      const done = t > 1 && t < 1.5 ? 0.6 * (1 - (t - 1) / 0.5) : 0;
      m.emissiveIntensity = x > 0 && x < 1 ? Math.sin(x * Math.PI) * 1.8 : done;
    });
  });

  return (
    <group ref={group}>
      <primitive object={root} />
      <Signals groupRef={signals} glow={glowTex} />
      {hotspots.map((h, i) => (
        <Html key={h.node} position={h.pos} center zIndexRange={[5, 0]}>
          <button type="button" className={`hotspot${active === i ? " is-active" : ""}`} aria-label={h.title} aria-pressed={active === i} onClick={() => onSelect(active === i ? null : i)}>
            <span>{i + 1}</span>
          </button>
        </Html>
      ))}
    </group>
  );
}

export function HarnessCanvas(props: { hotspots: Hotspot[]; active: number | null; onSelect: (i: number | null) => void; testStart: number; running: boolean; onReady?: () => void }) {
  const { running, ...rest } = props;
  return (
    <Canvas flat frameloop={running ? "always" : "never"} dpr={[1, 1.6]} camera={{ fov: 30, near: 0.1, far: 60, position: [0, 0.9, 6.2] }} gl={{ antialias: false }}>
      <Backdrop inner="#1b4378" outer="#0b1f3a" />
      <Lights />
      <Suspense fallback={null}>
        <HarnessRig {...rest} />
        <ContactShadows position-y={-1.25} opacity={0.5} scale={8} blur={2.6} far={2.5} resolution={512} color="#000a18" />
        <Effects />
      </Suspense>
      <OrbitControls enableZoom={false} enablePan={false} minPolarAngle={0.9} maxPolarAngle={2.1} minAzimuthAngle={-1.1} maxAzimuthAngle={1.1} rotateSpeed={0.6} />
    </Canvas>
  );
}

export function preloadStoryModel() {
  useGLTF.preload(MODEL_URL, DRACO);
}
