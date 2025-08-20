export default function Products() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-medium">產品一覽</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[...Array(9)].map((_, i) => (
          <div key={i} className="card overflow-hidden">
            <div className="aspect-[4/3] bg-neutral-900" />
            <div className="p-4">
              <h3 className="font-medium">示例產品 {i+1}</h3>
              <p className="text-sm text-neutral-400">兩聲道/劇院</p>
              <div className="mt-3 flex items-center justify-between">
                <span className="text-sm text-neutral-400">價格：請洽門市</span>
                <button className="btn-ghost">加入收藏</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}