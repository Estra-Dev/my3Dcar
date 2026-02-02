import { CubeCamera, Environment, OrbitControls, PerspectiveCamera } from '@react-three/drei'
import { Canvas } from '@react-three/fiber'
import React, { Suspense } from 'react'
import Ground from './components/Ground'
import { Car } from './components/Car'
import Rings from './components/Rings'
import { Boxes } from './components/Boxes'
import { Bloom, ChromaticAberration, DepthOfField, EffectComposer } from '@react-three/postprocessing'
import { BlendFunction } from 'postprocessing'
import FloatingGrid from './components/FloatingGrid'


const CarShow = () => {
  return (
    <>
      <OrbitControls maxPolarAngle={1.45} target={[0, 0.35, 0]} />
      <ambientLight intensity={0.089} />
      <PerspectiveCamera makeDefault fov={50} position={[3, 2, 5]} />

      <color args={[0, 0, 0]} attach={"background"} />

      <CubeCamera frames={Infinity} resolution={256}>
        {
          (texture) => (
            <>
              <Environment map={texture} />
              <Car />
              <Boxes />
            </>
          )
        }
      </CubeCamera>

      <spotLight 
        shadow-bias={-0.0001}
        color={[1, 0.25, 0.7]}
        intensity={15}
        angle={0.6}
        penumbra={0.5}
        castShadow
        position={[5, 5, 0]}
      />

      <spotLight 
        shadow-bias={-0.0001}
        color={[0.14, 0.5, 1]}
        intensity={20}
        angle={0.6}
        penumbra={0.5}
        castShadow
        position={[-5, 5, 0]}
      />
      <Rings />
      <Ground />
      <FloatingGrid />

      <EffectComposer>
        {/* <DepthOfField focusDistance={0.0035} focalLength={0.01} bokehScale={3} height={480} /> */}
        <Bloom 
          blendFunction={BlendFunction.ADD}
          intensity={1.3}
          width={300}
          height={300}
          kernelSize={5}
          luminanceThreshold={0.65}
          luminanceSmoothing={0.025}
        />

        <ChromaticAberration 
          blendFunction={BlendFunction.NORMAL}
          offset={[0.0005, 0.0012]}
        />

      </EffectComposer>

      
    </>
  )
}

const App = () => {
  return (
    <div style={{height: "100vh"}}>
      <Canvas shadows>
        <Suspense fallback={null}>
          <CarShow />
          
        </Suspense>
        
      </Canvas>
    </div>
  )
}

export default App
