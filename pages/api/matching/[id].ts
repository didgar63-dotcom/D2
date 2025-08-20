import type { NextApiRequest, NextApiResponse } from 'next'
import { getStore } from '../_store'

export default function handler(req:NextApiRequest, res:NextApiResponse){
  const { technicians, bookings } = getStore()
  const { id } = req.query
  const b = bookings.find(x => x.id === id)
  if(!b) return res.status(404).json({ error: 'booking not found' })
  const pool = technicians.filter(t => t.available && (t.city === (b.location?.city||'تهران')))
  const ranked = pool
    .map(t => ({
      tech: t,
      score: (t.skills.includes(b.intent) ? 1 : 0) * 0.6 + (t.rating/5)*0.3 + (t.city===b.location.city?0.1:0)
    }))
    .sort((a,b)=>b.score-a.score)
    .slice(0,5)
  return res.status(200).json({ booking_id: b.id, candidates: ranked })
}
