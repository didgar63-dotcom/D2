import type { NextApiRequest, NextApiResponse } from 'next'
import { getStore } from '../../_store'

export default function handler(req:NextApiRequest, res:NextApiResponse){
  const { bookings } = getStore()
  const { id } = req.query
  const b = bookings.find(x => x.id === id)
  if(!b) return res.status(404).json({ error: 'booking not found' })
  b.status = 'completed'
  return res.status(200).json({ ok:true, booking: b })
}
