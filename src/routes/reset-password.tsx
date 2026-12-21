import {createFileRoute,Link} from '@tanstack/react-router';
import {useQuery,useMutation} from '@tanstack/react-query';
import {supabase} from '@/integrations/supabase/client';
import {metadata,PageHeading} from '@/components/vanta/layout';
export const Route=createFileRoute('/reset-password')({head:()=>metadata('Reset your password','Choose a new password for your VANTA member account.'),component:ResetPassword});
function ResetPassword(){
 // The link in the reset email signs the member in for recovery; without it there is no session.
 const session=useQuery({queryKey:['recovery-session'],queryFn:async()=>{const {data}=await supabase.auth.getSession();return data.session;},retry:3,retryDelay:600});
 const mutation=useMutation({mutationFn:async(password:string)=>{const {error}=await supabase.auth.updateUser({password});if(error)throw error;}});
 return <><PageHeading number="MEMBER" title="A NEW KEY." accent="YOUR VANTA." description="Choose a new password for your member account."/><section className="section account-section"><div className="signin-panel">{session.isPending?<p>Checking your reset link…</p>:!session.data?<><p role="alert">This reset link is missing or has expired. Request a new one from the sign-in page.</p><Link to="/account" className="text-link">Member sign in</Link></>:mutation.isSuccess?<><p role="status">Your password is updated.</p><Link to="/account" className="text-link">Go to your account</Link></>:<form className="email-auth" onSubmit={e=>{e.preventDefault();mutation.mutate(String(new FormData(e.currentTarget).get('password')));}}><label>New password<input name="password" type="password" required minLength={8} autoComplete="new-password"/></label><button className="button-primary" disabled={mutation.isPending}>{mutation.isPending?'Saving…':'Save new password'}</button>{mutation.error&&<p role="alert">{mutation.error.message}</p>}</form>}</div></section></>;
}
