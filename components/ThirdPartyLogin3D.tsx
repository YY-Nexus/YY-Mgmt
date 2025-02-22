import { useSpring, animated } from "@react-spring/web"
import { Button } from "@/components/button"
import { Icons } from "@/components/ui/icons"

const ThirdPartyButton = ({ icon: Icon, color }) => {
  const [springProps, set] = useSpring(() => ({
    scale: 1,
    rotateY: 0,
  }))

  return (
    <animated.div
      style={springProps}
      onMouseEnter={() => set({ scale: 1.1, rotateY: 180 })}
      onMouseLeave={() => set({ scale: 1, rotateY: 0 })}
    >
      <Button variant="outline" size="icon" className={`bg-white/10 border-white/20 text-${color}-500`}>
        <Icon className="h-5 w-5" />
      </Button>
    </animated.div>
  )
}

export const ThirdPartyLogin3D = () => {
  return (
    <div className="flex justify-center space-x-4">
      <ThirdPartyButton icon={Icons.wechat} color="green" />
      <ThirdPartyButton icon={Icons.alipay} color="blue" />
      <ThirdPartyButton icon={Icons.qq} color="blue" />
    </div>
  )
}

