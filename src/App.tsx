import React, { useRef } from "react";
import { Canvas } from "@react-three/fiber";
import {
  View,
  Bounds,
  OrthographicCamera,
  OrbitControls,
  PerspectiveCamera,
  Environment,
  ArcballControls,
  PivotControls,
  Html,
  Center,
} from "@react-three/drei";
import "./App.css";
import { Shiba } from "./components/Shiba";

// A simple placeholder component for the "Soda" model.
// Props are typed for a clean and reusable component.
type SodaProps = {
  scale?: number;
  position?: [number, number, number];
  wireframe?: boolean;
};

const Soda: React.FC<SodaProps> = ({
  scale = 1,
  position = [0, 0, 0],
  wireframe = false,
}) => {
  return (
    <mesh scale={scale} position={position}>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color="skyblue" wireframe={wireframe} />
    </mesh>
  );
};

// Define a union type for the available presets to ensure type safety.
type LightPreset = "lobby" | "city" | "dawn" | "warehouse";

// The Lights component with its props typed.
type LightsProps = {
  preset: LightPreset;
  controls?: boolean;
};

const Lights: React.FC<LightsProps> = ({ preset, controls = true }) => {
  return (
    <>
      <ambientLight intensity={1} />
      <pointLight position={[20, 30, 10]} />
      <pointLight position={[-10, -10, -10]} color="blue" />
      <Environment preset={preset} />
    </>
  );
};

export function App() {
  // Use useRef with the correct type for the DOM element it will be attached to.
  const ref = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={ref}
      className="container"
      style={{ height: "100vh", width: "100%", position: "relative" }}
    >
      {/* Each View component now has the correct props and types */}
      <View index={11} style={{ position: "relative", overflow: "hidden" }}>
        <color attach="background" args={["#fed200"]} />
        <PerspectiveCamera makeDefault position={[0, 0, 4]} />
        <Lights preset="lobby" />
        <Shiba />
        <OrbitControls makeDefault />
      </View>
      <View index={12} style={{ position: "relative", overflow: "hidden" }}>
        <color attach="background" args={["#fed200"]} />
        <PerspectiveCamera makeDefault position={[0, 0, 4]} />
        <Lights preset="lobby" />
        <Shiba />
        <OrbitControls makeDefault />
      </View>
      <View index={13} style={{ position: "relative", overflow: "hidden" }}>
        <color attach="background" args={["#fed200"]} />
        <PerspectiveCamera makeDefault position={[0, 0, 4]} />
        <Lights preset="lobby" />
        <Shiba />
        <OrbitControls makeDefault />
      </View>
      <View index={1} style={{ position: "relative", overflow: "hidden" }}>
        <color attach="background" args={["#fed200"]} />
        <PerspectiveCamera makeDefault position={[0, 0, 4]} />
        <Lights preset="lobby" />
        <Soda scale={3} position={[0, -0.75, 0]} />
        <OrbitControls makeDefault />
      </View>
      <View index={2} style={{ position: "relative", overflow: "hidden" }}>
        <color attach="background" args={["#feabda"]} />
        <Lights controls={false} preset="city" />
        <OrthographicCamera makeDefault position={[0, 0, 4]} zoom={100} />
        <Bounds fit clip observe>
          <Soda scale={3} position={[0, -0.75, 0]} />
        </Bounds>
        <ArcballControls makeDefault />
      </View>
      <View index={3} style={{ position: "relative", overflow: "hidden" }}>
        <color attach="background" args={["#bbfeeb"]} />
        <PerspectiveCamera makeDefault position={[0, 0, 4]} />
        <Lights preset="dawn" />
        <Soda scale={3} position={[0, -0.75, 0]} />
        <Html>
          <p style={{ color: "#fed200" }}>this is html</p>
        </Html>
        <OrbitControls makeDefault />
      </View>
      <View index={4} style={{ position: "relative", overflow: "hidden" }}>
        <color attach="background" args={["#d6edf3"]} />
        <PerspectiveCamera makeDefault position={[-1, 1, 1]} fov={25} />
        <Lights preset="warehouse" />
        <OrbitControls makeDefault />
        <PivotControls depthTest={false} scale={0.15} anchor={[0, 0, 0]}>
          <Center>
            <Soda wireframe />
          </Center>
        </PivotControls>
      </View>

      {/* Type the eventSource to be an HTMLElement or null. */}
      <Canvas
        eventSource={ref}
        className="canvas"
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          pointerEvents: "none",
        }}
      >
        <View.Port />
      </Canvas>
    </div>
  );
}

export default App;
