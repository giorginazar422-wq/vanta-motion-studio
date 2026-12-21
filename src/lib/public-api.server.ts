// Shared by the two public endpoints the static (GitHub Pages) build calls from another origin.
export const cors={'Access-Control-Allow-Origin':'*','Access-Control-Allow-Headers':'authorization, content-type','Access-Control-Allow-Methods':'POST, OPTIONS'};
export const reply=(body:unknown,status=200)=>new Response(JSON.stringify(body),{status,headers:{...cors,'Content-Type':'application/json'}});
export const preflight=()=>new Response(null,{status:204,headers:cors});
