import type { NextApiRequest, NextApiResponse } from 'next'
import { v4 as uuidv4 } from 'uuid'

const imageTriageStore:any[] = []

export default function handler(req:NextApiRequest, res:NextApiResponse){
  if(req.method !== 'POST') return res.status(405).json({error:'Method not allowed'})
  const { booking_id, filename = 'image.jpg', notes = '' } = req.body || {}
  const id = uuidv4()
  const text = (notes||'').toLowerCase()
  let assessment = 'needs_inspection'
  if (filename.toLowerCase().includes('leak') || text.includes('نشتی') || text.includes('leak')) assessment='urgent_leak'
  else if (text.includes('صدا') || text.includes('گرم')) assessment='likely_repair'
  const record = { id, booking_id, filename, notes, assessment, created_at: new Date().toISOString() }
  imageTriageStore.push(record)
  return res.status(200).json({ ok:true, triage: record })
}
