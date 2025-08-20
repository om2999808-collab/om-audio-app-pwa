export default function Home() {
  return (
    <div className="space-y-12">
      <section className="card p-10">
        <h1 className="text-3xl md:text-5xl font-semibold leading-tight">聆聽，一切從這裡開始。</h1>
        <p className="mt-3 text-neutral-300 max-w-xl">從兩聲道到家庭劇院、從器材選購到空間整合，展樂為您打造專屬的聲學美學。</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a className="btn-ghost" href="/experience/booking">預約試聽</a>
          <a className="btn-primary" href="/products">逛逛產品</a>
        </div>
      </section>

      <section>
        <h2 className="text-xl font-medium mb-4">為你精選</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[1,2,3].map((i) => (
            <a key={i} href={`/products`} className="group card overflow-hidden">
              <div className="aspect-[4/3] bg-neutral-900"/>
              <div className="p-4">
                <h3 className="font-medium group-hover:underline">旗艦級喇叭 {i}</h3>
                <p className="text-sm text-neutral-400">精準與音樂性的平衡</p>
              </div>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}