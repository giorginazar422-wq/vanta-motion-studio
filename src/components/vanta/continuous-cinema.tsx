import {useEffect,useRef} from 'react';
import {HeroVideo} from '@/components/vanta/hero-video';
import {mediaUrl} from '@/lib/site';
import showroomFilm from '@/assets/showroom-to-track-long.mp4.asset.json';
import atelier from '@/assets/atelier-long.mp4.asset.json';
import noctis from '@/assets/noctis-long.mp4.asset.json';
import racing from '@/assets/racing-long.mp4.asset.json';
import tunnel from '@/assets/tunnel-long.mp4.asset.json';

export function ContinuousCinema({pathname}:{pathname:string}){
 const bar=useRef<HTMLSpanElement>(null);
 const src=pathname==='/about'?mediaUrl(atelier):pathname==='/collection'?mediaUrl(noctis):pathname==='/performance'?mediaUrl(racing):pathname==='/contact'?mediaUrl(tunnel):mediaUrl(showroomFilm);
 useEffect(()=>{
  let disposed=false,cleanup=()=>{};
  void Promise.all([import('gsap'),import('gsap/ScrollTrigger')]).then(([{gsap},{ScrollTrigger}])=>{
   if(disposed)return;gsap.registerPlugin(ScrollTrigger);
   const main=document.querySelector('main');if(!main)return;
   const trigger=ScrollTrigger.create({trigger:document.body,start:'top top',end:'max',onUpdate:self=>{if(bar.current)bar.current.style.transform=`scaleX(${self.progress})`;}});
   const observer=new ResizeObserver(()=>ScrollTrigger.refresh());observer.observe(main);
   ScrollTrigger.refresh();
   cleanup=()=>{trigger.kill();observer.disconnect();};
  });
  return()=>{disposed=true;cleanup();};
 },[pathname]);
 return <><div className="continuous-backdrop"><HeroVideo src={src} fullPage/><div className="continuous-shade"/></div><div className="page-scroll-progress" aria-hidden="true"><span ref={bar} style={{transform:'scaleX(0)'}}/></div></>;
}