import { useSpring, animated } from "@react-spring/web"
import { Button } from "@/components/button"
import { Icons } from "@/components/ui/icons"

export const LoginButton3D = ({ loading, success }) => {
  const springProps = useSpring({
    scale: loading ? 0.95 : 1,
    backgroundColor: success ? "rgb(34, 197, 94)" : "rgb(59, 130, 246)",
  })

  return (
    <animated.div style={springProps}>
      <Button
        type="submit"
        className="w-full text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
        disabled={loading || success}
      >
        {loading ? <Icons.spinner className="mr-2 h-4 w-4 animate-spin" /> : success ? "登录成功" : "登录"}
      </Button>
    </animated.div>
  )
}

