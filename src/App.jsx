import { useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import { useControls } from 'leva'

/**
 * 交互式3D立方体组件
 * @param {Object} props - 传递给mesh的属性（如position等）
 * @returns {JSX.Element} 渲染的3D立方体
 */
function Box(props) {
  // 获取THREE.Mesh对象的直接引用
  const ref = useRef()
  // 保存悬停和点击状态
  const [hovered, hover] = useState(false)
  const [clicked, click] = useState(false)
  
  // 立方体材质控制器
  const { color, wireframe, opacity } = useControls('立方体材质', {
    color: { value: '#5d75e5', label: '颜色' },
    wireframe: { value: false, label: '线框模式' },
    opacity: { value: 1, min: 0, max: 1, step: 0.1, label: '透明度' }
  }, { collapsed: false })
  // Subscribe this component to the render-loop, rotate the mesh every frame
  useFrame((state, delta) => (ref.current.rotation.x += delta))
  // Return the view, these are regular Threejs elements expressed in JSX
  return (
    <mesh
      {...props}
      ref={ref}
      scale={clicked ? 1.5 : 1}
      onClick={() => click(!clicked)}
      onPointerOver={(event) => {
        event.stopPropagation()
        hover(true)
      }}
      onPointerOut={() => hover(false)}>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial 
        color={hovered ? 'hotpink' : color} 
        wireframe={wireframe}
        transparent={opacity < 1}
        opacity={opacity}
      />
    </mesh>
  )
}

/**
 * 主应用组件 - 渲染3D场景
 * @returns {JSX.Element} 包含3D Canvas的主应用
 */
export default function App() {
  // 光照控制器
  const { spotLightAngle } = useControls('光照设置', {
    spotLightAngle: { value: 0.15, min: 0, max: 1, step: 0.01, label: '聚光灯角度' },
  })
  
  // 场景控制器
  const { showGrid } = useControls('场景设置', {
    showGrid: { value: false, label: '显示网格' },
  })
  
  return (
    <Canvas>
      <ambientLight intensity={Math.PI / 2} />
      <spotLight position={[10, 10, 10]} angle={spotLightAngle} penumbra={1} decay={0} intensity={Math.PI} />
      <pointLight position={[-10, -10, -10]} decay={0} intensity={Math.PI} />
      
      {showGrid && <gridHelper args={[10, 10]} />}
      
      <Box position={[-1.2, 0, 0]} />
      <Box position={[1.2, 0, 0]} />
      <OrbitControls enablePan={true} enableZoom={true} enableRotate={true} />
    </Canvas>
  )
}
