import {useState} from 'react';
import {supabase} from '@/integrations/supabase/client';
import {withBase} from '@/lib/site';
type Mode='signin'|'signup'|'forgot';
export function EmailAuth({onSignedIn}:{onSignedIn:()=>void}){
 const [mode,setMode]=useState<Mode>('signin');const [busy,setBusy]=useState(false);const [error,setError]=useState('');const [notice,setNotice]=useState('');
 async function submit(form:HTMLFormElement){
  const d=new FormData(form);const email=String(d.get('email')).trim();const password=String(d.get('password')??'');
  setBusy(true);setError('');setNotice('');
  try{
   if(mode==='signin'){const {error}=await supabase.auth.signInWithPassword({email,password});if(error)throw error;onSignedIn();}
   else if(mode==='signup'){const {data,error}=await supabase.auth.signUp({email,password,options:{emailRedirectTo:window.location.origin+withBase('account')}});if(error)throw error;if(data.session)onSignedIn();else setNotice('Check your email and open the confirmation link to finish creating your account.');}
   else{const {error}=await supabase.auth.resetPasswordForEmail(email,{redirectTo:window.location.origin+withBase('reset-password')});if(error)throw error;setNotice('If that address has an account, a reset link is on its way.');}
  }catch(e){setError(e instanceof Error?e.message:'That did not work. Please try again.');}
  finally{setBusy(false);}
 }
 return <form className="email-auth" onSubmit={e=>{e.preventDefault();void submit(e.currentTarget);}}>
  <label>Email address<input name="email" type="email" required autoComplete="email" placeholder="you@example.com"/></label>
  {mode!=='forgot'&&<label>Password<input name="password" type="password" required minLength={8} autoComplete={mode==='signup'?'new-password':'current-password'}/></label>}
  <button className="button-primary" disabled={busy}>{busy?'One moment…':mode==='signin'?'Sign in':mode==='signup'?'Create account':'Send reset link'}</button>
  {notice&&<p role="status">{notice}</p>}{error&&<p role="alert">{error}</p>}
  <div className="email-auth-links">
   {mode!=='signin'&&<button type="button" className="text-link" onClick={()=>{setMode('signin');setError('');setNotice('');}}>I have an account</button>}
   {mode!=='signup'&&<button type="button" className="text-link" onClick={()=>{setMode('signup');setError('');setNotice('');}}>Create an account</button>}
   {mode==='signin'&&<button type="button" className="text-link" onClick={()=>{setMode('forgot');setError('');setNotice('');}}>Forgot password</button>}
  </div>
 </form>;
}
