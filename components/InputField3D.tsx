"use client"

import { useState, useEffect } from "react"
import { useSpring, animated } from "@react-spring/web"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export const InputField3D = ({ id, label, value, onChange, placeholder, autoComplete }) => {
  const [focused, setFocused] = useState(false)

  const springProps = useSpring({
    borderColor: focused ? "rgba(59, 130, 246, 0.8)" : "rgba(255, 255, 255, 0.2)",
    boxShadow: focused
      ? "0 0 0 2px rgba(59, 130, 246, 0.3), 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)"
      : "0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)",
  })

  useEffect(() => {
    if (autoComplete && !value) {
      // Simulating auto-fill functionality
      const savedUsername = localStorage.getItem("savedUsername")
      if (savedUsername) {
        onChange(savedUsername)
      }
    }
  }, [autoComplete, onChange, value])

  return (
    <div className="space-y-2">
      <Label htmlFor={id} className="text-white">
        {label}
      </Label>
      <animated.div style={springProps} className="rounded-md overflow-hidden">
        <Input
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder={placeholder}
          className="bg-white/10 border-transparent text-white placeholder:text-gray-400"
          autoComplete={autoComplete}
        />
      </animated.div>
    </div>
  )
}

