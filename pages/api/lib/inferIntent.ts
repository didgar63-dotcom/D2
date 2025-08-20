export default function inferIntent(text:string=''){
  const t = (text||'').toLowerCase()
  if (t.includes('کولر') || t.includes('ac')) return { intent: 'ac_repair', base: 700000 }
  if (t.includes('پکیج')) return { intent: 'boiler_repair', base: 800000 }
  if (t.includes('برق')) return { intent: 'electrician', base: 500000 }
  if (t.includes('لباسشویی') || t.includes('خطا') || t.includes('e0')) return { intent: 'appliance_repair', base: 600000 }
  return { intent: 'general', base: 450000 }
}
