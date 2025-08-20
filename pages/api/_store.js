let technicians = [{
  id: "t1", name: "علی تهرانی", skills: ["ac_repair","plumbing"], rating: 4.8, city: "تهران", available: true
}];
let bookings = [];

export function getStore(){ return { technicians, bookings } }
