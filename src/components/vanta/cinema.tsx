import {staticHost} from '@/lib/site';
import {useEffect,useRef,useState} from 'react';
import {scrubTime} from '@/lib/vanta';
type CinemaProps={src:string;performance?:boolean;title?:string;accent?:string;description?:string;eyebrow?:string;label?:string};
export function Cinema({src,performance=false,title,accent,description,eyebrow,label}:CinemaProps){
 const section=useRef<HTMLElement>(null),video=useRef<HTMLVideoElement>(null);
 const [progress,setProgress]=useState(0);const [failed,setFailed]=useState(false);
 useEffect(()=>{
  let cleanup=()=>{};let cancelled=false;
  void Promise.all([import('gsap'),import('gsap/ScrollTrigger')]).then(([{gsap},{ScrollTrigger}])=>{
   const root=section.current,el=video.current;if(cancelled||!root||!el)return;
   gsap.registerPlugin(ScrollTrigger);
   let target=0,shown=0,frame=0,position=0;
   const seek=()=>{shown+=(target-shown)*.07;if(Math.abs(target-shown)<.02)shown=target;if(el.readyState>=2&&!el.seeking&&Math.abs(el.currentTime-shown)>0.025)el.currentTime=shown;frame=requestAnimationFrame(seek);};
   const update=(self:{progress:number})=>{setProgress(self.progress);position=self.progress;const edge=Math.min(1,Math.min(position,1-position)/.32);el.style.opacity=String(edge*edge*(3-2*edge));target=scrubTime(position,el.duration||0);};
   const trigger=ScrollTrigger.create({trigger:root,start:'top bottom',end:'bottom top',onRefresh:update,onUpdate:update});
   const ready=()=>{target=scrubTime(position,el.duration||0);ScrollTrigger.refresh();};
   el.addEventListener('loadedmetadata',ready);el.addEventListener('loadeddata',ready);ready();
   const prime=()=>{void el.play().then(()=>el.pause()).catch(()=>{});};
   root.addEventListener('touchstart',prime,{once:true,passive:true});
   const observer=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){el.preload='auto';el.load();observer.disconnect();}},{rootMargin:'300px'});
   observer.observe(root);frame=requestAnimationFrame(seek);el.dataset['scrollReady']='true';
   cleanup=()=>{delete el.dataset['scrollReady'];cancelAnimationFrame(frame);trigger.kill();observer.disconnect();el.removeEventListener('loadedmetadata',ready);el.removeEventListener('loadeddata',ready);root.removeEventListener('touchstart',prime);};
  });
  return()=>{cancelled=true;cleanup();};
 },[src]);
 useEffect(()=>{const el=video.current;if(el&&(el.error||el.networkState===3))setFailed(true);},[src]);
 return <section id={performance?'circuit':title?undefined:'experience'} ref={section} data-motion="enabled" className="cinema-section"><div className="cinema-stage"><video ref={video} hidden={failed} onError={()=>setFailed(true)} preload="none" muted playsInline aria-label={label??(performance?'Scroll-controlled racing video':'Scroll-controlled showroom video')}>{staticHost&&src.endsWith(".mp4")&&<source src={src.replace(/\.mp4$/, ".webm")} type="video/webm"/>}<source src={src} type="video/mp4" onError={()=>setFailed(true)}/></video><div className="cinema-shade"/><div className="cinema-copy"><span className="eyebrow">{eyebrow??(performance?'03 / ENGINEERED FOR THE EXTRAORDINARY':'THE VANTA EXPERIENCE')}</span><h2>{title??(performance?'POWER.':'FROM STILLNESS.')}<br/><em>{accent??(performance?'WITHOUT LIMITS.':'TO EVERYTHING.')}</em></h2><p>{description??(performance?'Every revolution. Every heartbeat. Every limit, redefined.':'A world that moves with you. Scroll to discover a different kind of extraordinary.')}</p></div>{performance&&<div className="telemetry"><div><strong>{Math.round(progress*350).toString().padStart(3,'0')}</strong><span>KM / H</span></div><div><strong>770</strong><span>HORSEPOWER</span></div><div><strong>2.8</strong><span>0–100 KM / H</span></div></div>}<span className="cinema-scroll-hint">SCROLL DOWN / REVERSE TO REWIND</span><div className="cinema-progress" style={{width:`${progress*100}%`}}/></div></section>;
}
