import { ContactShadows, Html, OrbitControls, RoundedBox, Text } from '@react-three/drei';
import { Canvas, useFrame, type ThreeEvent } from '@react-three/fiber';
import { useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import type { FridgeIngredient } from '../../types/recipe';
import { DEFAULT_VISUAL, INGREDIENT_VISUALS, type IngredientVisual } from './ingredientVisuals';

interface Fridge3DProps {
  items: FridgeIngredient[];
  selectedIds: Set<string>;
  doorOpen: boolean;
  onToggleDoor: () => void;
  onToggleIngredient: (id: string) => void;
}

const SHELF_Y = [1.4, 0.52, -0.36, -1.24] as const;
const MAX_SHELF_ITEMS = 16;

function shortLabel(name: string): string {
  const clean = name
    .replace(/\s*\([^)]*\)/g, '')
    .replace(/Chilli Powder/i, 'Chilli Pwd')
    .replace(/Ginger-Garlic Paste/i, 'G-G Paste')
    .trim();
  return clean.length > 13 ? `${clean.slice(0, 12)}…` : clean;
}

function ItemGeometry({ visual }: { visual: IngredientVisual }) {
  switch (visual.shape) {
    case 'bottle':
      return (
        <group position={[0, 0.22, 0]}>
          <mesh castShadow receiveShadow>
            <cylinderGeometry args={[0.1, 0.12, 0.34, 18]} />
            <meshStandardMaterial color={visual.color} roughness={0.42} metalness={0.04} />
          </mesh>
          <mesh position={[0, 0.21, 0]} castShadow>
            <cylinderGeometry args={[0.052, 0.082, 0.11, 16]} />
            <meshStandardMaterial color={visual.color} roughness={0.42} />
          </mesh>
          <mesh position={[0, 0.27, 0]} castShadow>
            <cylinderGeometry args={[0.058, 0.058, 0.055, 16]} />
            <meshStandardMaterial color={visual.accent ?? '#C62828'} roughness={0.5} />
          </mesh>
        </group>
      );
    case 'jar':
      return (
        <group position={[0, 0.18, 0]}>
          <mesh castShadow receiveShadow>
            <cylinderGeometry args={[0.12, 0.12, 0.28, 18]} />
            <meshStandardMaterial color={visual.color} roughness={0.52} />
          </mesh>
          <mesh position={[0, 0.165, 0]} castShadow>
            <cylinderGeometry args={[0.11, 0.11, 0.06, 18]} />
            <meshStandardMaterial color={visual.accent ?? '#2B1A12'} roughness={0.55} />
          </mesh>
          <mesh position={[0, 0, 0.108]}>
            <boxGeometry args={[0.13, 0.1, 0.022]} />
            <meshStandardMaterial color="#FFF6E5" roughness={0.75} />
          </mesh>
        </group>
      );
    case 'carton':
      return (
        <group position={[0, 0.21, 0]}>
          <RoundedBox args={[0.24, 0.36, 0.2]} radius={0.03} smoothness={3} castShadow receiveShadow>
            <meshStandardMaterial color={visual.color} roughness={0.58} />
          </RoundedBox>
          <mesh position={[0, 0.04, 0.102]}>
            <boxGeometry args={[0.2, 0.11, 0.014]} />
            <meshStandardMaterial color={visual.accent ?? '#F2A900'} roughness={0.6} />
          </mesh>
          <mesh position={[0.055, 0.205, 0.02]}>
            <cylinderGeometry args={[0.032, 0.032, 0.045, 14]} />
            <meshStandardMaterial color={visual.accent ?? '#C62828'} roughness={0.5} />
          </mesh>
        </group>
      );
    case 'packet':
      return (
        <group position={[0, 0.19, 0]}>
          <RoundedBox args={[0.26, 0.35, 0.15]} radius={0.04} smoothness={3} castShadow receiveShadow>
            <meshStandardMaterial color={visual.color} roughness={0.78} />
          </RoundedBox>
          <mesh position={[0, 0.04, 0.078]}>
            <boxGeometry args={[0.18, 0.085, 0.01]} />
            <meshStandardMaterial color={visual.accent ?? '#C62828'} roughness={0.65} />
          </mesh>
        </group>
      );
    case 'eggTray':
      return (
        <group position={[0, 0.075, 0]}>
          <RoundedBox args={[0.4, 0.075, 0.26]} radius={0.02} smoothness={2} castShadow receiveShadow>
            <meshStandardMaterial color={visual.accent ?? '#D9C3A3'} roughness={0.82} />
          </RoundedBox>
          {[-0.115, 0, 0.115].map((x) =>
            [-0.06, 0.06].map((z) => (
              <mesh key={`${x}-${z}`} position={[x, 0.088, z]} scale={[0.85, 1.18, 0.85]} castShadow>
                <sphereGeometry args={[0.052, 14, 14]} />
                <meshStandardMaterial color={visual.color} roughness={0.48} />
              </mesh>
            )),
          )}
        </group>
      );
    case 'tray':
      return (
        <group position={[0, 0.095, 0]}>
          <RoundedBox args={[0.38, 0.1, 0.26]} radius={0.03} smoothness={3} castShadow receiveShadow>
            <meshStandardMaterial color={visual.accent ?? '#FFF6E5'} roughness={0.48} />
          </RoundedBox>
          <mesh position={[-0.055, 0.075, 0]} scale={[1.08, 0.62, 0.86]} castShadow>
            <sphereGeometry args={[0.105, 14, 14]} />
            <meshStandardMaterial color={visual.color} roughness={0.55} />
          </mesh>
          <mesh position={[0.085, 0.065, 0.02]} scale={[0.88, 0.56, 0.78]} castShadow>
            <sphereGeometry args={[0.09, 14, 14]} />
            <meshStandardMaterial color={visual.color} roughness={0.55} />
          </mesh>
        </group>
      );
    case 'leaves':
      return (
        <group position={[0, 0.13, 0]}>
          {[
            [-0.075, 0.02, 0.02, 0.3],
            [0.075, 0.03, -0.02, -0.35],
            [0, 0.075, 0, 0.1],
          ].map(([x, y, z, rz], idx) => (
            <mesh
              key={idx}
              position={[x, y, z]}
              rotation={[0.25, idx * 1.1, rz]}
              scale={[1.1, 0.38, 0.82]}
              castShadow
            >
              <sphereGeometry args={[0.135, 14, 12]} />
              <meshStandardMaterial color={idx === 1 ? visual.accent ?? visual.color : visual.color} roughness={0.68} />
            </mesh>
          ))}
        </group>
      );
    case 'elongated':
      return (
        <group position={[0, 0.115, 0]}>
          <mesh rotation={[0, 0.25, Math.PI / 2.25]} castShadow receiveShadow>
            <capsuleGeometry args={[0.09, 0.18, 8, 16]} />
            <meshStandardMaterial color={visual.color} roughness={0.5} />
          </mesh>
          <mesh position={[-0.13, 0.055, -0.025]} rotation={[0, 0, 0.5]} castShadow>
            <coneGeometry args={[0.042, 0.085, 10]} />
            <meshStandardMaterial color={visual.accent ?? '#3D6B2A'} roughness={0.65} />
          </mesh>
        </group>
      );
    case 'bulb':
      return (
        <group position={[0, 0.14, 0]}>
          <mesh castShadow receiveShadow scale={[1.05, 0.9, 1.05]}>
            <sphereGeometry args={[0.14, 18, 16]} />
            <meshStandardMaterial color={visual.color} roughness={0.58} />
          </mesh>
          <mesh position={[0, 0.13, 0]} castShadow>
            <coneGeometry args={[0.042, 0.08, 10]} />
            <meshStandardMaterial color={visual.accent ?? '#E8D8C8'} roughness={0.68} />
          </mesh>
        </group>
      );
    case 'bowl':
      return (
        <group position={[0, 0.1, 0]}>
          <mesh castShadow receiveShadow>
            <cylinderGeometry args={[0.18, 0.115, 0.125, 18]} />
            <meshStandardMaterial color="#FFF6E5" roughness={0.48} />
          </mesh>
          <mesh position={[0, 0.068, 0]} scale={[1.12, 0.44, 1.12]} castShadow>
            <sphereGeometry args={[0.125, 14, 12]} />
            <meshStandardMaterial color={visual.color} roughness={0.65} />
          </mesh>
        </group>
      );
    case 'round':
    default:
      return (
        <group position={[0, 0.14, 0]}>
          <mesh castShadow receiveShadow>
            <sphereGeometry args={[0.138, 18, 16]} />
            <meshStandardMaterial color={visual.color} roughness={0.52} />
          </mesh>
          {visual.accent && (
            <mesh position={[0, 0.132, 0]}>
              <cylinderGeometry args={[0.015, 0.024, 0.055, 8]} />
              <meshStandardMaterial color={visual.accent} roughness={0.65} />
            </mesh>
          )}
        </group>
      );
  }
}

interface ShelfItemProps {
  item: FridgeIngredient;
  position: [number, number, number];
  selected: boolean;
  onToggle: (id: string) => void;
}

function ShelfItem({ item, position, selected, onToggle }: ShelfItemProps) {
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);
  const visual = INGREDIENT_VISUALS[item.id] ?? DEFAULT_VISUAL;

  useFrame((_state, delta) => {
    const group = groupRef.current;
    if (!group) return;
    const targetY = position[1] + (hovered ? 0.075 : selected ? 0.035 : 0);
    const targetScale = hovered ? 1.12 : selected ? 1.04 : 1;
    group.position.y = THREE.MathUtils.lerp(group.position.y, targetY, Math.min(1, delta * 12));
    const nextScale = THREE.MathUtils.lerp(group.scale.x, targetScale, Math.min(1, delta * 12));
    group.scale.setScalar(nextScale);
  });

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    onToggle(item.id);
  };

  return (
    <group>
      <group
        ref={groupRef}
        position={position}
        onClick={handleClick}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          setHovered(false);
          document.body.style.cursor = 'auto';
        }}
      >
        {(selected || hovered) && (
          <mesh position={[0, 0.012, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[0.16, 0.225, 28]} />
            <meshStandardMaterial
              color={selected ? '#C62828' : '#F2A900'}
              emissive={selected ? '#C62828' : '#F2A900'}
              emissiveIntensity={0.3}
              side={THREE.DoubleSide}
            />
          </mesh>
        )}

        <ItemGeometry visual={visual} />

        {hovered && (
          <Html position={[0, 0.58, 0]} center distanceFactor={6.5} style={{ pointerEvents: 'none' }}>
          <div className="whitespace-nowrap rounded-full border-2 border-brown bg-cream px-3 py-1 text-center font-body text-xs font-medium text-brown shadow-md">
            {item.name}
            <span className="ml-1.5 text-[10px] font-medium uppercase text-chilli">
              {selected ? 'Selected' : '+ Add'}
            </span>
          </div>
          </Html>
        )}
      </group>

      {/* Crisp 3D shelf-lip label aligned directly under the item in Ubuntu 500 */}
      <Text
        font="/fonts/Ubuntu-Medium.ttf"
        position={[position[0], position[1] - 0.032, 0.615]}
        fontSize={0.072}
        color={selected ? '#FFF6E5' : '#2B1A12'}
        anchorX="center"
        anchorY="middle"
        maxWidth={0.5}
      >
        {shortLabel(item.name)}
      </Text>
      {selected && (
        <mesh position={[position[0], position[1] - 0.032, 0.608]}>
          <planeGeometry args={[0.5, 0.1]} />
          <meshBasicMaterial color="#C62828" />
        </mesh>
      )}
    </group>
  );
}

function FridgeScene({
  items,
  selectedIds,
  doorOpen,
  onToggleDoor,
  onToggleIngredient,
}: Fridge3DProps) {
  const doorPivotRef = useRef<THREE.Group>(null);
  const cabinetGroupRef = useRef<THREE.Group>(null);
  const interiorLightRef = useRef<THREE.PointLight>(null);

  const visibleItems = useMemo(() => items.slice(0, MAX_SHELF_ITEMS), [items]);

  const placedItems = useMemo(() => {
    const columns = 4;
    return visibleItems.map((item, idx) => {
      const shelfIndex = Math.floor(idx / columns);
      const colIndex = idx % columns;
      const itemsOnThisShelf = Math.min(columns, visibleItems.length - shelfIndex * columns);
      const spacing = itemsOnThisShelf === 1 ? 0 : 0.56;
      const startX = -((itemsOnThisShelf - 1) * spacing) / 2;
      const x = startX + colIndex * spacing;
      const y = SHELF_Y[shelfIndex] ?? SHELF_Y[SHELF_Y.length - 1];
      const z = 0.2 + (colIndex % 2 === 0 ? 0.06 : -0.04);
      return { item, position: [x, y, z] as [number, number, number] };
    });
  }, [visibleItems]);

  useFrame((_state, delta) => {
    const step = Math.min(1, delta * 5.5);
    if (doorPivotRef.current) {
      // Hinge swings cleanly to ~98° open, flush 0° when closed.
      const targetAngle = doorOpen ? -Math.PI * 0.54 : 0;
      doorPivotRef.current.rotation.y = THREE.MathUtils.lerp(
        doorPivotRef.current.rotation.y,
        targetAngle,
        step,
      );
    }
    if (cabinetGroupRef.current) {
      // Gently shift the fridge right when open so the swung door stays framed.
      const targetX = doorOpen ? 0.55 : 0;
      cabinetGroupRef.current.position.x = THREE.MathUtils.lerp(
        cabinetGroupRef.current.position.x,
        targetX,
        step,
      );
    }
    if (interiorLightRef.current) {
      const targetIntensity = doorOpen ? 2.4 : 0.4;
      interiorLightRef.current.intensity = THREE.MathUtils.lerp(
        interiorLightRef.current.intensity,
        targetIntensity,
        step,
      );
    }
  });

  const handleDoorClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    onToggleDoor();
  };

  return (
    <>
      {/* Soft, balanced warm lighting rig with zero hotspots */}
      <ambientLight intensity={0.95} color="#FFF6E5" />
      <hemisphereLight args={['#FFFBF2', '#E5C58A', 0.95]} />
      <directionalLight
        position={[4.5, 6.2, 6.5]}
        intensity={1.05}
        color="#FFF8EC"
        castShadow
        shadow-mapSize={[1024, 1024]}
      />
      <directionalLight position={[-4.5, 2.5, 3.5]} intensity={0.55} color="#F7D58B" />
      <pointLight
        ref={interiorLightRef}
        position={[0, 1.2, 1.05]}
        color="#FFF1CC"
        distance={7}
        decay={2}
        intensity={2.4}
      />

      <group ref={cabinetGroupRef} position={[0.55, 0.02, 0]} scale={0.85}>
        {/* Back wall */}
        <RoundedBox args={[2.75, 4.15, 0.22]} radius={0.08} position={[0, 0.1, -0.78]} castShadow receiveShadow>
          <meshStandardMaterial color="#FFF6E5" roughness={0.42} />
        </RoundedBox>
        {/* Warm matte turmeric interior wall */}
        <mesh position={[0, 0.1, -0.66]} receiveShadow>
          <planeGeometry args={[2.35, 3.74]} />
          <meshStandardMaterial color="#F4CE6A" roughness={0.85} />
        </mesh>

        {/* Left & Right walls */}
        <RoundedBox args={[0.2, 4.15, 1.55]} radius={0.06} position={[-1.275, 0.1, -0.05]} castShadow receiveShadow>
          <meshStandardMaterial color="#FFF6E5" roughness={0.42} />
        </RoundedBox>
        <RoundedBox args={[0.2, 4.15, 1.55]} radius={0.06} position={[1.275, 0.1, -0.05]} castShadow receiveShadow>
          <meshStandardMaterial color="#FFF6E5" roughness={0.42} />
        </RoundedBox>

        {/* Top & Bottom caps */}
        <RoundedBox args={[2.75, 0.24, 1.6]} radius={0.08} position={[0, 2.08, -0.03]} castShadow receiveShadow>
          <meshStandardMaterial color="#FFF6E5" roughness={0.42} />
        </RoundedBox>
        <RoundedBox args={[2.75, 0.28, 1.6]} radius={0.08} position={[0, -1.86, -0.03]} castShadow receiveShadow>
          <meshStandardMaterial color="#4A2F21" roughness={0.58} />
        </RoundedBox>

        {/* Fridge feet */}
        {[
          [-1.05, -2.06, 0.45],
          [1.05, -2.06, 0.45],
          [-1.05, -2.06, -0.52],
          [1.05, -2.06, -0.52],
        ].map(([x, y, z], i) => (
          <mesh key={i} position={[x, y, z]} castShadow>
            <cylinderGeometry args={[0.1, 0.12, 0.14, 14]} />
            <meshStandardMaterial color="#3A2419" roughness={0.58} />
          </mesh>
        ))}

        {/* Interior shelves with warm cream front lip for readable labels */}
        {SHELF_Y.map((y) => (
          <group key={y} position={[0, y - 0.04, 0]}>
            <RoundedBox args={[2.32, 0.08, 1.18]} radius={0.025} receiveShadow castShadow>
              <meshStandardMaterial color="#FFFBF2" roughness={0.45} />
            </RoundedBox>
            {/* Front label rail */}
            <mesh position={[0, 0.008, 0.592]}>
              <boxGeometry args={[2.32, 0.115, 0.025]} />
              <meshStandardMaterial color="#EED8AA" roughness={0.62} />
            </mesh>
          </group>
        ))}

        {/* Bottom crisper drawer accent */}
        <mesh position={[0, -1.56, 0.62]}>
          <boxGeometry args={[2.28, 0.26, 0.03]} />
          <meshStandardMaterial color="#F2A900" transparent opacity={0.26} roughness={0.45} />
        </mesh>

        {/* Clickable Ingredients on shelves */}
        {placedItems.map(({ item, position }) => (
          <ShelfItem
            key={item.id}
            item={item}
            position={position}
            selected={selectedIds.has(item.id)}
            onToggle={onToggleIngredient}
          />
        ))}

        {/* Hinged Front Door flush with outer cabinet edges (width 2.75, pivot at x = -1.375) */}
        <group
          ref={doorPivotRef}
          position={[-1.375, 0.11, 0.75]}
          onClick={handleDoorClick}
          onPointerOver={() => {
            document.body.style.cursor = 'pointer';
          }}
          onPointerOut={() => {
            document.body.style.cursor = 'auto';
          }}
        >
          {/* Main door slab */}
          <RoundedBox args={[2.75, 4.18, 0.18]} radius={0.08} position={[1.375, 0, 0.06]} castShadow receiveShadow>
            <meshStandardMaterial color="#FFF6E5" roughness={0.4} />
          </RoundedBox>
          {/* Inner seal gasket */}
          <mesh position={[1.375, 0, -0.032]}>
            <boxGeometry args={[2.46, 3.86, 0.03]} />
            <meshStandardMaterial color="#593B2B" roughness={0.72} />
          </mesh>
          {/* Freezer seam */}
          <mesh position={[1.375, 0.92, 0.155]}>
            <boxGeometry args={[2.56, 0.035, 0.015]} />
            <meshStandardMaterial color="#D9C5A3" roughness={0.6} />
          </mesh>
          {/* Chilli red rounded handles */}
          <mesh position={[2.42, 1.38, 0.25]} castShadow>
            <capsuleGeometry args={[0.055, 0.44, 8, 14]} />
            <meshStandardMaterial color="#C62828" roughness={0.42} />
          </mesh>
          <mesh position={[2.42, 0.05, 0.25]} castShadow>
            <capsuleGeometry args={[0.055, 0.82, 8, 14]} />
            <meshStandardMaterial color="#C62828" roughness={0.42} />
          </mesh>
          {/* Turmeric retro badge on door */}
          <mesh position={[0.64, 1.48, 0.155]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.2, 0.2, 0.02, 24]} />
            <meshStandardMaterial color="#F2A900" roughness={0.48} />
          </mesh>
        </group>
      </group>

      <ContactShadows position={[0, -2.02, 0]} opacity={0.22} scale={10} blur={2.6} far={5} color="#2B1A12" />

      <OrbitControls
        enablePan={false}
        minDistance={6.2}
        maxDistance={10.5}
        minPolarAngle={Math.PI * 0.34}
        maxPolarAngle={Math.PI * 0.56}
        minAzimuthAngle={-Math.PI * 0.28}
        maxAzimuthAngle={Math.PI * 0.25}
      />
    </>
  );
}

export default function Fridge3D(props: Fridge3DProps) {
  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      camera={{ position: [0.35, 0.35, 8.75], fov: 38 }}
      gl={{ antialias: true, powerPreference: 'default' }}
      className="h-full w-full"
    >
      <color attach="background" args={['#FDEAC2']} />
      <FridgeScene {...props} />
    </Canvas>
  );
}
