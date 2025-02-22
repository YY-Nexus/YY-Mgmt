"use client"

import type React from "react"

import { useState, useRef, useMemo, useEffect, Suspense } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { Environment, OrbitControls, useGLTF, Text, useTexture, Preload } from "@react-three/drei"
import { Icons } from "@/components/ui/icons"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { motion, AnimatePresence } from "framer-motion"
import * as THREE from "three"
import { Howl } from "howler"
import { isMobile } from "react-device-detect"
import { InputField3D } from "@/components/InputField3D"
import { PasswordField3D } from "@/components/PasswordField3D"
import { Captcha3D } from "@/components/Captcha3D"
import { LoginButton3D } from "@/components/LoginButton3D"
import { ThirdPartyLogin3D } from "@/components/ThirdPartyLogin3D"

const SmartDevice = ({ position, modelPath, name, onClick, isActive }) => {
  const { scene } = useGLTF(modelPath)
  const [hovered, setHovered] = useState(false)

  useEffect(() => {
    document.body.style.cursor = hovered ? "pointer" : "auto"
  }, [hovered])

  return (
    <group position={position}>
      <mesh
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
        onClick={() => onClick(name)}
        scale={hovered ? [1.1, 1.1, 1.1] : [1, 1, 1]}
      >
        <primitive object={scene} />
      </mesh>
      <Text position={[0, 1, 0]} fontSize={0.2} color={isActive ? "#00ff00" : "#ffffff"}>
        {name}
      </Text>
    </group>
  )
}

const DataParticles = ({ count = isMobile ? 500 : 1000 }) => {
  const particles = useMemo(() => {
    const temp = new Float32Array(count * 3)
    for (let i = 0; i < temp.length; i += 3) {
      temp[i] = (Math.random() - 0.5) * 10
      temp[i + 1] = Math.random() * 5
      temp[i + 2] = (Math.random() - 0.5) * 10
    }
    return temp
  }, [count])

  useFrame((state) => {
    const time = state.clock.getElapsedTime()
    for (let i = 0; i < particles.length; i += 3) {
      particles[i + 1] = Math.sin(time + particles[i]) * 2
    }
  })

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute
          attachObject={["attributes", "position"]}
          count={particles.length / 3}
          array={particles}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial size={0.05} color="#00ffff" />
    </points>
  )
}

const SmartLightbulb = ({ position, isOn }) => {
  const bulbMaterial = useRef()

  useFrame(() => {
    if (isOn && bulbMaterial.current) {
      bulbMaterial.current.emissiveIntensity = 0.5 + Math.sin(Date.now() * 0.005) * 0.1
    }
  })

  return (
    <mesh position={position}>
      <sphereGeometry args={[0.2, 32, 32]} />
      <meshStandardMaterial
        ref={bulbMaterial}
        color={isOn ? "#ffff00" : "#888888"}
        emissive={isOn ? "#ffff00" : "#000000"}
        emissiveIntensity={isOn ? 0.5 : 0}
      />
    </mesh>
  )
}

const SmartDoorLock = ({ position, isLocked }) => {
  const lockTexture = useTexture("/textures/lock_texture.png")

  return (
    <mesh position={position} rotation={[0, Math.PI / 2, 0]}>
      <boxGeometry args={[0.2, 0.3, 0.1]} />
      <meshStandardMaterial map={lockTexture} color={isLocked ? "#ff0000" : "#00ff00"} />
    </mesh>
  )
}

const SmartHome = () => {
  const [timeOfDay, setTimeOfDay] = useState(0)
  const [deviceStatus, setDeviceStatus] = useState({
    智能电视: false,
    智能音箱: false,
    智能恒温器: false,
    智能灯泡: false,
    智能门锁: true,
  })
  const lightRef = useRef()

  const activateSound = useMemo(() => new Howl({ src: ["/sounds/activate.mp3"] }), [])
  const deactivateSound = useMemo(() => new Howl({ src: ["/sounds/deactivate.mp3"] }), [])

  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    setTimeOfDay((Math.sin(t * 0.1) + 1) / 2)
  })

  const handleDeviceClick = (name) => {
    setDeviceStatus((prev) => {
      const newStatus = { ...prev, [name]: !prev[name] }

      if (newStatus[name]) {
        activateSound.play()
      } else {
        deactivateSound.play()
      }

      // 设备联动逻辑
      if (name === "智能门锁" && !newStatus[name]) {
        // 门锁打开时，开灯
        newStatus["智能灯泡"] = true
      }
      if (name === "智能恒温器" && newStatus[name]) {
        // 恒温器开启时，关闭电视
        newStatus["智能电视"] = false
      }

      return newStatus
    })
  }

  return (
    <>
      <ambientLight intensity={0.5 + timeOfDay * 0.5} />
      <pointLight
        ref={lightRef}
        position={[0, 5, 0]}
        intensity={1 - timeOfDay * 0.5}
        color={new THREE.Color(1, 1 - timeOfDay * 0.5, 1 - timeOfDay * 0.7)}
      />

      <SmartDevice
        position={[-2, 0, -3]}
        modelPath="/models/smart_tv.glb"
        name="智能电视"
        onClick={handleDeviceClick}
        isActive={deviceStatus["智能电视"]}
      />
      <SmartDevice
        position={[2, 0, -3]}
        modelPath="/models/smart_speaker.glb"
        name="智能音箱"
        onClick={handleDeviceClick}
        isActive={deviceStatus["智能音箱"]}
      />
      <SmartDevice
        position={[0, 0, -4]}
        modelPath="/models/smart_thermostat.glb"
        name="智能恒温器"
        onClick={handleDeviceClick}
        isActive={deviceStatus["智能恒温器"]}
      />

      <SmartLightbulb position={[0, 3, 0]} isOn={deviceStatus["智能灯泡"]} />
      <SmartDoorLock position={[4, 1, -2]} isLocked={deviceStatus["智能门锁"]} />

      <DataParticles />

      <Text position={[0, 2, -3]} fontSize={0.3} color="#ffffff">
        {Object.entries(deviceStatus)
          .filter(([_, status]) => status)
          .map(([name]) => name)
          .join(", ") || "无设备激活"}
      </Text>

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.5, 0]}>
        <planeGeometry args={[10, 10]} />
        <meshStandardMaterial color="#cccccc" />
      </mesh>

      <Environment preset="apartment" />
    </>
  )
}

const LoadingScreen = () => (
  <div className="absolute inset-0 flex items-center justify-center bg-black text-white">
    <Icons.spinner className="w-8 h-8 animate-spin" />
    <span className="ml-2">加载中...</span>
  </div>
)

export default function LoginPage() {
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState("")
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [captcha, setCaptcha] = useState("")
  const [loginSuccess, setLoginSuccess] = useState(false)

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")

    try {
      // Simulating API call
      await new Promise((resolve) => setTimeout(resolve, 2000))
      if (username === "admin" && password === "password") {
        setLoginSuccess(true)
        setTimeout(() => {
          // Redirect to home page
          window.location.href = "/home"
        }, 2000)
      } else {
        throw new Error("Invalid credentials")
      }
    } catch (err) {
      setError("登录失败，请检查用户名和密码")
    } finally {
      setLoading(false)
    }
  }

  const handleForgotPassword = () => {
    // Redirect to password reset page
    window.location.href = "/reset-password"
  }

  const handleRegister = () => {
    // Redirect to registration page
    window.location.href = "/register"
  }

  return (
    <div className="min-h-screen w-full relative">
      <div className="absolute inset-0 z-0">
        <Canvas camera={{ position: [0, 2, 8], fov: 50 }}>
          <Suspense fallback={null}>
            <SmartHome />
            <Preload all />
          </Suspense>
          <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} />
        </Canvas>
      </div>

      <div className="relative z-10 min-h-screen flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md"
        >
          <div className="backdrop-blur-md bg-white/10 p-8 rounded-xl shadow-2xl border border-white/20">
            <div className="space-y-2 text-center mb-8">
              <h1 className="text-3xl font-bold text-white">智能家居控制中心</h1>
              <p className="text-gray-200">请登录以继续使用</p>
            </div>

            <AnimatePresence>
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  <Alert variant="destructive" className="mb-6">
                    <AlertDescription>{error}</AlertDescription>
                  </Alert>
                </motion.div>
              )}
            </AnimatePresence>

            <form onSubmit={handleLogin} className="space-y-6">
              <InputField3D
                id="username"
                label="用户名/手机号/邮箱"
                value={username}
                onChange={setUsername}
                placeholder="请输入用户名"
                autoComplete="username"
              />

              <PasswordField3D
                id="password"
                label="密码"
                value={password}
                onChange={setPassword}
                showPassword={showPassword}
                setShowPassword={setShowPassword}
              />

              <Captcha3D value={captcha} onChange={setCaptcha} />

              <div className="flex items-center justify-between">
                <button
                  type="button"
                  onClick={handleForgotPassword}
                  className="text-sm text-blue-400 hover:text-blue-300"
                >
                  忘记密码？
                </button>
                <button type="button" onClick={handleRegister} className="text-sm text-blue-400 hover:text-blue-300">
                  立即注册
                </button>
              </div>

              <LoginButton3D loading={loading} success={loginSuccess} />

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t border-white/20" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-black px-2 text-gray-400">其他登录方式</span>
                </div>
              </div>

              <ThirdPartyLogin3D />
            </form>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

