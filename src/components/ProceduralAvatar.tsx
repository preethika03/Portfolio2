import React, { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';

export type AvatarExpression =
  | 'neutral'
  | 'friendly'
  | 'curious'
  | 'confident'
  | 'surprised'
  | 'welcoming';

export interface AvatarControlState {
  cursorX: number; // -1 to 1
  cursorY: number; // -1 to 1
  cursorActive: boolean;
  scrollProgress: number; // 0 to 1
  activeSection: string;
  hoveredProject: string | null;
  reducedMotion: boolean;
}

interface SectionPose {
  bodyYaw: number;
  headYawOffset: number;
  headPitchOffset: number;
  posX: number;
  posY: number;
  scale: number;
  expression: AvatarExpression;
}

const SECTION_POSES: Record<string, SectionPose> = {
  home: {
    bodyYaw: -0.08,
    headYawOffset: 0.0,
    headPitchOffset: 0.02,
    posX: 0,
    posY: -0.92,
    scale: 1.0,
    expression: 'welcoming',
  },
  about: {
    bodyYaw: -0.32,
    headYawOffset: -0.14,
    headPitchOffset: 0.04,
    posX: 0.07,
    posY: -0.94,
    scale: 0.96,
    expression: 'curious',
  },
  projects: {
    bodyYaw: -0.36,
    headYawOffset: -0.16,
    headPitchOffset: -0.02,
    posX: 0.09,
    posY: -0.96,
    scale: 0.95,
    expression: 'confident',
  },
  skills: {
    bodyYaw: -0.26,
    headYawOffset: -0.1,
    headPitchOffset: 0.03,
    posX: 0.06,
    posY: -0.95,
    scale: 0.95,
    expression: 'curious',
  },
  achievements: {
    bodyYaw: -0.24,
    headYawOffset: -0.08,
    headPitchOffset: 0.06,
    posX: 0.05,
    posY: -0.93,
    scale: 0.97,
    expression: 'friendly',
  },
  certifications: {
    bodyYaw: -0.28,
    headYawOffset: -0.12,
    headPitchOffset: 0.02,
    posX: 0.07,
    posY: -0.94,
    scale: 0.96,
    expression: 'confident',
  },
  education: {
    bodyYaw: -0.3,
    headYawOffset: -0.14,
    headPitchOffset: 0.05,
    posX: 0.08,
    posY: -0.95,
    scale: 0.96,
    expression: 'friendly',
  },
  contact: {
    bodyYaw: -0.04,
    headYawOffset: 0.0,
    headPitchOffset: 0.03,
    posX: 0,
    posY: -0.9,
    scale: 1.02,
    expression: 'welcoming',
  },
};

function getExpressionTargets(expr: AvatarExpression) {
  switch (expr) {
    case 'friendly':
      return { smile: 0.85, browRaise: 0.25, browTilt: 0.04 };
    case 'welcoming':
      return { smile: 0.72, browRaise: 0.32, browTilt: 0.06 };
    case 'curious':
      return { smile: 0.28, browRaise: 0.55, browTilt: 0.14 };
    case 'confident':
      return { smile: 0.45, browRaise: 0.12, browTilt: -0.06 };
    case 'surprised':
      return { smile: 0.15, browRaise: 0.9, browTilt: 0.02 };
    case 'neutral':
    default:
      return { smile: 0.2, browRaise: 0.0, browTilt: 0.0 };
  }
}

export const ProceduralAvatar: React.FC<{
  controlRef: React.MutableRefObject<AvatarControlState>;
}> = ({ controlRef }) => {
  const rootRef = useRef<THREE.Group>(null);
  const torsoRef = useRef<THREE.Group>(null);
  const neckRef = useRef<THREE.Group>(null);
  const headRef = useRef<THREE.Group>(null);
  const hairRightFlowRef = useRef<THREE.Group>(null);
  const hairLeftFlowRef = useRef<THREE.Group>(null);

  const leftEyeRef = useRef<THREE.Group>(null);
  const rightEyeRef = useRef<THREE.Group>(null);
  const leftUpperLidRef = useRef<THREE.Mesh>(null);
  const rightUpperLidRef = useRef<THREE.Mesh>(null);
  const leftBrowRef = useRef<THREE.Mesh>(null);
  const rightBrowRef = useRef<THREE.Mesh>(null);
  const mouthGroupRef = useRef<THREE.Group>(null);

  const blinkState = useRef({ nextBlink: 2.0, progress: 0, blinking: false });
  const exprState = useRef({ smile: 0.5, browRaise: 0.2, browTilt: 0 });

  const geometries = useMemo(() => {
    // Smooth curved hair strands (left & right center-parted sweep)
    const rightSweepCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.01, 0.2, 0.02),
      new THREE.Vector3(-0.12, 0.16, 0.05),
      new THREE.Vector3(-0.2, 0.02, 0.04),
      new THREE.Vector3(-0.21, -0.2, 0.06),
      new THREE.Vector3(-0.15, -0.44, 0.1),
    ]);
    const leftSweepCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.01, 0.2, 0.02),
      new THREE.Vector3(0.12, 0.16, 0.05),
      new THREE.Vector3(0.2, 0.02, 0.01),
      new THREE.Vector3(0.21, -0.2, -0.05),
      new THREE.Vector3(0.18, -0.42, -0.09),
    ]);
    const backHairCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.18, -0.06),
      new THREE.Vector3(0, 0.02, -0.15),
      new THREE.Vector3(0, -0.22, -0.16),
      new THREE.Vector3(0, -0.46, -0.14),
    ]);
    const smileCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.036, 0.004, -0.002),
      new THREE.Vector3(-0.016, -0.003, 0.004),
      new THREE.Vector3(0, -0.005, 0.006),
      new THREE.Vector3(0.016, -0.003, 0.004),
      new THREE.Vector3(0.036, 0.004, -0.002),
    ]);

    return {
      rightSweep: new THREE.TubeGeometry(rightSweepCurve, 28, 0.056, 14, false),
      leftSweep: new THREE.TubeGeometry(leftSweepCurve, 28, 0.054, 14, false),
      backHair: new THREE.TubeGeometry(backHairCurve, 24, 0.155, 18, false),
      smile: new THREE.TubeGeometry(smileCurve, 20, 0.0075, 10, false),
    };
  }, []);

  const materials = useMemo(() => {
    return {
      skin: new THREE.MeshPhysicalMaterial({
        color: '#d89b79',
        roughness: 0.45,
        metalness: 0.01,
        clearcoat: 0.1,
        clearcoatRoughness: 0.65,
      }),
      skinShadow: new THREE.MeshPhysicalMaterial({
        color: '#c48362',
        roughness: 0.52,
        metalness: 0.01,
      }),
      hair: new THREE.MeshPhysicalMaterial({
        color: '#261711',
        roughness: 0.44,
        metalness: 0.05,
        clearcoat: 0.2,
        clearcoatRoughness: 0.5,
      }),
      blazer: new THREE.MeshStandardMaterial({
        color: '#1b161a',
        roughness: 0.72,
        metalness: 0.06,
      }),
      blazerLapel: new THREE.MeshStandardMaterial({
        color: '#251e24',
        roughness: 0.62,
        metalness: 0.08,
      }),
      innerTop: new THREE.MeshStandardMaterial({
        color: '#110f14',
        roughness: 0.78,
        metalness: 0.04,
      }),
      trousers: new THREE.MeshStandardMaterial({
        color: '#181418',
        roughness: 0.74,
        metalness: 0.05,
      }),
      gold: new THREE.MeshStandardMaterial({
        color: '#e8c477',
        roughness: 0.24,
        metalness: 0.88,
      }),
      sclera: new THREE.MeshStandardMaterial({
        color: '#f8f6f7',
        roughness: 0.16,
      }),
      iris: new THREE.MeshPhysicalMaterial({
        color: '#341c13',
        roughness: 0.14,
        clearcoat: 0.9,
        clearcoatRoughness: 0.08,
      }),
      pupil: new THREE.MeshBasicMaterial({ color: '#090608' }),
      catchlight: new THREE.MeshBasicMaterial({ color: '#ffffff' }),
      eyeliner: new THREE.MeshStandardMaterial({
        color: '#160d0b',
        roughness: 0.5,
      }),
      lips: new THREE.MeshPhysicalMaterial({
        color: '#c47968',
        roughness: 0.36,
        clearcoat: 0.22,
        clearcoatRoughness: 0.4,
      }),
    };
  }, []);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const ctrl = controlRef.current;
    const pose = SECTION_POSES[ctrl.activeSection] ?? SECTION_POSES.home;

    const projectHoverShift = ctrl.hoveredProject ? -0.14 : 0;
    const exprTargets = getExpressionTargets(
      ctrl.hoveredProject ? 'surprised' : pose.expression,
    );

    if (rootRef.current) {
      const targetX = pose.posX + Math.sin(ctrl.scrollProgress * Math.PI * 2) * 0.032;
      const targetY =
        pose.posY + (ctrl.reducedMotion ? 0 : Math.sin(t * 1.45) * 0.011);
      const targetYaw = pose.bodyYaw + projectHoverShift;

      rootRef.current.position.x = THREE.MathUtils.damp(
        rootRef.current.position.x,
        targetX,
        4.5,
        dt,
      );
      rootRef.current.position.y = THREE.MathUtils.damp(
        rootRef.current.position.y,
        targetY,
        4.5,
        dt,
      );
      rootRef.current.rotation.y = THREE.MathUtils.damp(
        rootRef.current.rotation.y,
        targetYaw,
        4.2,
        dt,
      );
      const nextScale = THREE.MathUtils.damp(
        rootRef.current.scale.x,
        pose.scale,
        4.2,
        dt,
      );
      rootRef.current.scale.setScalar(nextScale);
    }

    if (torsoRef.current && !ctrl.reducedMotion) {
      const breath = Math.sin(t * 1.65) * 0.011;
      torsoRef.current.scale.set(1 + breath * 0.45, 1 + breath * 0.65, 1 + breath);
      torsoRef.current.rotation.z = Math.sin(t * 0.65) * 0.012;
    }

    const activeFactor = ctrl.cursorActive ? 1 : 0.25;
    const clampedCursorX = THREE.MathUtils.clamp(ctrl.cursorX, -1, 1) * activeFactor;
    const clampedCursorY = THREE.MathUtils.clamp(ctrl.cursorY, -1, 1) * activeFactor;

    const idleHeadYaw = ctrl.reducedMotion ? 0 : Math.sin(t * 0.55) * 0.022;
    const idleHeadPitch = ctrl.reducedMotion ? 0 : Math.cos(t * 0.72) * 0.016;

    const targetHeadYaw =
      pose.headYawOffset + clampedCursorX * 0.28 + projectHoverShift * 0.4 + idleHeadYaw;
    const targetHeadPitch =
      pose.headPitchOffset - clampedCursorY * 0.16 + idleHeadPitch;

    if (neckRef.current) {
      neckRef.current.rotation.y = THREE.MathUtils.damp(
        neckRef.current.rotation.y,
        targetHeadYaw * 0.35,
        5.2,
        dt,
      );
      neckRef.current.rotation.x = THREE.MathUtils.damp(
        neckRef.current.rotation.x,
        targetHeadPitch * 0.35,
        5.2,
        dt,
      );
    }

    if (headRef.current) {
      headRef.current.rotation.y = THREE.MathUtils.damp(
        headRef.current.rotation.y,
        targetHeadYaw * 0.65,
        6.0,
        dt,
      );
      headRef.current.rotation.x = THREE.MathUtils.damp(
        headRef.current.rotation.x,
        targetHeadPitch * 0.65,
        6.0,
        dt,
      );
      headRef.current.rotation.z = THREE.MathUtils.damp(
        headRef.current.rotation.z,
        -clampedCursorX * 0.042,
        4.5,
        dt,
      );
    }

    if (!ctrl.reducedMotion) {
      if (hairRightFlowRef.current) {
        hairRightFlowRef.current.rotation.z = Math.sin(t * 1.15) * 0.015;
      }
      if (hairLeftFlowRef.current) {
        hairLeftFlowRef.current.rotation.z = -Math.sin(t * 1.1 + 0.6) * 0.012;
      }
    }

    const eyeYaw = THREE.MathUtils.clamp(clampedCursorX * 0.34, -0.34, 0.34);
    const eyePitch = THREE.MathUtils.clamp(-clampedCursorY * 0.22, -0.22, 0.22);

    if (leftEyeRef.current && rightEyeRef.current) {
      leftEyeRef.current.rotation.y = THREE.MathUtils.damp(
        leftEyeRef.current.rotation.y,
        eyeYaw,
        14,
        dt,
      );
      leftEyeRef.current.rotation.x = THREE.MathUtils.damp(
        leftEyeRef.current.rotation.x,
        eyePitch,
        14,
        dt,
      );
      rightEyeRef.current.rotation.y = THREE.MathUtils.damp(
        rightEyeRef.current.rotation.y,
        eyeYaw,
        14,
        dt,
      );
      rightEyeRef.current.rotation.x = THREE.MathUtils.damp(
        rightEyeRef.current.rotation.x,
        eyePitch,
        14,
        dt,
      );
    }

    let lidClose = 0;
    if (!ctrl.reducedMotion) {
      const b = blinkState.current;
      if (!b.blinking && t >= b.nextBlink) {
        b.blinking = true;
        b.progress = 0;
      }
      if (b.blinking) {
        b.progress += dt * 7.2;
        if (b.progress >= 1) {
          b.blinking = false;
          b.nextBlink = t + 2.6 + Math.random() * 2.8;
          lidClose = 0;
        } else {
          lidClose = Math.sin(b.progress * Math.PI);
        }
      }
    }

    if (leftUpperLidRef.current && rightUpperLidRef.current) {
      const openScale = THREE.MathUtils.lerp(0.16, 1.05, lidClose);
      const lidY = THREE.MathUtils.lerp(0.034, 0.002, lidClose);
      leftUpperLidRef.current.scale.y = openScale;
      rightUpperLidRef.current.scale.y = openScale;
      leftUpperLidRef.current.position.y = lidY;
      rightUpperLidRef.current.position.y = lidY;
    }

    exprState.current.smile = THREE.MathUtils.damp(
      exprState.current.smile,
      exprTargets.smile,
      5,
      dt,
    );
    exprState.current.browRaise = THREE.MathUtils.damp(
      exprState.current.browRaise,
      exprTargets.browRaise,
      5,
      dt,
    );
    exprState.current.browTilt = THREE.MathUtils.damp(
      exprState.current.browTilt,
      exprTargets.browTilt,
      5,
      dt,
    );

    if (leftBrowRef.current && rightBrowRef.current) {
      const browY = 0.086 + exprState.current.browRaise * 0.016;
      leftBrowRef.current.position.y = browY;
      rightBrowRef.current.position.y = browY;
      leftBrowRef.current.rotation.z = 0.08 + exprState.current.browTilt;
      rightBrowRef.current.rotation.z = -0.08 - exprState.current.browTilt;
    }

    if (mouthGroupRef.current) {
      const s = exprState.current.smile;
      mouthGroupRef.current.scale.set(0.92 + s * 0.16, 0.8 + s * 0.45, 1);
    }
  });

  return (
    <group ref={rootRef} position={[0, -0.92, 0]}>
      {/* ==================== TORSO, BLAZER & TROUSERS ==================== */}
      <group ref={torsoRef} position={[0, 0.56, 0]}>
        <mesh position={[0, -0.38, 0]} material={materials.trousers}>
          <cylinderGeometry args={[0.215, 0.25, 0.42, 28]} />
        </mesh>
        <mesh position={[0, -0.17, 0.01]} material={materials.trousers}>
          <cylinderGeometry args={[0.222, 0.222, 0.065, 28]} />
        </mesh>
        <mesh position={[-0.08, -0.35, 0.2]} rotation={[0.04, 0, 0.04]} material={materials.blazerLapel}>
          <boxGeometry args={[0.018, 0.28, 0.025]} />
        </mesh>
        <mesh position={[0.08, -0.35, 0.2]} rotation={[0.04, 0, -0.04]} material={materials.blazerLapel}>
          <boxGeometry args={[0.018, 0.28, 0.025]} />
        </mesh>

        {/* Black Fitted Inner Top */}
        <mesh position={[0, 0.14, 0.02]} material={materials.innerTop}>
          <cylinderGeometry args={[0.205, 0.195, 0.58, 28]} />
        </mesh>

        {/* Blazer Body */}
        <mesh position={[0, 0.12, -0.045]} material={materials.blazer}>
          <cylinderGeometry args={[0.245, 0.235, 0.66, 28]} />
        </mesh>
        <mesh position={[-0.175, 0.06, 0.075]} rotation={[0, 0.18, 0.04]} material={materials.blazer}>
          <boxGeometry args={[0.19, 0.68, 0.16]} />
        </mesh>
        <mesh position={[0.175, 0.06, 0.075]} rotation={[0, -0.18, -0.04]} material={materials.blazer}>
          <boxGeometry args={[0.19, 0.68, 0.16]} />
        </mesh>

        {/* Tailored Notched Lapels */}
        <mesh position={[-0.115, 0.24, 0.155]} rotation={[0.14, 0.18, -0.24]} material={materials.blazerLapel}>
          <boxGeometry args={[0.082, 0.34, 0.032]} />
        </mesh>
        <mesh position={[0.115, 0.24, 0.155]} rotation={[0.14, -0.18, 0.24]} material={materials.blazerLapel}>
          <boxGeometry args={[0.082, 0.34, 0.032]} />
        </mesh>

        {/* Shoulders */}
        <mesh position={[-0.25, 0.39, 0]} scale={[1.1, 0.72, 0.95]} material={materials.blazer}>
          <sphereGeometry args={[0.105, 20, 16]} />
        </mesh>
        <mesh position={[0.25, 0.39, 0]} scale={[1.1, 0.72, 0.95]} material={materials.blazer}>
          <sphereGeometry args={[0.105, 20, 16]} />
        </mesh>

        {/* Upper Chest / Collarbone */}
        <mesh position={[0, 0.43, 0.025]} material={materials.skin}>
          <cylinderGeometry args={[0.085, 0.175, 0.17, 24]} />
        </mesh>

        {/* Delicate Gold Chain Necklace + Pendant */}
        <group position={[0, 0.44, 0.055]}>
          <mesh rotation={[Math.PI / 2 + 0.38, 0, 0]} material={materials.gold}>
            <torusGeometry args={[0.098, 0.0042, 10, 36, Math.PI * 1.15]} />
          </mesh>
          <mesh position={[0, -0.068, 0.092]} material={materials.gold}>
            <cylinderGeometry args={[0.014, 0.014, 0.005, 20]} />
          </mesh>
        </group>

        {/* Arms & Hands in Pockets */}
        <group position={[-0.29, 0.34, 0]}>
          <mesh position={[-0.03, -0.18, 0.01]} rotation={[0.08, 0, 0.14]} material={materials.blazer}>
            <capsuleGeometry args={[0.066, 0.32, 10, 18]} />
          </mesh>
          <mesh position={[-0.03, -0.45, 0.08]} rotation={[0.38, 0, -0.38]} material={materials.blazer}>
            <capsuleGeometry args={[0.056, 0.26, 10, 18]} />
          </mesh>
          <mesh position={[0.09, -0.58, 0.16]} rotation={[0.3, 0, -0.45]} material={materials.skin}>
            <capsuleGeometry args={[0.034, 0.075, 8, 12]} />
          </mesh>
        </group>

        <group position={[0.29, 0.34, 0]}>
          <mesh position={[0.03, -0.18, 0.01]} rotation={[0.08, 0, -0.14]} material={materials.blazer}>
            <capsuleGeometry args={[0.066, 0.32, 10, 18]} />
          </mesh>
          <mesh position={[0.03, -0.45, 0.08]} rotation={[0.38, 0, 0.38]} material={materials.blazer}>
            <capsuleGeometry args={[0.056, 0.26, 10, 18]} />
          </mesh>
          <mesh position={[-0.09, -0.58, 0.16]} rotation={[0.3, 0, 0.45]} material={materials.skin}>
            <capsuleGeometry args={[0.034, 0.075, 8, 12]} />
          </mesh>
        </group>
      </group>

      {/* ==================== NECK & HEAD RIG ==================== */}
      <group ref={neckRef} position={[0, 1.07, 0.02]}>
        <mesh position={[0, 0.08, 0]} material={materials.skin}>
          <cylinderGeometry args={[0.068, 0.082, 0.22, 24]} />
        </mesh>

        <group ref={headRef} position={[0, 0.27, 0.02]}>
          {/* Smooth Sculpted Head & Jawline */}
          <mesh scale={[0.9, 1.12, 0.94]} material={materials.skin}>
            <sphereGeometry args={[0.19, 36, 32]} />
          </mesh>
          <mesh position={[0, -0.095, 0.022]} scale={[0.74, 0.84, 0.82]} material={materials.skin}>
            <sphereGeometry args={[0.14, 28, 24]} />
          </mesh>

          {/* Ears */}
          <mesh position={[-0.17, -0.01, -0.01]} scale={[0.34, 0.62, 0.42]} material={materials.skinShadow}>
            <sphereGeometry args={[0.058, 14, 14]} />
          </mesh>
          <mesh position={[0.17, -0.01, -0.01]} scale={[0.34, 0.62, 0.42]} material={materials.skinShadow}>
            <sphereGeometry args={[0.058, 14, 14]} />
          </mesh>

          {/* Sculpted Nose */}
          <mesh position={[0, -0.008, 0.18]} rotation={[-0.2, 0, 0]} material={materials.skin}>
            <capsuleGeometry args={[0.015, 0.046, 8, 12]} />
          </mesh>
          <mesh position={[0, -0.032, 0.19]} scale={[1.1, 0.82, 0.92]} material={materials.skin}>
            <sphereGeometry args={[0.018, 14, 14]} />
          </mesh>

          {/* Eyes (Independently Tracking) */}
          <group position={[-0.064, 0.028, 0.152]}>
            <group ref={leftEyeRef}>
              <mesh material={materials.sclera}>
                <sphereGeometry args={[0.031, 22, 22]} />
              </mesh>
              <mesh position={[0, 0, 0.025]} material={materials.iris}>
                <sphereGeometry args={[0.016, 18, 18]} />
              </mesh>
              <mesh position={[0, 0, 0.031]} material={materials.pupil}>
                <sphereGeometry args={[0.008, 14, 14]} />
              </mesh>
              <mesh position={[0.005, 0.006, 0.034]} material={materials.catchlight}>
                <sphereGeometry args={[0.003, 10, 10]} />
              </mesh>
            </group>
            <mesh
              ref={leftUpperLidRef}
              position={[0, 0.032, 0.012]}
              scale={[1.08, 0.18, 1.05]}
              material={materials.skinShadow}
            >
              <sphereGeometry args={[0.032, 18, 14]} />
            </mesh>
            <mesh position={[0, 0.022, 0.023]} rotation={[0.2, 0, 0.08]} material={materials.eyeliner}>
              <torusGeometry args={[0.027, 0.004, 8, 20, Math.PI]} />
            </mesh>
          </group>

          <group position={[0.064, 0.028, 0.152]}>
            <group ref={rightEyeRef}>
              <mesh material={materials.sclera}>
                <sphereGeometry args={[0.031, 22, 22]} />
              </mesh>
              <mesh position={[0, 0, 0.025]} material={materials.iris}>
                <sphereGeometry args={[0.016, 18, 18]} />
              </mesh>
              <mesh position={[0, 0, 0.031]} material={materials.pupil}>
                <sphereGeometry args={[0.008, 14, 14]} />
              </mesh>
              <mesh position={[0.005, 0.006, 0.034]} material={materials.catchlight}>
                <sphereGeometry args={[0.003, 10, 10]} />
              </mesh>
            </group>
            <mesh
              ref={rightUpperLidRef}
              position={[0, 0.032, 0.012]}
              scale={[1.08, 0.18, 1.05]}
              material={materials.skinShadow}
            >
              <sphereGeometry args={[0.032, 18, 14]} />
            </mesh>
            <mesh position={[0, 0.022, 0.023]} rotation={[0.2, 0, -0.08]} material={materials.eyeliner}>
              <torusGeometry args={[0.027, 0.004, 8, 20, Math.PI]} />
            </mesh>
          </group>

          {/* Arched Eyebrows */}
          <mesh
            ref={leftBrowRef}
            position={[-0.066, 0.086, 0.168]}
            rotation={[0, -0.18, 0.08]}
            scale={[1.35, 0.24, 0.32]}
            material={materials.hair}
          >
            <capsuleGeometry args={[0.022, 0.036, 8, 12]} />
          </mesh>
          <mesh
            ref={rightBrowRef}
            position={[0.066, 0.086, 0.168]}
            rotation={[0, 0.18, -0.08]}
            scale={[1.35, 0.24, 0.32]}
            material={materials.hair}
          >
            <capsuleGeometry args={[0.022, 0.036, 8, 12]} />
          </mesh>

          {/* Smooth Curved Lips */}
          <group ref={mouthGroupRef} position={[0, -0.095, 0.168]}>
            <mesh geometry={geometries.smile} material={materials.lips} />
          </group>

          {/* Smooth Center-Parted Dark Chocolate Hair */}
          <mesh position={[0, 0.055, -0.028]} scale={[0.98, 1.15, 1.02]} material={materials.hair}>
            <sphereGeometry args={[0.198, 32, 28]} />
          </mesh>
          <mesh geometry={geometries.backHair} scale={[1.38, 1.0, 0.62]} material={materials.hair} />
          <group ref={hairLeftFlowRef}>
            <mesh geometry={geometries.rightSweep} material={materials.hair} />
          </group>
          <group ref={hairRightFlowRef}>
            <mesh geometry={geometries.leftSweep} material={materials.hair} />
          </group>
        </group>
      </group>
    </group>
  );
};
