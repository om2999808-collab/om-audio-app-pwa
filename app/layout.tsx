export const metadata = {
  title: '展樂音響設計中心',
  description: 'Hi‑Fi/Hi‑End 與智慧家庭整合',
  manifest: '/manifest.webmanifest',
  themeColor: '#0f0f10',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-Hant">
      <body className="min-h-screen bg-neutral-950 text-neutral-100">
        <header className="sticky top-0 z-50 backdrop-blur border-b border-white/10">
          <div className="container h-16 flex items-center justify-between">
            <a href="/" className="font-semibold tracking-widest">OPEN MUSIC</a>
            <nav className="hidden md:flex items-center gap-6 text-sm text-neutral-300">
              <a href="/products">產品</a>
              <a href="/experience/booking">試聽預約</a>
              <a href="/support/register">服務註冊</a>
              <a href="/cart">購物車</a>
              <a href="/account">我的</a>
            </nav>
          </div>
        </header>
        <main className="container py-8">{children}</main>
        <footer className="border-t border-white/10">
          <div className="container py-10 text-sm text-neutral-400 flex flex-col md:flex-row gap-6 md:items-center md:justify-between">
            <p>© {new Date().getFullYear()} 展樂音響設計中心</p>
            <div className="flex gap-4">
              <a href="/privacy">隱私權政策</a>
              <a href="/terms">服務條款</a>
            </div>
          </div>
        </footer>
        {/* 行動端底部 Tab（簡版） */}
        <nav className="md:hidden fixed bottom-0 inset-x-0 border-t border-white/10 bg-black/60 backdrop-blur">
          <div className="grid grid-cols-5 text-xs text-center">
            <a className="py-3" href="/">首頁</a>
            <a className="py-3" href="/products">探索</a>
            <a className="py-3" href="/experience/booking">預約</a>
            <a className="py-3" href="/cart">購物車</a>
            <a className="py-3" href="/account">我的</a>
          </div>
        </nav>
      </body>
    </html>
  )
}