import {vehicles} from './vanta';
const pricing={noctis:389000,aura:248000,rift:429000} as const;
export const products=vehicles.flatMap(v=>v.id in pricing?[{...v,price:pricing[v.id as keyof typeof pricing]}]:[]);
export type ProductId=(typeof products)[number]['id'];
export type Cart=Partial<Record<ProductId,number>>;
export const product=(id:string)=>products.find(p=>p.id===id);
export function normalizeCart(raw:unknown):Cart {
 if(!raw||typeof raw!=='object')return {};
 const clean:Cart={};
 for(const p of products){const n=(raw as Record<string,unknown>)[p.id];if(typeof n==='number'&&Number.isSafeInteger(n)&&n>0)clean[p.id]=Math.min(n,5);}
 return clean;
}
export function changeQuantity(cart:Cart,id:ProductId,quantity:number){return normalizeCart({...cart,[id]:quantity});}
export const cartLines=(cart:Cart)=>products.flatMap(p=>cart[p.id]?[{...p,quantity:cart[p.id]!}]:[]);
export const cartTotal=(cart:Cart)=>cartLines(cart).reduce((sum,p)=>sum+p.price*p.quantity,0);
export const money=(price:number)=>new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0}).format(price);
