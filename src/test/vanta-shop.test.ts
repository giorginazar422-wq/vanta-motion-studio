import {describe,it,expect} from 'vitest';
import {normalizeCart,changeQuantity,cartTotal,cartLines,product} from '@/lib/shop';
describe('VANTA demo shopping cart',()=>{
 it('adds known products and updates the total when quantity changes',()=>{
   const first=changeQuantity({},'noctis',1);
   const second=changeQuantity(first,'aura',2);
   expect(cartTotal(second)).toBe(product('noctis')!.price+2*product('aura')!.price);
 });
 it('removes products and does not persist invalid quantities',()=>{
   expect(cartLines(changeQuantity({noctis:1},'noctis',0))).toEqual([]);
   expect(normalizeCart({noctis:-1,aura:100,rift:'five',other:1})).toEqual({aura:5});
 });
});
