import Image from 'next/image'
import Link from 'next/link'

export default function Hero(){
  return (
    <section className="grid md:grid-cols-2 gap-6 items-center">
      <div className="card">
        <h1 className="text-3xl md:text-4xl font-extrabold leading-relaxed">بهترین اپ و سایت خدماتی ایران 💎</h1>
        <p className="mt-3 text-white/80">
          عیب‌یابی هوشمند، قیمت‌گذاری شفاف، پرداخت امانی و گارانتی کیفیت—همه در یک جا.
        </p>
        <div className="mt-5 flex gap-3">
          <Link href="/book" className="btn btn-primary">درخواست فوری</Link>
          <Link href="#why" className="btn bg-white/10 hover:bg-white/20">چرا دیدگر؟</Link>
        </div>
        <div className="mt-4 flex gap-2 text-xs text-white/60">
          <span className="kbd">AI</span>
          <span className="kbd">Escrow</span>
          <span className="kbd">QC</span>
          <span className="kbd">BMS/IoT Ready</span>
        </div>
      </div>
      <div className="rounded-2xl overflow-hidden border border-white/10 shadow-glass">
        <Image src="/hero.svg" alt="Hero" width={800} height={400} priority />
      </div>
    </section>
  )
}
