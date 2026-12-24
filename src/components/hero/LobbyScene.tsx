"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";
import { frame, rig } from "./lobby-camera";
import { LOBBY_VERSION } from "./lobby-version";

/**
 * The lobby is real geometry. Its light was calculated in Blender and stored in one texture per group, so the browser
 * only has to draw it. Two things stay live because they depend on where you stand: the reflection in the marble floor,
 * and the highlights on steel and brass, which slide between baked viewpoints as you move.
 */
const DIR = "/hero/lobby";
const BAKED = ["wall", "ceiling", "plaster", "right", "decor", "palm", "left"] as const;
const TEXTURES = [...BAKED, "floor", "liftL", "liftC", "liftR", "liftM", "brassL", "brassR", "garden"] as const;
type TextureName = (typeof TEXTURES)[number];

const GLOW: Record<string, string> = { flame: "#fffaf0", led: "#fff1da", cove: "#fff4e2", spot: "#fffaf2", red: "#ff4a2c", ring: "#fff1dc" };

const bakedVertex = /* glsl */ `
  varying vec2 vUv; varying vec3 vWorld;
  void main() { vUv = uv; vec4 w = modelMatrix * vec4(position, 1.0); vWorld = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }
`;

function buildMaterials(tex: Record<TextureName, THREE.Texture>) {
  const lift = new THREE.ShaderMaterial({
    uniforms: { left: { value: tex.liftL }, centre: { value: tex.liftC }, right: { value: tex.liftR }, below: { value: tex.liftM }, side: { value: 0 }, mirrored: { value: 0 } },
    vertexShader: bakedVertex,
    fragmentShader: /* glsl */ `
      uniform sampler2D left; uniform sampler2D centre; uniform sampler2D right; uniform sampler2D below; uniform float side; uniform float mirrored; varying vec2 vUv;
      void main() {
        // the floor sees the steel from below, where it catches the bright ceiling
        vec3 steel = mix(texture2D(centre, vUv).rgb, side < 0.0 ? texture2D(left, vUv).rgb : texture2D(right, vUv).rgb, abs(side));
        gl_FragColor = vec4(mix(steel, texture2D(below, vUv).rgb, mirrored), 1.0);
      #include <colorspace_fragment>
      }`,
  });
  const brass = new THREE.ShaderMaterial({
    side: THREE.DoubleSide,
    uniforms: { left: { value: tex.brassL }, right: { value: tex.brassR }, side: { value: 0 } },
    vertexShader: bakedVertex,
    fragmentShader: /* glsl */ `
      uniform sampler2D left; uniform sampler2D right; uniform float side; varying vec2 vUv;
      void main() { gl_FragColor = vec4(mix(texture2D(left, vUv).rgb, texture2D(right, vUv).rgb, side * 0.5 + 0.5), 1.0);
      #include <colorspace_fragment>
      }`,
  });
  // Clear glass: almost nothing face on, a warm sheen where you look along it
  const glass = new THREE.ShaderMaterial({
    side: THREE.DoubleSide, transparent: true, depthWrite: false,
    vertexShader: bakedVertex,
    fragmentShader: /* glsl */ `
      varying vec3 vWorld;
      void main() {
        vec3 n = normalize(cross(dFdx(vWorld), dFdy(vWorld)));
        float edge = 1.0 - abs(dot(n, normalize(cameraPosition - vWorld)));
        bool pane = vWorld.x < -4.9; // the windows; everything else is a lamp glass
        float a = pane ? 0.015 + 0.30 * pow(edge, 5.0) : 0.05 + 0.60 * pow(edge, 3.0);
        gl_FragColor = vec4(pane ? vec3(0.62, 0.55, 0.44) : vec3(1.0, 0.86, 0.66), a);
        #include <colorspace_fragment>
      }`,
  });
  const floor = new THREE.ShaderMaterial({
    uniforms: { map: { value: tex.floor }, mirror: { value: null }, size: { value: new THREE.Vector2(1, 1) } },
    vertexShader: bakedVertex,
    fragmentShader: /* glsl */ `
      uniform sampler2D map; uniform sampler2D mirror; uniform vec2 size; varying vec2 vUv; varying vec3 vWorld;
      // The renderer's tone curve and its inverse, so reflected light is added as light and not as screen colour
      vec3 toLight(vec3 c) { c = clamp(c, 0.0, 0.975); return pow(0.4186 * c / (1.0 - c), vec3(0.78125)); }
      vec3 toScreen(vec3 l) { l = pow(l, vec3(1.28)); return l / (l + 0.4186); }
      void main() {
        vec3 stone = texture2D(map, vUv).rgb;
        vec3 view = normalize(cameraPosition - vWorld);
        float fresnel = 0.082 + 0.918 * pow(1.0 - clamp(view.y, 0.0, 1.0), 5.0);
        // polished, not wet: the veins scatter a little more light, and the blur stretches downwards as it does on real stone
        float grain = dot(stone, vec3(0.333));
        // no two slabs lie perfectly level, so reflections shift a little at every joint
        vec2 slab = floor(vec2(vWorld.x, vWorld.z - 0.35) / 1.25);
        vec2 tilt = fract(sin(vec2(dot(slab, vec2(12.99, 78.23)), dot(slab, vec2(39.35, 11.14)))) * 43758.5) - 0.5;
        vec2 at = gl_FragCoord.xy / size + tilt * vec2(0.0045, 0.0060); vec3 sum = vec3(0.0); float total = 0.0;
        for (int i = -4; i <= 4; i++) {
          float o = float(i), weight = exp(-o * o * 0.14);
          sum += toLight(textureLod(mirror, at + vec2(0.0, o * 0.0034), 1.1 + grain * 1.0).rgb) * weight; total += weight;
        }
        gl_FragColor = vec4(toScreen(toLight(stone) + sum / total * fresnel), 1.0);
        #include <colorspace_fragment>
      }`,
  });
  // The garden outside: a panorama far away, cropped to what the windows can show
  const garden = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    uniforms: { map: { value: tex.garden } },
    vertexShader: /* glsl */ `varying vec3 vDir;
      void main() { vec4 w = modelMatrix * vec4(position, 1.0); vDir = (w.xyz - cameraPosition) * vec3(1.0, sign(modelMatrix[1][1]), 1.0); gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: /* glsl */ `
      uniform sampler2D map; varying vec3 vDir;
      void main() {
        vec3 d = normalize(vDir);
        gl_FragColor = vec4(textureLod(map, vec2((degrees(atan(d.x, -d.z)) + 52.0) / 40.0, (30.0 - degrees(asin(d.y))) / 48.0), 0.0).rgb, 1.0);
        #include <colorspace_fragment>
      }`,
  });
  return { lift, brass, glass, floor, garden };
}

function Lobby({ model, tex, active, onView, onReady, onLost }: { model: THREE.Group; tex: Record<TextureName, THREE.Texture>; active: React.RefObject<boolean>; onView: (mx: number, my: number) => void; onReady: () => void; onLost: () => void }) {
  const { gl, scene, camera, size, invalidate } = useThree();
  const pointer = useRef({ x: 0, y: 0, mx: 0, my: 0 });
  const drawn = useRef(false);
  const uploaded = useRef(false);

  const world = useMemo(() => {
    const mats = buildMaterials(tex);
    const mirror = new THREE.WebGLRenderTarget(16, 16, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter });
    mats.floor.uniforms.mirror.value = mirror.texture;
    const room = new THREE.Group(); // everything the floor can reflect
    const floor = new THREE.Group();
    const add = (mesh: THREE.Mesh, material: THREE.Material) => {
      mesh.material = material;
      mesh.matrixAutoUpdate = false;
      mesh.updateMatrix();
      (material === mats.floor ? floor : room).add(mesh);
    };
    const meshes: THREE.Mesh[] = [];
    model.traverse((o) => { if ((o as THREE.Mesh).isMesh) meshes.push(o as THREE.Mesh); });
    for (const mesh of meshes) {
      const name = mesh.name || mesh.parent?.name || "";
      if (name === "floor") add(mesh, mats.floor);
      else if (name === "lift") add(mesh, mats.lift);
      else if (name === "brass") add(mesh, mats.brass);
      else if (name.startsWith("glass")) {
        mesh.renderOrder = 2;
        add(mesh, mats.glass);
      } else if (name.includes("-")) add(mesh, new THREE.MeshBasicMaterial({ color: GLOW[name.split("-")[1].split(/[._]/)[0]] ?? "#fff", side: THREE.DoubleSide }));
      else add(mesh, new THREE.MeshBasicMaterial({ map: tex[name as TextureName], side: THREE.DoubleSide }));
    }
    const sky = new THREE.Mesh(new THREE.SphereGeometry(60, 48, 24), mats.garden);
    sky.position.set(-5, 1.6, 4);
    room.add(sky);
    // The parts of the floor and lift nobody can see are left out of the model. Close the slivers that leaves at the lift's foot,
    // or the garden shows through: dark inside the shadow gap, marble (just below the real floor) around it.
    const patch = (group: THREE.Group, w: number, d: number, y: number, color: string) => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color }));
      m.position.set(0.12, y, 2.55);
      m.rotation.y = (24 * Math.PI) / 180;
      group.add(m);
    };
    patch(room, 2.01, 1.37, 0.001, "#0d0a07");
    patch(floor, 2.4, 1.8, -0.002, "#b59a7c");
    // Lamps that light the room from outside the picture. You never see them, but the polished floor does.
    const lamps = new THREE.Group();
    const lamp = (w: number, h: number, x: number, y: number, z: number, ry: number, color: string) => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide }));
      m.position.set(x, y, z);
      m.rotation.y = ry;
      lamps.add(m);
    };
    lamp(8, 4, -5.5, 2.3, 4.6, Math.PI / 2, "#ecebe6"); // daylight beyond the windows
    lamp(1.28, 0.05, 4.24, 0.07, 2.27, 0, "#fff6ea"); // strip under the console
    room.add(lamps);
    return { mats, mirror, room, floor, lamps };
  }, [model, tex]);

  useEffect(() => {
    const p = pointer.current;
    const move = (e: PointerEvent) => {
      if (!active.current) return;
      const soft = e.pointerType === "touch" || innerWidth < 1100 ? 0.55 : 1; // gentler on tablets
      p.x = ((e.clientX / innerWidth) * 2 - 1) * soft;
      p.y = (1 - (e.clientY / innerHeight) * 2) * soft;
      invalidate();
    };
    const rest = () => { p.x = p.y = 0; invalidate(); };
    window.addEventListener("pointermove", move, { passive: true });
    const lift = (e: PointerEvent) => { if (e.pointerType === "touch") rest(); };
    window.addEventListener("pointerup", lift);
    window.addEventListener("pointercancel", lift);
    document.documentElement.addEventListener("pointerleave", rest);
    return () => { window.removeEventListener("pointermove", move); window.removeEventListener("pointerup", lift); window.removeEventListener("pointercancel", lift); document.documentElement.removeEventListener("pointerleave", rest); };
  }, [active, invalidate]);

  // Hand the textures to the graphics card one per frame, so the page never stalls, then draw
  useEffect(() => {
    let id = 0, gone = false;
    const queue = Object.values(tex);
    const next = () => {
      const t = queue.pop();
      if (t) gl.initTexture(t);
      else {
        // Build the shaders in the background too, for the mirror and for the screen
        gl.setRenderTarget(world.mirror);
        const forMirror = gl.compileAsync(scene, camera);
        gl.setRenderTarget(null);
        Promise.all([forMirror, gl.compileAsync(scene, camera)]).then(() => { if (!gone) { uploaded.current = true; invalidate(); } });
        return;
      }
      id = requestAnimationFrame(next);
    };
    id = requestAnimationFrame(next);
    const lost = () => onLost();
    gl.domElement.addEventListener("webglcontextlost", lost);
    return () => { gone = true; cancelAnimationFrame(id); gl.domElement.removeEventListener("webglcontextlost", lost); };
  }, [gl, scene, camera, world, tex, invalidate, onLost]);

  useEffect(() => () => {
    world.mirror.dispose();
    [world.room, world.floor].forEach((g) => g.traverse((o) => { const m = o as THREE.Mesh; if (m.isMesh) { m.geometry.dispose(); (m.material as THREE.Material).dispose(); } }));
    Object.values(tex).forEach((t) => t.dispose());
  }, [world, tex]);

  // Priority 1: we draw ourselves, and only when something has moved
  useFrame((_, delta) => {
    if (!uploaded.current) return;
    const p = pointer.current, k = 1 - Math.exp(-Math.min(delta, 0.05) * 3.4);
    p.mx += (p.x - p.mx) * k;
    p.my += (p.y - p.my) * k;
    const moving = Math.abs(p.x - p.mx) + Math.abs(p.y - p.my) > 0.0008;
    if (!moving) { p.mx = p.x; p.my = p.y; }

    const r = rig(p.mx, p.my), f = frame(size.width, size.height), cam = camera as THREE.PerspectiveCamera;
    cam.position.set(r.x, r.z, -r.y);
    cam.rotation.set(0, r.yaw, 0);
    cam.fov = r.vfov;
    cam.aspect = f.fullW / f.fullH;
    cam.setViewOffset(f.fullW, f.fullH, f.left, f.top - r.shift * f.fullH, size.width, size.height);
    world.mats.lift.uniforms.side.value = world.mats.brass.uniforms.side.value = THREE.MathUtils.clamp(p.mx, -1, 1);

    // The floor mirror: the same view of the room turned upside down, at half size
    const buffer = gl.getDrawingBufferSize(world.mats.floor.uniforms.size.value as THREE.Vector2);
    const mw = Math.ceil(buffer.x / 2), mh = Math.ceil(buffer.y / 2);
    if (world.mirror.width !== mw || world.mirror.height !== mh) world.mirror.setSize(mw, mh);
    world.floor.visible = false;
    world.lamps.visible = true;
    world.room.scale.y = -1;
    world.mats.lift.uniforms.mirrored.value = 1;
    gl.setRenderTarget(world.mirror);
    gl.render(scene, cam);
    gl.setRenderTarget(null);
    world.room.scale.y = 1;
    world.mats.lift.uniforms.mirrored.value = 0;
    world.floor.visible = true;
    world.lamps.visible = false;
    gl.render(scene, cam);

    onView(p.mx, p.my);
    if (!drawn.current) { drawn.current = true; onReady(); }
    if (moving) invalidate();
  }, 1);

  return (
    <>
      <primitive object={world.room} dispose={null} />
      <primitive object={world.floor} dispose={null} />
    </>
  );
}

export default function LobbyScene({ active, onView, onReady, onLost }: { active: React.RefObject<boolean>; onView: (mx: number, my: number) => void; onReady: () => void; onLost: () => void }) {
  const [assets, setAssets] = useState<{ model: THREE.Group; tex: Record<TextureName, THREE.Texture> } | null>(null);

  useEffect(() => {
    let cancelled = false;
    // Half-size textures for tablets and smaller laptops
    const set = innerWidth * Math.min(devicePixelRatio, 1.5) < 1500 || matchMedia("(pointer: coarse)").matches ? "half" : "full";
    const loader = new THREE.ImageBitmapLoader().setOptions({ imageOrientation: "none", premultiplyAlpha: "none", colorSpaceConversion: "none" });
    const texture = async (name: TextureName) => {
      const t = new THREE.Texture(await loader.loadAsync(`${DIR}/${set}/${name}.webp?v=${LOBBY_VERSION}`));
      t.flipY = false;
      t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = name === "floor" || name === "right" ? 8 : 4;
      t.needsUpdate = true;
      t.onUpdate = () => { (t.image as ImageBitmap).close(); t.onUpdate = null; }; // the card has its own copy now
      return [name, t] as const;
    };
    const gltf = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).loadAsync(`${DIR}/lobby.glb?v=${LOBBY_VERSION}`);
    Promise.all([gltf, Promise.all(TEXTURES.map(texture))])
      .then(([g, list]) => {
        if (cancelled) return list.forEach(([, t]) => t.dispose());
        setAssets({ model: g.scene, tex: Object.fromEntries(list) as Record<TextureName, THREE.Texture> });
      })
      .catch(() => {}); // the still image stays in place
    return () => { cancelled = true; };
  }, []);

  if (!assets) return null;
  return (
    <Canvas flat frameloop="demand" dpr={[1, 1.5]} gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }} camera={{ near: 0.1, far: 120 }} aria-hidden="true">
      <Lobby {...assets} active={active} onView={onView} onReady={onReady} onLost={onLost} />
    </Canvas>
  );
}
