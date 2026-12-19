const BASE=import.meta.env.VITE_API_BASE_URL||'http://localhost:4000/api';
async function request(path){const res=await fetch(`${BASE}${path}`);if(!res.ok)throw new Error(`API request failed (${res.status})`);return res.json();}
export const getAnalytics=(from,to)=>request(`/analytics?from=${from}&to=${to}`);
export const getOrders=(params={})=>request(`/orders?${new URLSearchParams(params)}`);
export const getMeta=()=>request('/meta');
