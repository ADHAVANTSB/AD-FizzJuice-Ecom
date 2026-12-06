"use client";

import { Environment } from "@react-three/drei";
import { assetPath } from "@/lib/assetPath";
import FloatingCan from "../FloatingCan";

// A compact version of the hero bunch for the narrow layout.
const cans = [
  {
    flavor: "blackCherry",
    position: [-0.8, 0.6, 0.15],
    rotation: [0, 0, -0.35],
    scale: 1,
  },
  {
    flavor: "lemonLime",
    position: [0.8, 0.58, -0.15],
    rotation: [0, 0, 0.35],
    scale: 1,
  },
  {
    flavor: "grape",
    position: [-0.45, -0.08, 0.45],
    rotation: [0, 0, 0.12],
    scale: 1,
  },
  {
    flavor: "strawberryLemonade",
    position: [0.45, -0.1, 0.5],
    rotation: [0, 0, -0.12],
    scale: 1,
  },
  {
    flavor: "watermelon",
    position: [0, -0.78, 0.2],
    rotation: [0, 0, 0.05],
    scale: 1,
  },
];

const MobileHeroScene = () => {
  return (
    <>
      <group position={[0, 0.1, -1.95]} rotation={[0, -0.05, 0]}>
        {cans.map(({ flavor, position, rotation, scale }) => (
          <group
            key={flavor}
            position={position}
            rotation={rotation}
            scale={scale}
          >
            <FloatingCan
              flavor={flavor}
              floatSpeed={1.2}
              rotationIntensity={0.25}
              floatIntensity={0.6}
              floatingRange={[-0.03, 0.03]}
            />
          </group>
        ))}
      </group>

      <Environment
        files={assetPath("/hdrs/field.hdr")}
        environmentIntensity={1.4}
      />
      <ambientLight intensity={0.4} />
      <directionalLight position={[3, 4, 5]} intensity={2.5} />
    </>
  );
};

export default MobileHeroScene;
