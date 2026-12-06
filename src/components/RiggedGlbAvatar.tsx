import React, { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';

export type AvatarExpression =
  | 'neutral'
  | 'friendly'
  | 'curious'
  | 'confident'
  | 'surprised'
  | 'welcoming';

export interface AvatarControlState {
  cursorX: number;
  cursorY: number;
  cursorActive: boolean;
  scrollProgress: number;
  activeSection: string;
  hoveredProject: string | null;
  reducedMotion: boolean;
}

interface SectionTarget {
  bodyYaw: number;
  headYaw: number;
  headPitch: number;
  expression: AvatarExpression;
}

const SECTION_TARGETS: Record<string, SectionTarget> = {
  home: { bodyYaw: -0.08, headYaw: 0.0, headPitch: 0.02, expression: 'welcoming' },
  about: { bodyYaw: -0.34, headYaw: -0.14, headPitch: 0.03, expression: 'curious' },
  skills: { bodyYaw: -0.28, headYaw: -0.12, headPitch: 0.02, expression: 'curious' },
  projects: { bodyYaw: -0.36, headYaw: -0.16, headPitch: -0.02, expression: 'confident' },
  achievements: { bodyYaw: -0.26, headYaw: -0.1, headPitch: 0.04, expression: 'friendly' },
  certifications: { bodyYaw: -0.26, headYaw: -0.1, headPitch: 0.03, expression: 'confident' },
  education: { bodyYaw: -0.3, headYaw: -0.12, headPitch: 0.03, expression: 'friendly' },
  contact: { bodyYaw: -0.02, headYaw: 0.0, headPitch: 0.02, expression: 'welcoming' },
};

function getMorphTargetsForExpression(expr: AvatarExpression) {
  switch (expr) {
    case 'friendly':
      return { smile: 0.54, squint: 0.26, browInner: 0.14, browOuter: 0.2, eyeWide: 0.0 };
    case 'welcoming':
      return { smile: 0.46, squint: 0.2, browInner: 0.16, browOuter: 0.14, eyeWide: 0.0 };
    case 'curious':
      return { smile: 0.2, squint: 0.08, browInner: 0.26, browOuter: 0.18, eyeWide: 0.06 };
    case 'confident':
      return { smile: 0.28, squint: 0.14, browInner: 0.06, browOuter: 0.05, eyeWide: 0.0 };
    case 'surprised':
      return { smile: 0.18, squint: 0.0, browInner: 0.35, browOuter: 0.35, eyeWide: 0.24 };
    case 'neutral':
    default:
      return { smile: 0.12, squint: 0.05, browInner: 0.0, browOuter: 0.0, eyeWide: 0.0 };
  }
}

export const RiggedGlbAvatar: React.FC<{
  url: string;
  controlRef: React.MutableRefObject<AvatarControlState>;
}> = ({ url, controlRef }) => {
  const gltf = useGLTF(url);
  const rootRef = useRef<THREE.Group>(null);
  const mixerRef = useRef<THREE.AnimationMixer | null>(null);

  const bonesRef = useRef<{
    head?: THREE.Object3D;
    neck?: THREE.Object3D;
    spine2?: THREE.Object3D;
    leftEye?: THREE.Object3D;
    rightEye?: THREE.Object3D;
  }>({});

  const morphMeshesRef = useRef<THREE.Mesh[]>([]);
  const blinkRef = useRef({ nextBlink: 2.0, progress: 0, active: false });

  // Smoothed state refs to avoid React re-renders
  const animState = useRef({
    bodyYaw: -0.08,
    headYaw: 0,
    headPitch: 0,
    headRoll: 0,
    eyeYaw: 0,
    eyePitch: 0,
    smile: 0.4,
    squint: 0.18,
    browInner: 0.12,
    browOuter: 0.12,
    eyeWide: 0,
  });

  // Reusable math objects (zero per-frame allocations)
  const tmpEuler = useMemo(() => new THREE.Euler(0, 0, 0, 'YXZ'), []);
  const tmpQuat = useMemo(() => new THREE.Quaternion(), []);

  // Compute waist-up framing transform from actual GLB bounding box
  const framing = useMemo(() => {
    const box = new THREE.Box3().setFromObject(gltf.scene);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);

    const safeHeight = size.y > 0.001 ? size.y : 1.7;
    const normScale = 1.78 / safeHeight;
    // Shift Y so waist-up sits centered with generous headroom above the crown
    const posX = -center.x * normScale;
    const posY = -(box.min.y + safeHeight * 0.77) * normScale;
    const posZ = -center.z * normScale;

    return { normScale, posX, posY, posZ };
  }, [gltf.scene]);

  // Bind exact skeleton bones, all morphed meshes, and filtered Idle animation
  useEffect(() => {
    const bones: typeof bonesRef.current = {};
    const morphMeshes: THREE.Mesh[] = [];

    gltf.scene.traverse((obj) => {
      const n = obj.name;
      if (n === 'mixamorig:Head') bones.head = obj;
      else if (n === 'mixamorig:Neck') bones.neck = obj;
      else if (n === 'mixamorig:Spine2') bones.spine2 = obj;
      else if (n === 'mixamorig:LeftEye') bones.leftEye = obj;
      else if (n === 'mixamorig:RightEye') bones.rightEye = obj;

      if ((obj as THREE.Mesh).isMesh) {
        const mesh = obj as THREE.Mesh;
        mesh.frustumCulled = false;
        if (mesh.morphTargetDictionary && mesh.morphTargetInfluences) {
          morphMeshes.push(mesh);
        }
      }
    });

    bonesRef.current = bones;
    morphMeshesRef.current = morphMeshes;

    // Setup AnimationMixer with the Idle clip, stripping eye & blink-bone tracks
    // so real-time eye tracking and ARKit blink blendshapes never conflict.
    const mixer = new THREE.AnimationMixer(gltf.scene);
    mixerRef.current = mixer;

    const idleClip =
      gltf.animations.find((a) => a.name.toLowerCase() === 'idle') ??
      gltf.animations[0];

    if (idleClip) {
      const filteredTracks = idleClip.tracks.filter((track) => {
        const lower = track.name.toLowerCase();
        return (
          !lower.includes('lefteye') &&
          !lower.includes('righteye') &&
          !lower.includes('eyeblink') &&
          !lower.includes('morphtargetinfluences')
        );
      });
      const cleanIdle = new THREE.AnimationClip(
        idleClip.name,
        idleClip.duration,
        filteredTracks,
      );
      const action = mixer.clipAction(cleanIdle);
      action.reset().play();
    }

    return () => {
      mixer.stopAllAction();
      mixer.uncacheRoot(gltf.scene);
      mixerRef.current = null;
    };
  }, [gltf]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const ctrl = controlRef.current;
    const s = animState.current;

    // 1. Update Idle Animation Clip (paused if reducedMotion)
    if (mixerRef.current && !ctrl.reducedMotion) {
      mixerRef.current.update(dt);
    }

    // 2. Compute Section-Aware & Scroll-Responsive Targets
    const targetPose = SECTION_TARGETS[ctrl.activeSection] ?? SECTION_TARGETS.home;
    const activeFactor = ctrl.cursorActive ? 1 : 0.15;
    const cx = THREE.MathUtils.clamp(ctrl.cursorX, -1, 1) * activeFactor;
    const cy = THREE.MathUtils.clamp(ctrl.cursorY, -1, 1) * activeFactor;
    const projectHoverShift = ctrl.hoveredProject ? -0.14 : 0;

    const targetBodyYaw =
      targetPose.bodyYaw + projectHoverShift + Math.sin(ctrl.scrollProgress * Math.PI) * 0.06;
    const targetHeadYaw = targetPose.headYaw + cx * 0.24 + projectHoverShift * 0.35;
    const targetHeadPitch = targetPose.headPitch - cy * 0.14;
    const targetHeadRoll = -cx * 0.04;

    s.bodyYaw = THREE.MathUtils.damp(s.bodyYaw, targetBodyYaw, 4.2, dt);
    s.headYaw = THREE.MathUtils.damp(s.headYaw, targetHeadYaw, 5.8, dt);
    s.headPitch = THREE.MathUtils.damp(s.headPitch, targetHeadPitch, 5.8, dt);
    s.headRoll = THREE.MathUtils.damp(s.headRoll, targetHeadRoll, 5.0, dt);

    if (rootRef.current) {
      rootRef.current.rotation.y = s.bodyYaw;
    }

    // 3. Apply Additive Rotations AFTER mixer.update() so Idle breathing stays intact
    const { head, neck, spine2, leftEye, rightEye } = bonesRef.current;

    if (spine2) {
      tmpEuler.set(0, s.bodyYaw * 0.25, 0, 'YXZ');
      tmpQuat.setFromEuler(tmpEuler);
      spine2.quaternion.multiply(tmpQuat);
    }

    if (neck) {
      tmpEuler.set(s.headPitch * 0.35, s.headYaw * 0.35, s.headRoll * 0.3, 'YXZ');
      tmpQuat.setFromEuler(tmpEuler);
      neck.quaternion.multiply(tmpQuat);
    }

    if (head) {
      tmpEuler.set(s.headPitch * 0.65, s.headYaw * 0.65, s.headRoll * 0.7, 'YXZ');
      tmpQuat.setFromEuler(tmpEuler);
      head.quaternion.multiply(tmpQuat);
    }

    // 4. Real-Time Independent Eye Tracking (clamped to natural limits)
    const targetEyeYaw = THREE.MathUtils.clamp(cx * 0.22, -0.22, 0.22);
    const targetEyePitch = THREE.MathUtils.clamp(-cy * 0.14, -0.14, 0.14);
    s.eyeYaw = THREE.MathUtils.damp(s.eyeYaw, targetEyeYaw, 14, dt);
    s.eyePitch = THREE.MathUtils.damp(s.eyePitch, targetEyePitch, 14, dt);

    if (leftEye) {
      leftEye.rotation.set(s.eyePitch, s.eyeYaw, 0, 'YXZ');
    }
    if (rightEye) {
      rightEye.rotation.set(s.eyePitch, s.eyeYaw, 0, 'YXZ');
    }

    // 5. Natural Varied-Interval Blinking
    let blinkVal = 0;
    if (!ctrl.reducedMotion) {
      const b = blinkRef.current;
      if (!b.active && t >= b.nextBlink) {
        b.active = true;
        b.progress = 0;
      }
      if (b.active) {
        b.progress += dt * 7.8;
        if (b.progress >= 1) {
          b.active = false;
          b.nextBlink = t + 2.5 + Math.random() * 2.8;
        } else {
          blinkVal = Math.sin(b.progress * Math.PI);
        }
      }
    }

    // 6. Smooth Expression Morphing across ALL morphed meshes
    const expr = getMorphTargetsForExpression(
      ctrl.hoveredProject ? 'surprised' : targetPose.expression,
    );
    s.smile = THREE.MathUtils.damp(s.smile, expr.smile, 4.8, dt);
    s.squint = THREE.MathUtils.damp(s.squint, expr.squint, 4.8, dt);
    s.browInner = THREE.MathUtils.damp(s.browInner, expr.browInner, 4.8, dt);
    s.browOuter = THREE.MathUtils.damp(s.browOuter, expr.browOuter, 4.8, dt);
    s.eyeWide = THREE.MathUtils.damp(s.eyeWide, expr.eyeWide, 4.8, dt);

    // Subtle eyelid follow with gaze
    const lookUp = Math.max(0, -s.eyePitch * 2.0);
    const lookDown = Math.max(0, s.eyePitch * 2.0);
    const lookRight = Math.max(0, s.eyeYaw * 1.4);
    const lookLeft = Math.max(0, -s.eyeYaw * 1.4);

    for (const mesh of morphMeshesRef.current) {
      const dict = mesh.morphTargetDictionary;
      const inf = mesh.morphTargetInfluences;
      if (!dict || !inf) continue;

      const setMorph = (key: string, val: number) => {
        const idx = dict[key];
        if (idx !== undefined) inf[idx] = val;
      };

      setMorph('eyeBlinkLeft', blinkVal);
      setMorph('eyeBlinkRight', blinkVal);

      setMorph('eyeLookUpLeft', lookUp * 0.45);
      setMorph('eyeLookUpRight', lookUp * 0.45);
      setMorph('eyeLookDownLeft', lookDown * 0.45);
      setMorph('eyeLookDownRight', lookDown * 0.45);
      setMorph('eyeLookOutLeft', lookLeft * 0.4);
      setMorph('eyeLookInLeft', lookRight * 0.4);
      setMorph('eyeLookInRight', lookLeft * 0.4);
      setMorph('eyeLookOutRight', lookRight * 0.4);

      setMorph('mouthSmileLeft', s.smile);
      setMorph('mouthSmileRight', s.smile);
      setMorph('cheekSquintLeft', s.squint);
      setMorph('cheekSquintRight', s.squint);
      setMorph('browInnerUp', s.browInner);
      setMorph('browOuterUpLeft', s.browOuter);
      setMorph('browOuterUpRight', s.browOuter);
      setMorph('eyeWideLeft', s.eyeWide);
      setMorph('eyeWideRight', s.eyeWide);
    }
  });

  return (
    <group ref={rootRef}>
      <group
        position={[framing.posX, framing.posY, framing.posZ]}
        scale={framing.normScale}
      >
        <primitive object={gltf.scene} />
      </group>
    </group>
  );
};

useGLTF.preload('/assets/avatar/preethika-avatar.glb');
