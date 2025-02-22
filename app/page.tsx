import Image from "next/image"
import { Button } from "@/components/ui/button"

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-8">
      <div className="max-w-2xl text-center">
        {/* 使用本地图片作为替代方案 */}
        <div className="mb-12">
          <Image src="/next.svg" alt="Next.js Logo" width={180} height={37} priority />
        </div>

        <div className="mb-12 space-y-4 text-lg">
          <div className="flex items-center gap-2">
            <span>1.</span>
            <span>通过编辑开始。</span>
            <code className="rounded bg-muted px-2 py-1">app/page.tsx</code>
          </div>
          <div className="flex items-center gap-2">
            <span>2.</span>
            <span>保存并立即查看您的更改。</span>
          </div>
        </div>

        <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
          <Button size="lg" className="gap-2">
            <span className="text-lg">▲</span>
            立即部署
          </Button>
          <Button variant="outline" size="lg">
            阅读我们的文档
          </Button>
        </div>
      </div>
    </div>
  )
}

