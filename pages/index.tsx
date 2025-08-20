import Layout from '../components/Layout'
import Hero from '../components/Hero'
import Link from 'next/link'

export default function Home(){
  return (
    <Layout>
      <Hero/>
      <section id="why" className="grid md:grid-cols-3 gap-4 mt-8">
        {[
          {t:'شفاف و منصفانه',d:'تعرفه استاندارد + قطعه با مرجع قیمت + ایاب‌وذهاب مشخص'},
          {t:'AI عیب‌یاب',d:'از متن/صدا/تصویر، عیب احتمالی را پیش‌بینی می‌کنیم'},
          {t:'پرداخت امانی',d:'پول پس از تایید کیفیت آزاد می‌شود (QC + چک‌لیست)'}
        ].map((x,i)=>(
          <div key={i} className="card">
            <h3 className="font-bold">{x.t}</h3>
            <p className="text-white/80 mt-2">{x.d}</p>
          </div>
        ))}
      </section>
      <section className="mt-8 card">
        <h2 className="text-xl font-bold mb-2">آماده‌ای؟</h2>
        <p className="text-white/80">در کمتر از یک دقیقه درخواست ثبت کن—هوشمندانه تطبیق می‌دهیم.</p>
        <Link href="/book" className="btn btn-primary mt-3 inline-flex">ثبت درخواست</Link>
      </section>
    </Layout>
  )
}
