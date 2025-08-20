import Layout from '../components/Layout'
import { useEffect, useState } from 'react'

type Booking = any

export default function TechPage(){
  const [bookings, setBookings] = useState<Booking[]>([])
  useEffect(()=>{
    // از API میاره؛ اگر آفلاین بود، از LocalStorage
    const load = async()=>{
      try{
        const r = await fetch('/api/bookings'); const d = await r.json(); setBookings(d.bookings||[])
      }catch(e){
        const local = JSON.parse(localStorage.getItem('bookings')||'[]'); setBookings(local)
      }
    }
    load()
  },[])

  return (
    <Layout>
      <div className="card">
        <h2 className="text-xl font-bold mb-3">پنل تکنسین — سفارش‌های اخیر</h2>
        {bookings.length===0 && <p className="text-white/70">فعلاً سفارشی ثبت نشده.</p>}
        <div className="grid gap-3">
          {bookings.map((b:any)=>(
            <div key={b.id} className="bg-white/5 rounded-xl p-3">
              <div className="flex justify-between text-sm">
                <div className="text-white/80">#{b.id.slice(0,6)} — {b.location?.city} — {b.intent}</div>
                <div className="badge">{Intl.NumberFormat('fa-IR').format(b.price)} تومان</div>
              </div>
              <div className="text-xs text-white/60 mt-1">{b.text}</div>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  )
}
