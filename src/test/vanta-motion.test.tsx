import {cleanup, fireEvent, render, screen, waitFor} from '@testing-library/react';
import {afterEach, describe, expect, it, vi} from 'vitest';
import {HeroVideo} from '@/components/vanta/hero-video';
import {Cinema} from '@/components/vanta/cinema';

const trigger = vi.hoisted(()=>({create:vi.fn(()=>({kill:vi.fn()})),refresh:vi.fn()}));
vi.mock('gsap',()=>({gsap:{registerPlugin:vi.fn()}}));
vi.mock('gsap/ScrollTrigger',()=>({ScrollTrigger:trigger}));
afterEach(()=>{cleanup();vi.unstubAllGlobals();vi.clearAllMocks();});

describe('Automatic scroll-controlled video',()=>{
 it('keeps the page video attached to the complete document scroll range',async()=>{
  vi.stubGlobal('requestAnimationFrame',()=>1);
  vi.stubGlobal('cancelAnimationFrame',vi.fn());
  render(<HeroVideo src="/film.mp4" fullPage/>);
  await waitFor(()=>expect(trigger.create).toHaveBeenCalledWith(expect.objectContaining({trigger:document.body,start:'top top',end:'max'})));
 });
 it('tells the visitor when the film cannot play',()=>{
  vi.stubGlobal('requestAnimationFrame',()=>1);
  vi.stubGlobal('cancelAnimationFrame',vi.fn());
  const {container}=render(<HeroVideo src="/missing.mp4" fullPage/>);
  expect(screen.queryByRole('status')).toBeNull();
  const film=container.querySelector('video');if(!film)throw new Error('no film');
  fireEvent.error(film);
  expect(screen.getByRole('status').textContent).toContain('could not be played');
 });
 for(const kind of ['home','circuit'] as const){
  it(`starts ${kind} scrubbing without a click, including reduced-motion preferences`,async()=>{
   vi.stubGlobal('matchMedia',()=>({matches:true}));
   vi.stubGlobal('requestAnimationFrame',()=>1);
   vi.stubGlobal('cancelAnimationFrame',vi.fn());
   vi.stubGlobal('IntersectionObserver',class {observe(){} disconnect(){}});
   render(kind==='home'?<div className="hero-scroll-wrapper"><HeroVideo src="/film.mp4"/></div>:<Cinema src="/film.mp4" performance/>);
   await waitFor(()=>expect(trigger.create).toHaveBeenCalledOnce());
   cleanup();
   expect(trigger.create.mock.results[0]?.value.kill).toHaveBeenCalledOnce();
  });
 }
});