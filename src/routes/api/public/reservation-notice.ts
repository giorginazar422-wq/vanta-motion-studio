import {createFileRoute} from '@tanstack/react-router';
import {z} from 'zod';
import {notifyOwner} from '@lovable.dev/email-js';
import {preflight,reply} from '@/lib/public-api.server';
// Emails the owner about a viewing request the caller has already saved. The caller's session token
// is verified and only their own reservation is announced; nothing private is returned.
const input=z.object({id:z.string().uuid()});
export const Route=createFileRoute('/api/public/reservation-notice')({server:{handlers:{
 OPTIONS:async()=>preflight(),
 POST:async({request})=>{
  const header=request.headers.get('authorization')??'';
  if(!header.startsWith('Bearer '))return reply({ok:false},401);
  const parsed=input.safeParse(await request.json().catch(()=>null));
  if(!parsed.success)return reply({ok:false},400);
  const {supabaseAdmin}=await import('@/integrations/supabase/client.server');
  const {data:auth}=await supabaseAdmin.auth.getUser(header.slice(7));
  if(!auth.user)return reply({ok:false},401);
  const {data:row}=await supabaseAdmin.from('reservations').select('id,vehicle_id,date,finish,name,phone,email').eq('id',parsed.data.id).eq('user_id',auth.user.id).maybeSingle();
  if(!row)return reply({ok:false},404);
  await notifyOwner({subject:'New VANTA reservation request',text:`Vehicle: ${row.vehicle_id}\nDate: ${row.date}\nFinish: ${row.finish}\nName: ${row.name}\nPhone: ${row.phone}`,...(row.email?{replyTo:row.email}:{})},{apiKey:process.env['LOVABLE_API_KEY'],idempotencyKey:`reservation-${row.id}`});
  return reply({ok:true});
 },
}}});
