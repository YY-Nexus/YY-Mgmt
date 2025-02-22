"use client"

import { useState, useEffect } from "react"
import { useSpring, animated } from "@react-spring/web"
import { Canvas } from "@react-three/fiber"
import { Text } from "@react-three/drei"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

const CaptchaText = ({ text }) => {
  return (
    <Text position={[0, 0, 0]} fontSize={0.5} color="white" anchorX="center" anchorY="middle">
      {text}
    </Text>
  )
}

export const Captcha3D = ({ value, onChange }) => {
  const [captchaText, setCaptchaText] = useState("")
  const [focused, setFocused] = useState(false)

  const springProps = useSpring({
    borderColor: focused ? "rgba(59, 130, 246, 0.8)" : "rgba(255, 255, 255, 0.2)",
    boxShadow: focused
      ? "0 0 0 2px rgba(59, 130, 246, 0.3), 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)"
      : "0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)",
  })

  useEffect(() => {
    generateCaptcha()
  }, [])

  const generateCaptcha = () => {
    const text = Math.random().toString(36).substring(2, 8).toUpperCase()
    setCaptchaText(text)
  }

  return (
    <div className="space-y-2">
      <Label htmlFor="captcha" className="text-white">
        验证码
      </Label>
      <div className="flex space-x-2">
        <animated.div style={springProps} className="rounded-md overflow-hidden flex-1">
          <Input
            id="captcha"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            placeholder="请输入验证码"
            className="bg-white/10 border-transparent text-white placeholder:text-gray-400"
          />
        </animated.div>
        <div className="w-24 h-10 relative">
          <Canvas>
            <ambientLight intensity={0.5} />
            <pointLight position={[10, 10, 10]} />
            <CaptchaText text={captchaText} />
          </Canvas>
          <button
            type="button"
            onClick={generateCaptcha}
            className="absolute inset-0 bg-transparent"
            aria-label="Refresh Captcha"
          />
        </div>
      </div>
    </div>
  )
}

