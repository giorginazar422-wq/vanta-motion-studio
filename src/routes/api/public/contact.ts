import {createFileRoute} from '@tanstack/react-router';
import {z} from 'zod';
import {notifyOwner} from '@lovable.dev/email-js';
import {preflight,reply} from '@/lib/public-api.server';
// Public by design: the contact form has no account. Input is validated, only stored, never read back.
const input=z.object({name:z.string().trim().min(2).max(100),email:z.string().trim().email().max(254),message:z.string().trim().min(10).max(4000),trap:z.string().max(200).optional()});
export const Route=createFileRoute('/api/public/contact')({server:{handlers:{
 OPTIONS:async()=>preflight(),
 POST:async({request})=>{
  const parsed=input.safeParse(await request.json().catch(()=>null));
  if(!parsed.success)return reply({ok:false,error:'invalid'},400);
  const {name,email,message,trap}=parsed.data;
  if(trap)return reply({ok:true}); // Drop spam before writing or notifying.
  const {supabaseAdmin}=await import('@/integrations/supabase/client.server');
  const id=crypto.randomUUID();
  const {error}=await supabaseAdmin.from('contact_submissions').insert({id,name,email,message});
  if(error)return reply({ok:false},500);
  try { await notifyOwner({subject:'New VANTA contact message',text:`Name: ${name}\nEmail: ${email}\n\n${message}`,replyTo:email},{apiKey:process.env['LOVABLE_API_KEY'],idempotencyKey:`contact-${id}`}); }
  catch { console.warn('VANTA contact saved; owner notification failed.'); }
  return reply({ok:true,id});
 },
}}});
