export default function ContactPage() {
    return (
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold mb-4">联系我们</h1>
        <p className="text-gray-600 mb-4">如果您有任何问题或建议，请随时与我们联系。</p>
        <div className="space-y-4">
          <div>
            <h2 className="text-xl font-semibold mb-2">电子邮件</h2>
            <p className="text-blue-600">contact@example.com</p>
          </div>
          <div>
            <h2 className="text-xl font-semibold mb-2">地址</h2>
            <p className="text-gray-600">北京市朝阳区xxx街xxx号</p>
          </div>
        </div>
      </div>
    )
  }
  
  