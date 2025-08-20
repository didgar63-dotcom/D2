import { useEffect, useState } from 'react'
import Layout from '../components/Layout'
import Estimator from '../components/Estimator'

type Booking = { id:string, text:string, location:{city:string}, intent:string, price:number, preferred_time:string }

export default function BookPage(){
  const [text, setText] = useState('کولر گازی صدا می‌دهد و خنک نمی‌کند')
  const [city, setCity] = useState('تهران')
  const [time, setTime] = useState('ASAP')
  const [booking, setBooking] = useState<Booking|null>(null)
  const [predict, setPredict] = useState<{intent:string,confidence:number}|null>(null)

  const predictIntent = async (t:string)=>{
    const r = await fetch('/api/predict_intent',{ method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({text:t})})
    const d = await r.json(); setPredict(d)
  }
  useEffect(()=>{ predictIntent(text) },[])

  const submit = async (e:any)=>{
    e.preventDefault()
    const r = await fetch('/api/bookings',{ method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ text, location:{city}, preferred_time: time })})
    const d = await r.json()
    setBooking(d.booking)
    // ذخیره محلی برای نسخه استاتیک/دمو
    const prev = JSON.parse(localStorage.getItem('bookings')||'[]'); prev.unshift(d.booking); localStorage.setItem('bookings', JSON.stringify(prev))
  }

  return (
    <Layout>
      <div className="grid md:grid-cols-2 gap-6">
        <form onSubmit={submit} className="card">
          <h2 className="text-xl font-bold mb-4">رزرو خدمت</h2>
          <label className="label">شرح مشکل</label>
          <textarea className="input h-28" value={text} onChange={e=>{setText(e.target.value); predictIntent(e.target.value)}} placeholder="مثلاً: پکیج ارور E01 می‌دهد و آب گرم نمی‌شود"/>
          <div className="grid grid-cols-2 gap-3 mt-3">
            <div>
              <label className="label">شهر</label>
              <input className="input" value={city} onChange={e=>setCity(e.target.value)} placeholder="تهران"/>
            </div>
            <div>
              <label className="label">زمان مدنظر</label>
              <select className="input" value={time} onChange={e=>setTime(e.target.value)}>
                <option>ASAP</option>
                <option>امروز</option>
                <option>فردا</option>
              </select>
            </div>
          </div>
          <button className="btn btn-primary mt-4">ثبت درخواست</button>
          {predict && (
            <p className="text-xs text-white/70 mt-2">تشخیص اولیه: <b>{predict.intent}</b> — اعتماد: {(predict.confidence*100).toFixed(0)}٪</p>
          )}
        </form>

        <div className="grid gap-4">
          {!booking && <div className="card"><p>پس از ثبت، برآورد شفاف و پیشنهاد تکنسین‌ها نمایش داده می‌شود.</p></div>}
          {booking && (
            <>
              <Estimator bookingId={booking.id}/>
              <div className="card">
                <h3 className="font-bold mb-2">کاندیدهای تکنسین (MVP)</h3>
                <pre className="bg-white/5 rounded-xl p-3 overflow-auto text-xs">{JSON.stringify({booking},null,2)}</pre>
              </div>
            </>
          )}
        </div>
      </div>
    </Layout>
  )
}
