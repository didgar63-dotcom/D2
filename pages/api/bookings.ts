import type { NextApiRequest, NextApiResponse } from 'next'
import { v4 as uuidv4 } from 'uuid'
import { getStore } from './_store'
import inferIntent from './lib/inferIntent'

export default function handler(req:NextApiRequest, res:NextApiResponse){
  const { technicians, bookings } = getStore()

  if (req.method === 'GET'){
    return res.status(200).json({ bookings })
  }

  if (req.method === 'POST'){
    const { customer_id = 'anon', text = '', location = { city: 'تهران' }, preferred_time } = req.body || {}
    const { intent, base } = inferIntent(text)
    const id = uuidv4()
    const booking = {
      id, customer_id, text, intent, location,
      preferred_time: preferred_time || 'هر زمان',
      status: 'requested',
      price: base,
      escrow_status: 'pending'
    }
    bookings.unshift(booking)
    return res.status(200).json({ ok:true, booking })
  }

  return res.status(405).json({ error: 'Method not allowed' })
}
