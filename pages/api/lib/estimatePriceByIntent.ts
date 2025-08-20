export default function estimatePriceByIntent(intent:string){
  const map:any = { ac_repair: 700000, boiler_repair: 800000, electrician: 500000, appliance_repair: 600000, general: 450000 }
  return map[intent] || 450000
}
