"use client"

import { useState } from "react"
import { useSpring, animated } from "@react-spring/web"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Icons } from "@/components/ui/icons"

export const PasswordField3D = ({ id, label, value, onChange, showPassword, setShowPassword }) => {
  const [focused, setFocused] = useState(false)
  const [error, setError] = useState(false)

  const springProps = useSpring({
    borderColor: error ? "rgba(239, 68, 68, 0.8)" : focused ? "rgba(59, 130, 246, 0.8)" : "rgba(255, 255, 255, 0.2)",
    boxShadow: error
      ? "0 0 0 2px rgba(239, 68, 68, 0.3), 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)"
      : focused
        ? "0 0 0 2px rgba(59, 130, 246, 0.3), 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)"
        : "0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)",
  })

  const handleChange = (e) => {
    const newValue = e.target.value
    onChange(newValue)
    setError(newValue.length > 0 && newValue.length < 6)
  }

  return (
    <div className="space-y-2">
      <Label htmlFor={id} className="text-white">
        {label}
      </Label>
      <animated.div style={springProps} className="rounded-md overflow-hidden relative">
        <Input
          id={id}
          type={showPassword ? "text" : "password"}
          value={value}
          onChange={handleChange}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder="请输入密码"
          className="bg-white/10 border-transparent text-white placeholder:text-gray-400 pr-10"
        />
        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
        >
          {showPassword ? <Icons.eyeOff /> : <Icons.eye />}
        </button>
      </animated.div>
      {error && <p className="text-red-500 text-sm">密码长度至少为6位</p>}
    </div>
  )
}

