import { useEffect, useState } from 'react'
import clsx from 'clsx'

type Breakdown = {
  base_labor: number
  parts_estimate: number
  travel_fee: number
  urgency_multiplier: number
  subtotal: number
  platform_fee: number
  total: number
}

export default function Estimator({bookingId}:{bookingId?:string}){
  const [data, setData] = useState<Breakdown | null>(null)
  const [loading, setLoading] = useState(false)
  useEffect(()=>{
    if(!bookingId) return
    setLoading(true)
    fetch(`/api/bookings/${bookingId}/cost_breakdown`)
      .then(r=>r.json()).then(d=>{ setData(d.breakdown); }).finally(()=>setLoading(false))
  },[bookingId])

  if(!bookingId) return null

  return (
    <div className="card">
      <h3 className="text-lg font-bold mb-3">برآورد هزینه شفاف</h3>
      {loading && <p className="text-white/70">در حال محاسبه…</p>}
      {data && (
        <div className="grid sm:grid-cols-2 gap-2 text-sm">
          <Row k="اجرت پایه" v={data.base_labor}/>
          <Row k="قطعات (تخمینی ۳۵٪)" v={data.parts_estimate}/>
          <Row k="ایاب‌وذهاب" v={data.travel_fee}/>
          <Row k="ضریب فوریت" v={data.urgency_multiplier}/>
          <Row k="جمع جزء" v={data.subtotal}/>
          <Row k="کارمزد پلتفرم (۱۲٪)" v={data.platform_fee}/>
          <Row k="جمع کل" v={data.total} strong/>
        </div>
      )}
    </div>
  )
}

function Row({k,v,strong}:{k:string,v:number, strong?:boolean}){
  return (
    <div className={clsx("flex items-center justify-between bg-white/5 rounded-xl px-3 py-2", strong && "font-extrabold text-white")}>
      <span className="text-white/70">{k}</span>
      <span>{Intl.NumberFormat('fa-IR').format(v)} تومان</span>
    </div>
  )
}
