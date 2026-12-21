// Browser-side data access. Every database call runs as the signed-in member, so the database's
// row-level rules decide what it may read or write; nothing here can grant a role.
import {z} from 'zod';
import {supabase} from '@/integrations/supabase/client';
import {finishes} from '@/lib/vanta';
import {apiUrl} from '@/lib/site';
const person={name:z.string().trim().min(2,'Enter your name.').max(100,'That name is too long.'),phone:z.string().trim().min(5,'Enter a phone number.').max(40,'That phone number is too long.')};
const profileInput=z.object(person);
const reservationInput=z.object({...person,vehicle_id:z.enum(['noctis','aura','volt','rift']),finish:z.enum(finishes),date:z.string().regex(/^\d{4}-\d{2}-\d{2}$/,'Choose a date.')});
const contactInput=z.object({name:person.name,email:z.string().trim().email('Enter a valid email address.'),message:z.string().trim().min(10,'Tell us a little more (at least 10 characters).').max(4000,'That message is too long.'),trap:z.string().max(200)});
const statusInput=z.object({id:z.string().uuid(),status:z.enum(['confirmed','declined'])});
function parse<T>(schema:z.ZodType<T>,input:unknown):T{const result=schema.safeParse(input);if(!result.success)throw new Error(result.error.issues[0]?.message??'Check the form and try again.');return result.data;}
async function member(){const {data}=await supabase.auth.getUser();if(!data.user)throw new Error('Sign in to continue.');return data.user;}
export function reservationProblem(date:string,today:string){return date<today?'Choose today or a future date.':null;}
export async function saveProfile(input:unknown){const data=parse(profileInput,input);const user=await member();const {error}=await supabase.from('profiles').upsert({id:user.id,...data,updated_at:new Date().toISOString()});if(error)throw new Error('Your profile could not be saved. Please try again.');return {ok:true};}
export async function reserve(input:unknown){const data=parse(reservationInput,input);const problem=reservationProblem(data.date,new Date().toISOString().slice(0,10));if(problem)throw new Error(problem);const user=await member();const id=crypto.randomUUID();const {error}=await supabase.from('reservations').insert({id,user_id:user.id,email:user.email??'',...data});if(error)throw new Error('Your request could not be saved. Please try again.');
 // The request is saved; the owner's email is best effort and never fails the request.
 const {data:session}=await supabase.auth.getSession();const token=session.session?.access_token;
 if(token)await fetch(apiUrl('/api/public/reservation-notice'),{method:'POST',headers:{'Content-Type':'application/json',Authorization:`Bearer ${token}`},body:JSON.stringify({id})}).catch(()=>null);
 return {ok:true,id};}
export async function sendContact(input:unknown){const data=parse(contactInput,input);const response=await fetch(apiUrl('/api/public/contact'),{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)}).catch(()=>null);if(!response?.ok)throw new Error('Your message could not be saved. Please try again.');return {ok:true};}
async function requireAdmin(){const user=await member();const {data:allowed}=await supabase.rpc('has_role',{_user_id:user.id,_role:'admin'});if(!allowed)throw new Error('Admin access has not been assigned to this account.');}
export async function adminRequests(){await requireAdmin();const [r,m]=await Promise.all([supabase.from('reservations').select('*').order('created_at',{ascending:false}).limit(100),supabase.from('contact_submissions').select('*').order('created_at',{ascending:false}).limit(100)]);if(r.error||m.error)throw new Error('Requests could not be loaded.');return {reservations:r.data,messages:m.data};}
export async function updateRequest(input:unknown){const data=parse(statusInput,input);await requireAdmin();const {data:rows,error}=await supabase.from('reservations').update({status:data.status}).eq('id',data.id).select('id');if(error||rows.length===0)throw new Error('Request could not be updated.');return {ok:true};}
