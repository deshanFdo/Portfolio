"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import type { ProjectRarity } from "./portfolioData";

interface FortniteCanvas3DProps {
  mode: "pedestal" | "item";
  itemId?: string;
  rarity?: ProjectRarity;
  fallbackSrc: string;
  alt: string;
  className?: string;
}

const RARITY_HEX: Record<ProjectRarity, number> = {
  Mythic: 0xffd426,
  Legendary: 0xfb923c,
  Epic: 0xc084fc,
  Rare: 0x38bdf8,
};

function buildPedestalCharacter(): {
  root: THREE.Group;
  rings: THREE.Mesh[];
  particles: THREE.Points;
  wristHolo: THREE.Mesh;
  leftArm: THREE.Group;
  rightArm: THREE.Group;
  torso: THREE.Group;
} {
  const root = new THREE.Group();
  const rings: THREE.Mesh[] = [];

  // Glowing Holo-Pedestal Disk
  const baseMat = new THREE.MeshStandardMaterial({
    color: 0x0b1437,
    metalness: 0.75,
    roughness: 0.25,
  });
  const baseDisk = new THREE.Mesh(
    new THREE.CylinderGeometry(1.45, 1.65, 0.2, 48),
    baseMat
  );
  baseDisk.position.y = -1.78;
  root.add(baseDisk);

  const cyanRingMat = new THREE.MeshBasicMaterial({ color: 0x24e5ff });
  const cyanRing = new THREE.Mesh(
    new THREE.TorusGeometry(1.48, 0.035, 12, 64),
    cyanRingMat
  );
  cyanRing.rotation.x = Math.PI / 2;
  cyanRing.position.y = -1.67;
  root.add(cyanRing);
  rings.push(cyanRing);

  const goldRingMat = new THREE.MeshBasicMaterial({ color: 0xffd426 });
  const goldRing = new THREE.Mesh(
    new THREE.TorusGeometry(1.12, 0.025, 12, 64),
    goldRingMat
  );
  goldRing.rotation.x = Math.PI / 2;
  goldRing.position.y = -1.66;
  root.add(goldRing);
  rings.push(goldRing);

  const beam = new THREE.Mesh(
    new THREE.CylinderGeometry(1.05, 1.38, 1.9, 32, 1, true),
    new THREE.MeshBasicMaterial({
      color: 0x24e5ff,
      transparent: true,
      opacity: 0.08,
      side: THREE.DoubleSide,
      depthWrite: false,
    })
  );
  beam.position.y = -0.72;
  root.add(beam);

  // Rising Hologram Particles
  const pCount = 50;
  const pPos = new Float32Array(pCount * 3);
  for (let i = 0; i < pCount; i++) {
    const angle = (i / pCount) * Math.PI * 2;
    const radius = 0.65 + (i % 5) * 0.16;
    pPos[i * 3] = Math.cos(angle) * radius;
    pPos[i * 3 + 1] = -1.6 + ((i * 0.37) % 3.1);
    pPos[i * 3 + 2] = Math.sin(angle) * radius;
  }
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute("position", new THREE.BufferAttribute(pPos, 3));
  const particles = new THREE.Points(
    pGeo,
    new THREE.PointsMaterial({
      color: 0x7dd3fc,
      size: 0.055,
      transparent: true,
      opacity: 0.78,
    })
  );
  root.add(particles);

  // Articulated Stylized Cyber-Tech Engineer Character
  const avatar = new THREE.Group();
  const darkFabric = new THREE.MeshStandardMaterial({
    color: 0x16213e,
    roughness: 0.55,
    metalness: 0.25,
  });
  const armorMat = new THREE.MeshStandardMaterial({
    color: 0x0f172a,
    roughness: 0.3,
    metalness: 0.7,
  });
  const skinMat = new THREE.MeshStandardMaterial({
    color: 0x9c612d,
    roughness: 0.6,
  });
  const cyanEmissive = new THREE.MeshStandardMaterial({
    color: 0x24e5ff,
    emissive: 0x24e5ff,
    emissiveIntensity: 0.9,
  });
  const goldEmissive = new THREE.MeshStandardMaterial({
    color: 0xffd426,
    emissive: 0xf59e0b,
    emissiveIntensity: 0.55,
    metalness: 0.8,
    roughness: 0.2,
  });

  // Boots & Legs
  [-0.24, 0.24].forEach((x) => {
    const leg = new THREE.Mesh(
      new THREE.CylinderGeometry(0.14, 0.12, 0.95, 16),
      darkFabric
    );
    leg.position.set(x, -1.06, 0);
    avatar.add(leg);

    const knee = new THREE.Mesh(
      new THREE.BoxGeometry(0.24, 0.16, 0.26),
      armorMat
    );
    knee.position.set(x, -1.02, 0.03);
    avatar.add(knee);

    const boot = new THREE.Mesh(
      new THREE.BoxGeometry(0.26, 0.22, 0.42),
      armorMat
    );
    boot.position.set(x, -1.55, 0.06);
    avatar.add(boot);

    const sole = new THREE.Mesh(
      new THREE.BoxGeometry(0.28, 0.05, 0.44),
      cyanEmissive
    );
    sole.position.set(x, -1.64, 0.06);
    avatar.add(sole);
  });

  // Torso + Arms + Head group for idle breathing
  const torso = new THREE.Group();
  torso.position.y = -0.15;

  const chest = new THREE.Mesh(
    new THREE.BoxGeometry(0.84, 0.92, 0.46),
    darkFabric
  );
  torso.add(chest);

  const belt = new THREE.Mesh(
    new THREE.BoxGeometry(0.86, 0.12, 0.48),
    armorMat
  );
  belt.position.y = -0.4;
  torso.add(belt);

  const buckle = new THREE.Mesh(
    new THREE.BoxGeometry(0.2, 0.14, 0.5),
    goldEmissive
  );
  buckle.position.y = -0.4;
  torso.add(buckle);

  const emblem = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.16, 0),
    cyanEmissive
  );
  emblem.position.set(0, 0.14, 0.24);
  emblem.scale.set(1, 1, 0.35);
  torso.add(emblem);

  // Shoulders & Arms
  const leftArm = new THREE.Group();
  leftArm.position.set(-0.56, 0.32, 0);
  const lSleeve = new THREE.Mesh(
    new THREE.CylinderGeometry(0.12, 0.1, 0.78, 14),
    darkFabric
  );
  lSleeve.position.y = -0.34;
  lSleeve.rotation.z = -0.12;
  leftArm.add(lSleeve);
  const lPad = new THREE.Mesh(
    new THREE.BoxGeometry(0.28, 0.2, 0.3),
    armorMat
  );
  leftArm.add(lPad);
  const wristDeck = new THREE.Mesh(
    new THREE.BoxGeometry(0.18, 0.14, 0.2),
    goldEmissive
  );
  wristDeck.position.set(-0.04, -0.58, 0.04);
  leftArm.add(wristDeck);
  const wristHolo = new THREE.Mesh(
    new THREE.BoxGeometry(0.32, 0.22, 0.03),
    new THREE.MeshBasicMaterial({
      color: 0x24e5ff,
      transparent: true,
      opacity: 0.75,
    })
  );
  wristHolo.position.set(-0.24, -0.52, 0.22);
  wristHolo.rotation.y = 0.4;
  leftArm.add(wristHolo);
  torso.add(leftArm);

  const rightArm = new THREE.Group();
  rightArm.position.set(0.56, 0.32, 0);
  const rSleeve = new THREE.Mesh(
    new THREE.CylinderGeometry(0.12, 0.1, 0.78, 14),
    darkFabric
  );
  rSleeve.position.y = -0.34;
  rSleeve.rotation.z = 0.12;
  rightArm.add(rSleeve);
  const rPad = new THREE.Mesh(
    new THREE.BoxGeometry(0.28, 0.2, 0.3),
    armorMat
  );
  rightArm.add(rPad);
  torso.add(rightArm);

  // Head + Visor + Headphones
  const head = new THREE.Mesh(
    new THREE.SphereGeometry(0.32, 24, 24),
    skinMat
  );
  head.position.y = 0.78;
  torso.add(head);

  const hood = new THREE.Mesh(
    new THREE.SphereGeometry(0.35, 24, 24, 0, Math.PI * 2, 0, Math.PI * 0.56),
    armorMat
  );
  hood.position.y = 0.8;
  hood.rotation.x = -0.25;
  torso.add(hood);

  const visor = new THREE.Mesh(
    new THREE.BoxGeometry(0.46, 0.13, 0.22),
    cyanEmissive
  );
  visor.position.set(0, 0.8, 0.23);
  torso.add(visor);

  const headband = new THREE.Mesh(
    new THREE.TorusGeometry(0.35, 0.045, 10, 32, Math.PI),
    goldEmissive
  );
  headband.position.y = 0.82;
  torso.add(headband);

  [-0.36, 0.36].forEach((x) => {
    const earcup = new THREE.Mesh(
      new THREE.CylinderGeometry(0.13, 0.13, 0.09, 18),
      armorMat
    );
    earcup.rotation.z = Math.PI / 2;
    earcup.position.set(x, 0.8, 0);
    torso.add(earcup);

    const earGlow = new THREE.Mesh(
      new THREE.TorusGeometry(0.08, 0.018, 8, 24),
      cyanEmissive
    );
    earGlow.rotation.y = Math.PI / 2;
    earGlow.position.set(x > 0 ? x + 0.05 : x - 0.05, 0.8, 0);
    torso.add(earGlow);
  });

  avatar.add(torso);
  root.add(avatar);
  return { root, rings, particles, wristHolo, leftArm, rightArm, torso };
}

function buildItemGadget(
  itemId: string,
  rarity: ProjectRarity
): { root: THREE.Group; spinParts: THREE.Object3D[] } {
  const root = new THREE.Group();
  const spinParts: THREE.Object3D[] = [];
  const accentHex = RARITY_HEX[rarity];

  const darkMat = new THREE.MeshStandardMaterial({
    color: 0x0f172a,
    metalness: 0.78,
    roughness: 0.22,
  });
  const accentMat = new THREE.MeshStandardMaterial({
    color: accentHex,
    emissive: accentHex,
    emissiveIntensity: 0.5,
    metalness: 0.65,
    roughness: 0.25,
  });
  const cyanMat = new THREE.MeshStandardMaterial({
    color: 0x24e5ff,
    emissive: 0x24e5ff,
    emissiveIntensity: 0.8,
  });

  // Rarity Halo Ring below gadget
  const baseRing = new THREE.Mesh(
    new THREE.TorusGeometry(1.15, 0.035, 12, 48),
    new THREE.MeshBasicMaterial({ color: accentHex })
  );
  baseRing.rotation.x = Math.PI / 2;
  baseRing.position.y = -0.95;
  root.add(baseRing);

  const gadget = new THREE.Group();

  if (itemId === "wavedock") {
    const chassis = new THREE.Mesh(
      new THREE.BoxGeometry(1.85, 0.95, 0.62),
      darkMat
    );
    gadget.add(chassis);

    const handle = new THREE.Mesh(
      new THREE.TorusGeometry(0.45, 0.06, 10, 24, Math.PI),
      accentMat
    );
    handle.position.y = 0.45;
    gadget.add(handle);

    [-0.56, 0.56].forEach((x) => {
      const speaker = new THREE.Mesh(
        new THREE.CylinderGeometry(0.32, 0.32, 0.1, 24),
        accentMat
      );
      speaker.rotation.x = Math.PI / 2;
      speaker.position.set(x, -0.05, 0.3);
      gadget.add(speaker);

      const cone = new THREE.Mesh(
        new THREE.CylinderGeometry(0.14, 0.14, 0.12, 20),
        cyanMat
      );
      cone.rotation.x = Math.PI / 2;
      cone.position.set(x, -0.05, 0.31);
      gadget.add(cone);
    });

    const pill = new THREE.Mesh(
      new THREE.BoxGeometry(0.8, 0.14, 0.08),
      cyanMat
    );
    pill.position.set(0, 0.3, 0.31);
    gadget.add(pill);
  } else if (itemId === "floorplan-3d") {
    const projector = new THREE.Mesh(
      new THREE.BoxGeometry(1.1, 0.45, 1.1),
      darkMat
    );
    projector.position.y = -0.45;
    gadget.add(projector);

    const houseGroup = new THREE.Group();
    houseGroup.position.y = 0.32;
    const houseBody = new THREE.Mesh(
      new THREE.BoxGeometry(0.9, 0.56, 0.9),
      new THREE.MeshBasicMaterial({ color: 0x24e5ff, wireframe: true })
    );
    houseGroup.add(houseBody);
    const roof = new THREE.Mesh(
      new THREE.ConeGeometry(0.74, 0.5, 4),
      new THREE.MeshBasicMaterial({ color: 0xffd426, wireframe: true })
    );
    roof.position.y = 0.52;
    roof.rotation.y = Math.PI / 4;
    houseGroup.add(roof);
    gadget.add(houseGroup);
    spinParts.push(houseGroup);
  } else if (itemId === "taskflow-ai") {
    const tablet = new THREE.Mesh(
      new THREE.BoxGeometry(1.5, 1.0, 0.12),
      darkMat
    );
    tablet.position.y = -0.25;
    tablet.rotation.x = -0.25;
    gadget.add(tablet);

    const crystal = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.42, 0),
      accentMat
    );
    crystal.position.y = 0.55;
    crystal.scale.set(0.85, 1.25, 0.85);
    gadget.add(crystal);
    spinParts.push(crystal);
  } else if (itemId === "lawlinklk") {
    const shield = new THREE.Mesh(
      new THREE.CylinderGeometry(0.85, 0.65, 0.18, 6),
      darkMat
    );
    shield.rotation.x = Math.PI / 2;
    gadget.add(shield);

    const inner = new THREE.Mesh(
      new THREE.TorusGeometry(0.55, 0.05, 10, 6),
      accentMat
    );
    inner.position.z = 0.1;
    gadget.add(inner);

    const core = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.28, 0),
      cyanMat
    );
    core.position.z = 0.15;
    gadget.add(core);
    spinParts.push(core);
  } else if (itemId === "api-portal") {
    const core = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.48, 1),
      cyanMat
    );
    gadget.add(core);

    [0.6, -0.6, 0].forEach((rot, idx) => {
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(0.86 + idx * 0.12, 0.035, 10, 48),
        idx === 1 ? accentMat : darkMat
      );
      ring.rotation.set(rot, idx * 0.8, 0);
      gadget.add(ring);
      spinParts.push(ring);
    });
  } else {
    const crate = new THREE.Mesh(
      new THREE.BoxGeometry(1.15, 1.15, 1.15),
      darkMat
    );
    gadget.add(crate);

    const strap = new THREE.Mesh(
      new THREE.BoxGeometry(1.22, 0.2, 1.22),
      accentMat
    );
    gadget.add(strap);

    const coreNode = new THREE.Mesh(
      new THREE.SphereGeometry(0.2, 16, 16),
      cyanMat
    );
    coreNode.position.set(0, 0.78, 0);
    gadget.add(coreNode);
    spinParts.push(coreNode);
  }

  root.add(gadget);
  return { root, spinParts };
}

export default function FortniteCanvas3D({
  mode,
  itemId = "wavedock",
  rarity = "Mythic",
  fallbackSrc,
  alt,
  className,
}: FortniteCanvas3DProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    } catch {
      setWebglFailed(true);
      return;
    }

    setWebglFailed(false);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(host.clientWidth || 320, host.clientHeight || 380);
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    renderer.domElement.style.touchAction = "none";
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      38,
      (host.clientWidth || 320) / (host.clientHeight || 380),
      0.1,
      100
    );
    camera.position.set(0, mode === "pedestal" ? 0.35 : 0.45, mode === "pedestal" ? 5.6 : 4.2);

    scene.add(new THREE.AmbientLight(0xcbd5e1, 1.1));
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.8);
    keyLight.position.set(3, 5, 4);
    scene.add(keyLight);
    const rimLight = new THREE.PointLight(
      mode === "pedestal" ? 0x24e5ff : RARITY_HEX[rarity],
      3.5,
      12
    );
    rimLight.position.set(-2.5, 2, -2);
    scene.add(rimLight);

    let targetYaw = 0.22;
    let currentYaw = 0.22;
    let dragging = false;
    let lastX = 0;

    const onPointerDown = (e: PointerEvent) => {
      dragging = true;
      lastX = e.clientX;
      renderer.domElement.setPointerCapture(e.pointerId);
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!dragging) return;
      targetYaw += (e.clientX - lastX) * 0.012;
      lastX = e.clientX;
    };
    const onPointerUp = (e: PointerEvent) => {
      dragging = false;
      if (renderer.domElement.hasPointerCapture(e.pointerId)) {
        renderer.domElement.releasePointerCapture(e.pointerId);
      }
    };

    renderer.domElement.addEventListener("pointerdown", onPointerDown);
    renderer.domElement.addEventListener("pointermove", onPointerMove);
    renderer.domElement.addEventListener("pointerup", onPointerUp);
    renderer.domElement.addEventListener("pointercancel", onPointerUp);

    const resizeObserver = new ResizeObserver(() => {
      const w = host.clientWidth || 320;
      const h = host.clientHeight || 380;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(host);

    const ped = mode === "pedestal" ? buildPedestalCharacter() : null;
    const itemObj = mode === "item" ? buildItemGadget(itemId, rarity) : null;
    const subject = ped ? ped.root : itemObj!.root;
    scene.add(subject);

    let frameId = 0;
    const clock = new THREE.Clock();
    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      if (!dragging) {
        targetYaw += mode === "pedestal" ? 0.0025 : 0.006;
      }
      currentYaw += (targetYaw - currentYaw) * 0.1;
      subject.rotation.y = currentYaw;

      if (ped) {
        ped.rings[0].rotation.z = t * 0.4;
        ped.rings[1].rotation.z = -t * 0.6;
        ped.torso.position.y = -0.15 + Math.sin(t * 2.2) * 0.035;
        ped.leftArm.rotation.x = Math.sin(t * 1.8) * 0.06;
        ped.rightArm.rotation.x = -Math.sin(t * 1.8) * 0.05;
        ped.wristHolo.rotation.z = Math.sin(t * 3) * 0.08;
        ped.particles.rotation.y = t * 0.25;
      } else if (itemObj) {
        subject.position.y = Math.sin(t * 2.1) * 0.08;
        itemObj.spinParts.forEach((p, i) => {
          p.rotation.y = t * (0.9 + i * 0.3);
          p.rotation.x = t * (0.35 + i * 0.2);
        });
      }

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener("pointerdown", onPointerDown);
      renderer.domElement.removeEventListener("pointermove", onPointerMove);
      renderer.domElement.removeEventListener("pointerup", onPointerUp);
      renderer.domElement.removeEventListener("pointercancel", onPointerUp);

      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh || obj instanceof THREE.Points) {
          obj.geometry.dispose();
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose());
          } else {
            obj.material.dispose();
          }
        }
      });
      renderer.dispose();
      if (renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement);
      }
    };
  }, [mode, itemId, rarity]);

  if (webglFailed) {
    return (
      <div className={className}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={fallbackSrc}
          alt={alt}
          style={{ width: "100%", height: "100%", objectFit: "contain" }}
        />
      </div>
    );
  }

  return <div ref={hostRef} className={className} aria-label={alt} />;
}
