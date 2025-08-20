import Link from 'next/link'
import Image from 'next/image'

export default function Layout({children}:{children: React.ReactNode}){
  return (
    <div className="min-h-screen">
      <header className="border-b border-white/10 bg-card/60 backdrop-blur sticky top-0 z-20">
        <div className="container py-4 flex items-center justify-between">
          <Link href="/" className="text-lg font-extrabold tracking-tight">دیدگر خدمت‌رسان برتر</Link>
          <nav className="flex items-center gap-3">
            <Link href="/book" className="btn btn-primary">رزرو خدمت</Link>
            <Link href="/tech" className="badge">پنل تکنسین</Link>
          </nav>
        </div>
      </header>
      <main className="container py-8">{children}</main>
      <footer className="container py-10 text-center text-white/60">
        © {new Date().getFullYear()} Didgar — همه حقوق محفوظ است.
      </footer>
    </div>
  )
}
